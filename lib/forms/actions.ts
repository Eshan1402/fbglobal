"use server";

import { cookies } from "next/headers";
import { legalVersions, retentionDays, site } from "@/config/site";
import { encrypt, hmac, referenceId, signPath } from "@/lib/crypto";
import { audit, daysFromNow, getDb } from "@/lib/db";
import { env } from "@/lib/env";
import { log } from "@/lib/log";
import { sendMail } from "@/lib/mail";
import { rateLimit } from "@/lib/rate-limit";
import { clean, clientIp, genericError, guard } from "@/lib/security";
import { MAX_UPLOAD_BYTES, scan, sniffDocument, storeEncrypted } from "@/lib/upload";
import {
  type ActionResult,
  applicationSchema,
  consentRecordSchema,
  dataRightsSchema,
  enquirySchema,
  newsletterSchema,
  fieldErrors,
  formToObject,
  requestTypes,
  serviceOptions,
} from "./schemas";

type Kind = keyof typeof retentionDays & ("enquiry" | "application" | "dataRights" | "newsletter");

function store(
  kind: Kind,
  ref: string,
  data: { email: string; phone?: string; rest: object; fileId?: string },
) {
  getDb()
    .prepare(
      `INSERT INTO submissions (id, kind, created_at, expires_at, email_hash, email_enc, phone_enc, payload_enc, file_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      ref,
      kind,
      new Date().toISOString(),
      daysFromNow(retentionDays[kind]),
      hmac(data.email.toLowerCase()),
      encrypt(data.email),
      data.phone ? encrypt(data.phone) : null,
      encrypt(JSON.stringify(data.rest)),
      data.fileId ?? null,
    );
  audit(`submission.${kind}`, ref);
}

const notifyAdmin = (subject: string, text: string) => {
  const to = env().ADMIN_EMAIL;
  return to ? sendMail({ to, subject, text }) : Promise.resolve();
};

const silentOrError = (error: string): ActionResult =>
  error ? { ok: false, error } : { ok: true };

export async function submitEnquiry(form: FormData): Promise<ActionResult> {
  const g = await guard("enquiry", form);
  if (!g.ok) return silentOrError(g.error);

  const parsed = enquirySchema.safeParse(
    formToObject(form, ["name", "email", "phone", "company", "service", "message", "consent"]),
  );
  if (!parsed.success)
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };

  try {
    const d = parsed.data;
    const ref = referenceId("EQ");
    const topic = serviceOptions.find((o) => o.value === d.service)?.label ?? d.service;
    const rest = {
      name: clean(d.name),
      company: clean(d.company),
      service: d.service,
      message: clean(d.message, true),
      policy: legalVersions.privacy.version,
    };
    store("enquiry", ref, { email: d.email, phone: d.phone || undefined, rest });

    await Promise.all([
      sendMail({
        to: d.email,
        subject: `We've received your enquiry (${ref})`,
        text: `Dear ${rest.name},\n\nThank you for contacting ${site.name}. Your reference is ${ref}. A senior FinBridge professional will reply within one working day.\n\nTopic: ${topic}\n\nWe use the details you sent only to respond to this enquiry. See our Privacy Policy: ${env().NEXT_PUBLIC_SITE_URL}/privacy-policy\n\n${site.name}`,
      }),
      notifyAdmin(
        `New enquiry ${ref}: ${topic}`,
        `Reference: ${ref}\nTopic: ${topic}\nName: ${rest.name}\nCompany: ${rest.company || "-"}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\n\n${rest.message}`,
      ),
    ]);
    return { ok: true, ref };
  } catch (e) {
    log("error", "enquiry.failed", { message: e instanceof Error ? e.message : "unknown" });
    return { ok: false, error: genericError };
  }
}

/** Newsletter signup. One record per email (by hash), so repeat signups don't duplicate. */
export async function submitNewsletter(form: FormData): Promise<ActionResult> {
  const g = await guard("newsletter", form, 3);
  if (!g.ok) return silentOrError(g.error);

  const parsed = newsletterSchema.safeParse(formToObject(form, ["email", "consent"]));
  if (!parsed.success)
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };

  try {
    const { email } = parsed.data;
    const exists = getDb()
      .prepare("SELECT 1 FROM submissions WHERE kind = 'newsletter' AND email_hash = ?")
      .get(hmac(email.toLowerCase()));
    if (exists) return { ok: true };

    const ref = referenceId("NL");
    store("newsletter", ref, { email, rest: { policy: legalVersions.privacy.version } });
    await sendMail({
      to: email,
      subject: `You're subscribed to ${site.name} regulatory updates`,
      text: `Thank you for subscribing to regulatory updates from ${site.name}.\n\nTo unsubscribe at any time, write to ${site.contact.email} with the subject "Unsubscribe".\n\nPrivacy Policy: ${env().NEXT_PUBLIC_SITE_URL}/privacy-policy\n\n${site.name}`,
    });
    return { ok: true, ref };
  } catch (e) {
    log("error", "newsletter.failed", { message: e instanceof Error ? e.message : "unknown" });
    return { ok: false, error: genericError };
  }
}

export async function submitApplication(form: FormData): Promise<ActionResult> {
  const g = await guard("application", form, 3);
  if (!g.ok) return silentOrError(g.error);

  const parsed = applicationSchema.safeParse(
    formToObject(form, ["name", "email", "phone", "role", "message", "consent"]),
  );
  if (!parsed.success)
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };

  const file = form.get("cv");
  if (!(file instanceof File) || file.size === 0)
    return {
      ok: false,
      error: "Please attach your CV.",
      fieldErrors: { cv: "Please attach your CV (PDF or DOCX, up to 5 MB)." },
    };
  if (file.size > MAX_UPLOAD_BYTES)
    return {
      ok: false,
      error: "Your CV is larger than 5 MB.",
      fieldErrors: { cv: "Please upload a file under 5 MB." },
    };

  try {
    const buf = Buffer.from(await file.arrayBuffer());
    const ext = sniffDocument(buf, file.type, file.name);
    if (!ext)
      return {
        ok: false,
        error: "Please upload a PDF or Word (.docx) file.",
        fieldErrors: { cv: "Only PDF or DOCX files are accepted." },
      };

    const verdict = await scan(buf);
    if (verdict === "infected") {
      log("warn", "upload.infected");
      audit("upload.rejected_infected");
      return {
        ok: false,
        error: "We couldn't accept this file. Please export a fresh copy and try again.",
      };
    }

    const d = parsed.data;
    const ref = referenceId("AP");
    const fileId = await storeEncrypted(buf, ext);
    const rest = {
      name: clean(d.name),
      role: clean(d.role),
      message: clean(d.message, true),
      scan: verdict,
      policy: legalVersions.privacy.version,
    };
    store("application", ref, { email: d.email, phone: d.phone || undefined, rest, fileId });

    const link = `${env().NEXT_PUBLIC_SITE_URL}${signPath(`/api/admin/file/${fileId}`, 24 * 3600)}`;
    await Promise.all([
      sendMail({
        to: d.email,
        subject: `Application received (${ref})`,
        text: `Dear ${rest.name},\n\nThank you for applying to ${site.name}. Your reference is ${ref}. If your profile matches a current or upcoming role we will contact you. We keep applications for ${retentionDays.application} days and then delete them.\n\n${site.name}`,
      }),
      notifyAdmin(
        `New application ${ref}`,
        `Reference: ${ref}\nName: ${rest.name}\nRole: ${rest.role || "-"}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nVirus scan: ${verdict}\n\nCV (link valid 24 hours): ${link}\n\n${rest.message || ""}`,
      ),
    ]);
    return { ok: true, ref };
  } catch (e) {
    log("error", "application.failed", { message: e instanceof Error ? e.message : "unknown" });
    return { ok: false, error: genericError };
  }
}

export async function submitDataRights(form: FormData): Promise<ActionResult> {
  const g = await guard("data-rights", form, 3);
  if (!g.ok) return silentOrError(g.error);

  const parsed = dataRightsSchema.safeParse(
    formToObject(form, ["requestType", "name", "email", "phone", "description", "consent"]),
  );
  if (!parsed.success)
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };

  try {
    const d = parsed.data;
    const ref = referenceId("DR");
    const type = requestTypes.find((r) => r.value === d.requestType)?.label ?? d.requestType;
    const rest = {
      name: clean(d.name),
      requestType: d.requestType,
      description: clean(d.description, true),
      policy: legalVersions.privacy.version,
    };
    store("dataRights", ref, { email: d.email, phone: d.phone || undefined, rest });

    await Promise.all([
      sendMail({
        to: d.email,
        subject: `Your data request ${ref} has been logged`,
        text: `Dear ${rest.name},\n\nWe have logged your request (${type}). Reference: ${ref}.\n\nBefore we act on it we may need to verify your identity. We will only ask for what is necessary, and we will respond within the timeline set out in our Privacy Policy.\n\n${site.name}`,
      }),
      notifyAdmin(
        `DATA RIGHTS REQUEST ${ref}: ${d.requestType}`,
        `Reference: ${ref}\nType: ${type}\nName: ${rest.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nLogged: ${new Date().toISOString()}\n\n${rest.description}\n\nAction: verify identity, then respond within the policy timeline. Record the outcome against this reference.`,
      ),
    ]);
    return { ok: true, ref };
  } catch (e) {
    log("error", "data_rights.failed", { message: e instanceof Error ? e.message : "unknown" });
    return { ok: false, error: genericError };
  }
}

/** Consent log: hashed subject id, policy version, categories, timestamp. No IP, no user agent. */
export async function recordConsent(input: unknown): Promise<void> {
  const parsed = consentRecordSchema.safeParse(input);
  if (!parsed.success) return;
  if (!rateLimit(`consent:${await clientIp()}`, 30, 10 * 60_000)) return;
  const c = parsed.data;
  // Bind the record to the subject in the cookie, so a script can't log consent for someone else.
  const cookie = (await cookies()).get("fb_consent")?.value;
  if (!cookie?.includes(c.subjectId)) return;
  getDb()
    .prepare(
      "INSERT INTO consent_log (subject_hash, policy_version, analytics, marketing, action, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      hmac(c.subjectId),
      legalVersions.cookies.version,
      c.analytics ? 1 : 0,
      c.marketing ? 1 : 0,
      c.action,
      new Date().toISOString(),
      daysFromNow(retentionDays.consentLog),
    );
}

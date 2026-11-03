import { z } from "zod";
import { pillars, services } from "@/config/services";

// Zod 4 probes `new Function` for its JIT, which our CSP (no unsafe-eval) correctly blocks.
z.config({ jitless: true });

// Values are stored with each enquiry; keep old ones valid only if they are still offered.
export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title, group: "Services" })),
  ...pillars.map((p) => ({ value: p.id, label: `${p.title} (any service)`, group: "Practices" })),
  { value: "general", label: "General enquiry", group: "Other" },
];

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(100, "Please keep this under 100 characters.");
const email = z.email("Please enter a valid email address.").max(254);
const phone = z
  .string()
  .trim()
  .max(20)
  .regex(/^$|^\+?[0-9\s-]{8,20}$/, "Please enter a valid phone number, or leave it blank.")
  .optional();
const consent = z.literal(true, { error: "Please confirm you have read the Privacy Notice." });

export const enquirySchema = z.object({
  name,
  email,
  phone,
  company: z.string().trim().max(120).optional(),
  service: z.enum(serviceValues, { error: "Please choose a topic." }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(2000),
  consent,
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email,
  consent: z.literal(true, { error: "Please confirm you would like to receive our updates." }),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const ALLOWED_CV_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const applicationSchema = z.object({
  name,
  email,
  phone,
  role: z.string().trim().max(120).optional(),
  message: z.string().trim().max(1500).optional(),
  consent,
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

export const requestTypes = [
  { value: "access", label: "Access: a summary of my personal data and how it is processed" },
  { value: "correction", label: "Correction or completion of my personal data" },
  { value: "erasure", label: "Erasure of my personal data" },
  { value: "withdraw", label: "Withdraw consent" },
  { value: "nominate", label: "Nominate a person to exercise my rights" },
  { value: "grievance", label: "Raise a grievance" },
] as const;

export const dataRightsSchema = z.object({
  requestType: z.enum(requestTypes.map((r) => r.value) as [string, ...string[]], {
    error: "Please choose a request type.",
  }),
  name,
  email,
  phone,
  description: z
    .string()
    .trim()
    .min(10, "Please describe your request (at least 10 characters).")
    .max(2000),
  consent,
});
export type DataRightsInput = z.infer<typeof dataRightsSchema>;

export const consentRecordSchema = z.object({
  subjectId: z.uuid(),
  analytics: z.boolean(),
  marketing: z.boolean(),
  action: z.enum(["accept_all", "reject_all", "custom", "withdraw"]),
});

export type ActionResult =
  { ok: true; ref?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** FormData → plain object for zod. Checkbox "on" → true. */
export function formToObject(form: FormData, fields: string[]): Record<string, unknown> {
  return Object.fromEntries(
    fields.map((f) => {
      const v = form.get(f);
      if (f === "consent") return [f, v === "on" || v === "true"];
      return [f, v === null || v === "" ? undefined : v];
    }),
  );
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

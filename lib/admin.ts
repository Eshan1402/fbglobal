import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { rm } from "node:fs/promises";
import { cookies } from "next/headers";
import { decrypt, hmac, signPath } from "./crypto";
import { audit, dataDir, getDb } from "./db";
import { env } from "./env";
import { requestTypes, serviceOptions } from "./forms/schemas";

const COOKIE = "fb_admin";
const SESSION_MS = 8 * 3600_000;

export type Submission = {
  id: string;
  kind: string;
  receivedAt: string;
  expiresAt: string;
  name: string;
  email: string;
  phone: string;
  /** Remaining answers, labelled and in reading order. */
  details: [label: string, value: string][];
  cvHref?: string;
};

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/admin",
} as const;

export const adminConfigured = () => !!env().ADMIN_PASSWORD;

export function passwordMatches(given: string): boolean {
  const expected = env().ADMIN_PASSWORD;
  // Comparing hashes keeps the lengths equal, as timingSafeEqual needs.
  return !!expected && timingSafeEqual(Buffer.from(hmac(given)), Buffer.from(hmac(expected)));
}

export async function startSession() {
  const token = randomBytes(32).toString("hex");
  const db = getDb();
  db.prepare("DELETE FROM admin_sessions WHERE expires_at < ?").run(Date.now());
  db.prepare("INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)").run(
    hmac(token),
    Date.now() + SESSION_MS,
  );
  (await cookies()).set(COOKIE, token, { ...cookieOptions, maxAge: SESSION_MS / 1000 });
  audit("admin.login");
}

export async function hasSession(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  return !!getDb()
    .prepare("SELECT 1 FROM admin_sessions WHERE token_hash = ? AND expires_at > ?")
    .get(hmac(token), Date.now());
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) getDb().prepare("DELETE FROM admin_sessions WHERE token_hash = ?").run(hmac(token));
  jar.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
}

type Row = Record<
  "id" | "kind" | "created_at" | "expires_at" | "email_enc" | "payload_enc",
  string
> &
  Record<"phone_enc" | "file_id", string | null>;

/** Callers must check hasSession() first. */
export function listSubmissions(): Submission[] {
  const rows = getDb()
    .prepare("SELECT * FROM submissions WHERE expires_at > ? ORDER BY created_at DESC")
    .all(new Date().toISOString()) as Row[];
  audit("admin.view");
  return rows.map((r) => {
    const p = JSON.parse(decrypt(r.payload_enc)) as Record<string, string | undefined>;
    const all: [string, string | undefined][] = [
      ["Company", p.company],
      ["Topic", serviceOptions.find((o) => o.value === p.service)?.label ?? p.service],
      ["Request", requestTypes.find((t) => t.value === p.requestType)?.label ?? p.requestType],
      ["Role", p.role],
      ["Message", p.message || p.description],
      ["Virus scan", p.scan],
      ["Consent given", p.policy && `Privacy Policy version ${p.policy}`],
    ];
    return {
      id: r.id,
      kind: r.kind,
      receivedAt: r.created_at,
      expiresAt: r.expires_at,
      name: p.name ?? "",
      email: decrypt(r.email_enc),
      phone: r.phone_enc ? decrypt(r.phone_enc) : "",
      details: all.filter((d): d is [string, string] => !!d[1]),
      cvHref: r.file_id ? signPath(`/api/admin/file/${r.file_id}`, 3600) : undefined,
    };
  });
}

/** Callers must check hasSession() first. Removes the record and its uploaded file. */
export async function removeSubmission(id: string) {
  const db = getDb();
  const row = db.prepare("SELECT file_id FROM submissions WHERE id = ?").get(id) as
    { file_id: string | null } | undefined;
  if (!row) return;
  if (row.file_id) await rm(dataDir("uploads", `${row.file_id}.enc`), { force: true });
  db.prepare("DELETE FROM submissions WHERE id = ?").run(id);
  audit("admin.delete", id);
}

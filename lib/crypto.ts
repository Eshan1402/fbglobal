import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { env } from "./env";

const encKey = () => Buffer.from(env().DATA_ENCRYPTION_KEY, "base64");
const hashKey = () => Buffer.from(env().HASH_KEY, "base64");

/** AES-256-GCM. Output: base64(iv[12] | tag[16] | ciphertext). */
export function encrypt(plain: string | Buffer): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encKey(), iv);
  const ct = Buffer.concat([cipher.update(plain), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ct]).toString("base64");
}

export function decryptBuffer(payload: string): Buffer {
  const raw = Buffer.from(payload, "base64");
  const decipher = createDecipheriv("aes-256-gcm", encKey(), raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]);
}

export const decrypt = (payload: string) => decryptBuffer(payload).toString("utf8");

/** Keyed hash for identifiers we must match later but never store raw (consent IDs, emails). */
export const hmac = (value: string) => createHmac("sha256", hashKey()).update(value).digest("hex");

/** Short-lived signed URLs for admin file access. */
export function signPath(path: string, ttlSeconds: number): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  return `${path}?exp=${exp}&sig=${hmac(`${path}:${exp}`)}`;
}

export function verifySignedPath(path: string, exp: string | null, sig: string | null): boolean {
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const expected = Buffer.from(hmac(`${path}:${exp}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Human-friendly reference: FB-YYMMDD-XXXXXX (no ambiguous characters). */
export function referenceId(prefix = "FB"): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const d = new Date();
  const date = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join("");
  return `${prefix}-${date}-${rand}`;
}

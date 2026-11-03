import "server-only";
import { rm } from "node:fs/promises";
import { audit, dataDir, getDb } from "./db";
import { log } from "./log";

/** Deletes every record past its retention date, and its encrypted upload. Idempotent. */
export async function purgeExpired(now = new Date()) {
  const db = getDb();
  const iso = now.toISOString();
  const files = db
    .prepare("SELECT file_id FROM submissions WHERE expires_at < ? AND file_id IS NOT NULL")
    .all(iso) as { file_id: string }[];
  for (const { file_id } of files) {
    await rm(dataDir("uploads", `${file_id}.enc`), { force: true });
  }
  const submissions = db.prepare("DELETE FROM submissions WHERE expires_at < ?").run(iso).changes;
  const consents = db.prepare("DELETE FROM consent_log WHERE expires_at < ?").run(iso).changes;
  const audits = db
    .prepare("DELETE FROM audit_log WHERE at < ?")
    .run(new Date(now.getTime() - 3 * 365 * 86_400_000).toISOString()).changes;
  db.exec("VACUUM");
  const result = {
    submissions: Number(submissions),
    files: files.length,
    consents: Number(consents),
    audits: Number(audits),
  };
  audit("retention.purge", JSON.stringify(result));
  log("info", "retention.purge", result);
  return result;
}

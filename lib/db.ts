import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { env } from "./env";

let db: DatabaseSync | undefined;

export function dataDir(...parts: string[]) {
  return path.resolve(env().DATA_DIR, ...parts);
}

export function getDb(): DatabaseSync {
  if (db) return db;
  mkdirSync(dataDir("uploads"), { recursive: true, mode: 0o700 });
  db = new DatabaseSync(dataDir("finbridge.sqlite"));
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,              -- enquiry | application | dataRights | newsletter
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      email_hash TEXT NOT NULL,
      email_enc TEXT NOT NULL,         -- field-level AES-256-GCM
      phone_enc TEXT,                  -- field-level AES-256-GCM
      payload_enc TEXT NOT NULL,       -- remaining fields, AES-256-GCM
      file_id TEXT,
      status TEXT NOT NULL DEFAULT 'received'
    );
    CREATE INDEX IF NOT EXISTS submissions_expiry ON submissions(expires_at);
    CREATE TABLE IF NOT EXISTS consent_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject_hash TEXT NOT NULL,
      policy_version TEXT NOT NULL,
      analytics INTEGER NOT NULL,
      marketing INTEGER NOT NULL,
      action TEXT NOT NULL,            -- accept_all | reject_all | custom | withdraw
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS audit_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      at TEXT NOT NULL,
      event TEXT NOT NULL,
      ref TEXT
    );
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL      -- epoch ms
    );
  `);
  return db;
}

export function audit(event: string, ref?: string) {
  getDb()
    .prepare("INSERT INTO audit_log (at, event, ref) VALUES (?, ?, ?)")
    .run(new Date().toISOString(), event, ref ?? null);
}

export const daysFromNow = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();

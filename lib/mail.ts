import "server-only";
import { env } from "./env";
import { log } from "./log";

type Mail = { to: string; subject: string; text: string };

/** Transactional mail via Resend's HTTP API. Without a key (dev), mail is skipped and a masked line is logged. */
export async function sendMail({ to, subject, text }: Mail): Promise<void> {
  const { RESEND_API_KEY, MAIL_FROM } = env();
  if (!RESEND_API_KEY || !MAIL_FROM) {
    log("info", "mail.skipped", { to, subject });
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: MAIL_FROM, to, subject, text }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) log("error", "mail.failed", { status: res.status, subject });
}

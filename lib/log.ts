import "server-only";

const EMAIL = /([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
const PHONE = /(\+?\d[\d\s-]{6,}\d)/g;

/** Masks emails and phone numbers so personal data never reaches logs. */
export function mask(input: string): string {
  return input
    .replace(EMAIL, (_, first: string, domain: string) => `${first}***@${domain}`)
    .replace(PHONE, (m) => `${"*".repeat(Math.max(0, m.length - 2))}${m.slice(-2)}`);
}

type Level = "info" | "warn" | "error";

/** Structured log line. Pass only non-personal context; strings are masked as a backstop. */
export function log(level: Level, event: string, ctx: Record<string, unknown> = {}) {
  // Mask the event payload only, so the timestamp is never mistaken for a phone number.
  const body = mask(JSON.stringify({ event, ...ctx }));
  const sink = { info: console.info, warn: console.warn, error: console.error }[level];
  sink(`{"t":"${new Date().toISOString()}","level":"${level}",${body.slice(1)}`);
}

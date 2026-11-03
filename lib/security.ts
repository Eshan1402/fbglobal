import "server-only";
import { headers } from "next/headers";
import { env } from "./env";
import { log } from "./log";
import { rateLimit } from "./rate-limit";
import { verifyTurnstile } from "./turnstile";

/** Client IP from the reverse proxy. Only trustworthy behind a proxy that overwrites X-Forwarded-For. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** Strip control characters and angle brackets; collapse whitespace on single-line fields. */
export function clean(value: unknown, multiline = false): string {
  const s = String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, "")
    .trim();
  return multiline ? s : s.replace(/\s+/g, " ");
}

export type GuardResult = { ok: true; ip: string } | { ok: false; error: string };

const GENERIC =
  "We couldn't send this right now. Please try again in a few minutes, or email us directly.";

/**
 * Runs before every mutation: CSRF origin check (on top of Next's built-in Server Action check),
 * honeypot, per-IP per-route rate limit, and Turnstile.
 */
export async function guard(route: string, form: FormData, limit = 5): Promise<GuardResult> {
  const h = await headers();
  const origin = h.get("origin");
  const expected = new URL(env().NEXT_PUBLIC_SITE_URL).origin;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || (origin !== expected && new URL(origin).host !== host)) {
    log("warn", "security.origin_rejected", { route });
    return { ok: false, error: GENERIC };
  }

  const ip = await clientIp();

  if (String(form.get("website") ?? "") !== "") {
    log("warn", "security.honeypot", { route });
    // Pretend success to bots; nothing is stored.
    return { ok: false, error: "" };
  }

  if (!rateLimit(`${route}:${ip}`, limit, 10 * 60_000)) {
    log("warn", "security.rate_limited", { route });
    return {
      ok: false,
      error: "Too many submissions from your network. Please wait ten minutes and try again.",
    };
  }

  if (!(await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip))) {
    log("warn", "security.turnstile_failed", { route });
    return {
      ok: false,
      error: "We couldn't verify this submission. Please refresh the page and try again.",
    };
  }

  return { ok: true, ip };
}

export { GENERIC as genericError };

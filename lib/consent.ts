// Client + server shared consent cookie format. The cookie itself is strictly necessary (it stores the choice).
export const CONSENT_COOKIE = "fb_consent";
export const CONSENT_MAX_AGE = 180 * 24 * 3600; // re-ask after 6 months

export type Consent = { id: string; v: string; analytics: boolean; marketing: boolean; t: string };

export function parseConsent(raw: string | undefined): Consent | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(decodeURIComponent(raw)) as Partial<Consent>;
    if (typeof c.id !== "string" || typeof c.v !== "string") return null;
    return {
      id: c.id,
      v: c.v,
      analytics: c.analytics === true,
      marketing: c.marketing === true,
      t: String(c.t ?? ""),
    };
  } catch {
    return null;
  }
}

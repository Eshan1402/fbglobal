import { type BrowserContext, expect, type Page } from "@playwright/test";

/** Pre-set a "rejected" consent cookie so the banner does not cover the page under test. */
export async function dismissConsent(context: BrowserContext, baseURL: string) {
  const value = {
    id: "11111111-1111-4111-8111-111111111111",
    v: "1.0",
    analytics: false,
    marketing: false,
    t: "",
  };
  await context.addCookies([
    { name: "fb_consent", value: encodeURIComponent(JSON.stringify(value)), url: baseURL },
  ]);
}

/** Wait until Cloudflare Turnstile (test key) has issued a token into the form. */
export async function waitForTurnstile(page: Page) {
  await expect(page.locator('input[name="cf-turnstile-response"]').first()).not.toHaveValue("", {
    timeout: 20_000,
  });
}

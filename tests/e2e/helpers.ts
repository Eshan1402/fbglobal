import { type BrowserContext, expect, type Page } from "@playwright/test";

/** Consently's consent cookie, so its banner does not cover the page under test. */
export function consentCookie(baseURL: string, categories: string[] = ["necessary"]) {
  const value = { status: "rejected", categories, timestamp: Date.now() };
  return {
    name: "consently_consent",
    value: encodeURIComponent(JSON.stringify(value)),
    url: baseURL,
  };
}

export async function dismissConsent(context: BrowserContext, baseURL: string) {
  await context.addCookies([consentCookie(baseURL)]);
}

/** Wait until Cloudflare Turnstile (test key) has issued a token into the form. */
export async function waitForTurnstile(page: Page) {
  await expect(page.locator('input[name="cf-turnstile-response"]').first()).not.toHaveValue("", {
    timeout: 20_000,
  });
}

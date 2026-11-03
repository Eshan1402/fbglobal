import { expect, test } from "@playwright/test";
import { dismissConsent } from "./helpers";

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

test("home renders with a single h1 and skip link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("Prepared for the rating");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("expertise mega menu is keyboard operable", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop navigation");
  await page.goto("/");
  const trigger = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("button", { name: "Our Expertise", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const link = page.getByRole("link", { name: "Credit Rating Advisory" }).first();
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await link.click();
  await expect(page).toHaveURL(/\/services\/credit-rating-advisory$/);
  await expect(page.locator("h1")).toHaveText("Credit Rating Advisory");
});

test("insights menu links out to DPDP Edge in a new tab", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop navigation");
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("button", { name: "Insights" })
    .click();
  const open = page.locator('[data-state="open"]');
  await expect(open.locator('a[href^="/insights#"]')).toHaveCount(6);
  const edge = open.locator('a[href^="https://www.dpdpedge.com"]');
  await expect(edge).toHaveAttribute("target", "_blank");
  await expect(edge).toHaveAttribute("rel", /noopener/);
});

test("retired DPDP pages redirect to DPDP Edge", async ({ request }) => {
  const res = await request.get("/dpdp/breach-response", { maxRedirects: 0 });
  expect([301, 308]).toContain(res.status());
  expect(res.headers().location).toContain("dpdpedge.com");
});

test("mobile menu opens, expands and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile navigation");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Our Expertise" }).click();
  await dialog.getByRole("link", { name: "SME IPO Advisory" }).click();
  await expect(page).toHaveURL(/\/services\/sme-ipo-advisory$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("legacy .aspx URLs 301 to new pages", async ({ request }) => {
  const res = await request.get("/CreditRatingAdvisory.aspx", { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(res.headers().location).toContain("/services/credit-rating-advisory");
});

test("unknown pages render the designed 404", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("isn’t on our books");
});

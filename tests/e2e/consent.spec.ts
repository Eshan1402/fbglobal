import { expect, test } from "@playwright/test";
import { consentCookie } from "./helpers";

const ANALYTICS = "analytics.example.test";

for (const [label, categories, expected] of [
  ["rejected", ["necessary"], 0],
  ["accepted", ["necessary", "analytics"], 1],
] as const) {
  test(`analytics loads only with Consently analytics consent (${label})`, async ({
    page,
    context,
    baseURL,
  }) => {
    const hits: string[] = [];
    await context.route(`**://${ANALYTICS}/**`, (route) => {
      hits.push(route.request().url());
      return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
    });
    await context.addCookies([consentCookie(baseURL!, [...categories])]);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(hits.length > 0 ? 1 : 0).toBe(expected);
  });
}

test("footer link opens Consently preferences", async ({ page, context, baseURL }) => {
  await context.addCookies([consentCookie(baseURL!)]);
  await page.goto("/");
  await page.getByRole("button", { name: "Manage cookie preferences" }).click();
  await expect(page.locator("#consently-modal")).toBeVisible();
});

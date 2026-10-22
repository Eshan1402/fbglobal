import { expect, test } from "@playwright/test";

const ANALYTICS = "analytics.example.test";

test("reject all: banner closes and no analytics request is ever made", async ({
  page,
  context,
}) => {
  const hits: string[] = [];
  await context.route(`**://${ANALYTICS}/**`, (route) => {
    hits.push(route.request().url());
    return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
  });

  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookie consent" });
  await expect(banner).toBeVisible();
  expect(hits).toHaveLength(0); // nothing before consent

  // Reject and Accept must be equally prominent.
  const reject = banner.getByRole("button", { name: "Reject all" });
  const accept = banner.getByRole("button", { name: "Accept all" });
  expect(await reject.getAttribute("class")).toBe(await accept.getAttribute("class"));

  await reject.click();
  await expect(banner).toBeHidden();
  await page.reload();
  await page.goto("/services");
  await expect(page.getByRole("region", { name: "Cookie consent" })).toHaveCount(0);
  expect(hits).toHaveLength(0);

  const cookie = (await context.cookies()).find((c) => c.name === "fb_consent");
  expect(JSON.parse(decodeURIComponent(cookie!.value))).toMatchObject({
    analytics: false,
    marketing: false,
  });
});

test("granular choice and withdrawal from the footer", async ({ page, context }) => {
  const hits: string[] = [];
  await context.route(`**://${ANALYTICS}/**`, (route) => {
    hits.push(route.request().url());
    return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Choose cookies" }).click();
  const panel = page.getByRole("dialog", { name: "Cookie preferences" });
  const analytics = panel.getByRole("switch", { name: "Analytics" });
  await expect(analytics).toHaveAttribute("aria-checked", "false"); // nothing pre-ticked
  await analytics.click();
  await panel.getByRole("button", { name: "Save my choices" }).click();
  await expect.poll(() => hits.length).toBeGreaterThan(0);

  // Withdraw: reopen from the footer and switch analytics off.
  await page.getByRole("button", { name: "Manage cookie preferences" }).click();
  await page
    .getByRole("dialog", { name: "Cookie preferences" })
    .getByRole("button", { name: "Reject all" })
    .click();
  await page.waitForLoadState("load");
  const before = hits.length;
  await page.goto("/about");
  expect(hits.length).toBe(before);
});

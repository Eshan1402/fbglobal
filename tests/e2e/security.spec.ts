import { expect, test } from "@playwright/test";

test("security headers and strict CSP are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  const csp = h["content-security-policy"]!;
  expect(csp).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
  expect(csp).not.toMatch(/script-src[^;]*unsafe-(inline|eval)/);
  expect(csp).toMatch(/style-src 'self' 'nonce-/);
  expect(csp).toContain("frame-ancestors 'none'");
  expect(h["strict-transport-security"]).toBe("max-age=63072000; includeSubDomains; preload");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["cross-origin-opener-policy"]).toBe("same-origin");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("purge job rejects unauthenticated calls", async ({ request }) => {
  expect((await request.post("/api/cron/purge")).status()).toBe(401);
});

test("admin file route never serves unsigned requests", async ({ request }) => {
  expect(
    (await request.get("/api/admin/file/00000000-0000-4000-8000-000000000000.pdf")).status(),
  ).toBe(404);
});

test("security.txt is published", async ({ request }) => {
  const res = await request.get("/.well-known/security.txt");
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain("Expires:");
});

test("no console CSP violations on key pages", async ({ page, context, baseURL }) => {
  const value = {
    id: "11111111-1111-4111-8111-111111111111",
    v: "1.0",
    analytics: false,
    marketing: false,
    t: "",
  };
  await context.addCookies([
    { name: "fb_consent", value: encodeURIComponent(JSON.stringify(value)), url: baseURL! },
  ]);
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of [
    "/",
    "/about",
    "/insights",
    "/services/credit-rating-advisory",
    "/privacy-policy",
    "/contact",
  ]) {
    await page.goto(path);
    await page.waitForLoadState("load");
  }
  expect(errors.filter((e) => /Content Security Policy|hydrat/i.test(e))).toEqual([]);
});

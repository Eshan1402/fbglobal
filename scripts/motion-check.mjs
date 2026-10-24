// Verifies scroll-linked motion with reduced motion OFF: node scripts/motion-check.mjs <baseUrl> <outDir>
import { chromium } from "@playwright/test";
const [base, out] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
await ctx.addCookies([{ name: "fb_consent", value: encodeURIComponent(JSON.stringify({ id: "00000000-0000-4000-8000-000000000000", v: "1.0", analytics: false, marketing: false, t: "" })), url: base }]);
const p = await ctx.newPage();
const errors = [];
p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
p.on("pageerror", (e) => errors.push(e.message));
await p.goto(base + "/", { waitUntil: "load" });
await p.waitForTimeout(1500);
const scaleTop = await p.evaluate(() => getComputedStyle(document.querySelector(".origin-top")).transform);
await p.mouse.wheel(0, 500);
await p.waitForTimeout(800);
const scaleScrolled = await p.evaluate(() => getComputedStyle(document.querySelector(".origin-top")).transform);
console.log("hero tile transform top:", scaleTop, "| after scroll:", scaleScrolled);
// Pinned steps: scroll into the section and read the active step at two depths.
const sec = await p.evaluate(() => { const s = document.querySelector('[aria-labelledby="steps-how-we-work"]'); return s.getBoundingClientRect().top + scrollY; });
for (const f of [0.1, 0.6]) {
  await p.evaluate(([y]) => scrollTo(0, y), [sec + f * 2 * 900 * 1.5]);
  await p.waitForTimeout(700);
  const active = await p.evaluate(() => document.querySelector('[aria-labelledby="steps-how-we-work"] li[data-active] h3')?.textContent);
  console.log(`steps at ${f}: active =`, active);
}
await p.screenshot({ path: `${out}/motion-steps-1440.png` });
// Shared-title navigation.
await p.goto(base + "/services", { waitUntil: "load" });
await p.getByRole("link", { name: /Credit Rating Advisory/ }).first().click();
await p.waitForURL(/credit-rating-advisory/);
await p.waitForTimeout(800);
console.log("after morph nav h1:", await p.locator("h1").textContent());
console.log("errors:", errors.length ? errors : "none");
await b.close();

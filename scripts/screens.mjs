// Checkpoint screenshots: node scripts/screens.mjs <baseUrl> <outDir> <path...>
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const [base, out, ...paths] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const width of [1440, 375]) {
  const ctx = await browser.newContext({ viewport: { width, height: width > 400 ? 900 : 812 }, reducedMotion: "reduce", colorScheme: process.env.SCHEME === "dark" ? "dark" : "light" });
  const consent = { id: "00000000-0000-4000-8000-000000000000", v: "1.0", analytics: false, marketing: false, t: "" };
  await ctx.addCookies([{ name: "fb_consent", value: encodeURIComponent(JSON.stringify(consent)), url: base }]);
  const page = await ctx.newPage();
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: "load" });
    // Walk the page so whileInView reveals fire, then return to top.
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 400) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(700);
    const name = (path === "/" ? "home" : path.slice(1).replaceAll("/", "_")) + `-${width}${process.env.SCHEME === "dark" ? "-dark" : ""}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    console.log(name);
  }
  await ctx.close();
}
await browser.close();

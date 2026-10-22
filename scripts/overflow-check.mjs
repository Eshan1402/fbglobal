// Lists elements wider than a 375px viewport: node scripts/overflow-check.mjs <baseUrl> <path...>
import { chromium } from "@playwright/test";
const [base, ...paths] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 375, height: 812 } });
for (const path of paths) {
  await p.goto(base + path, { waitUntil: "load" });
  await p.waitForTimeout(1200);
  const res = await p.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.right > W + 1 && r.width > 0) out.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 80)} right=${Math.round(r.right)}`);
    }
    return { scrollW: document.documentElement.scrollWidth, W, out: out.slice(0, 8) };
  });
  console.log(path, res.scrollW, "/", res.W, "\n  " + res.out.join("\n  "));
}
await b.close();

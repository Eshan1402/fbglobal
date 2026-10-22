// Prints console errors/warnings for each path: node scripts/console-check.mjs <baseUrl> <path...>
import { chromium } from "@playwright/test";
const [base, ...paths] = process.argv.slice(2);
const b = await chromium.launch();
for (const path of paths) {
  const p = await b.newPage();
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log(path, m.type(), m.text().slice(0, 300)));
  p.on("pageerror", (e) => console.log(path, "pageerror", e.message.slice(0, 300)));
  const r = await p.goto(base + path, { waitUntil: "networkidle" });
  console.log(path, r?.status());
  await p.waitForTimeout(800);
  await p.close();
}
await b.close();

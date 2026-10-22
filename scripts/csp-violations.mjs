// Logs CSP violations (securitypolicyviolation events) on a page: node scripts/csp-violations.mjs <url>
import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage();
await p.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => console.log("CSP", e.violatedDirective, e.blockedURI, e.sourceFile, e.sample)));
p.on("console", (m) => m.text().startsWith("CSP") && console.log(m.text()));
await p.goto(process.argv[2], { waitUntil: "load" });
await p.waitForTimeout(5000);
await b.close();

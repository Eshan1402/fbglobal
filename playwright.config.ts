import { randomBytes } from "node:crypto";
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const key = () => randomBytes(32).toString("base64");

// Tests run against a production build, with throwaway keys and Cloudflare's always-pass Turnstile test keys.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /navigation/ },
  ],
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
    env: {
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
      DATA_ENCRYPTION_KEY: key(),
      HASH_KEY: key(),
      DATA_DIR: "./.data/test",
      CRON_SECRET: key(),
      ADMIN_PASSWORD: "e2e-admin-password",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
      TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
      NEXT_PUBLIC_ANALYTICS_SRC: "https://analytics.example.test/script.js",
      NEXT_PUBLIC_ANALYTICS_DOMAIN: "fbglobal.in",
    },
  },
});

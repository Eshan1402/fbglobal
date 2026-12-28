# FinBridge Advisors: website

This is the marketing and enquiry site for FinBridge Advisors, a credit rating and capital markets advisory firm in Rewa, Madhya Pradesh. It also hosts the proposed DPDP compliance service line.

**Stack:**

- Next.js 16 (App Router) with TypeScript in strict mode
- Tailwind CSS 4
- Motion (`motion/react`)
- Radix primitives
- React Hook Form with Zod
- MDX for Insights
- Playwright

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the keys (see below)
npm run dev
```

You need Node 22.13 or later, because the site uses the built-in `node:sqlite`.

> **iCloud note:** this folder sits in iCloud Drive. `node_modules` and `.next` are symlinks to `*.nosync` folders so iCloud doesn't sync them. Keep it that way, or move the repository out of iCloud.

## Environment variables

`lib/env.ts` validates these the first time they are used. A missing or invalid value fails loudly, and the variable names are never logged.

| Variable                                                    | Required    | Notes                                                                                                                 |
| ----------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                      | yes         | Canonical origin. Also used for the CSRF origin check.                                                                |
| `DATA_ENCRYPTION_KEY`                                       | yes         | 32 bytes, base64. AES-256-GCM key for submissions and uploads.                                                        |
| `HASH_KEY`                                                  | yes         | 32 bytes, base64. HMAC key for hashed identifiers and signed admin links.                                             |
| `DATA_DIR`                                                  | yes         | SQLite and encrypted uploads. Must be outside `public/`, on a persistent, encrypted volume.                           |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`   | yes         | Cloudflare Turnstile. `.env.example` ships Cloudflare's test keys.                                                    |
| `CRON_SECRET`                                               | yes         | At least 24 characters. Bearer token for the retention job.                                                           |
| `RESEND_API_KEY`, `MAIL_FROM`, `ADMIN_EMAIL`                | prod        | Transactional email. In dev, mail is skipped and a masked line is logged.                                             |
| `ADMIN_PASSWORD`                                            | prod        | At least 12 characters. Opens `/admin`, where form submissions are read and deleted. If unset, `/admin` stays locked. |
| `CLAMAV_ADDRESS`                                            | recommended | `host:port` of a `clamd` daemon for CV scanning. If unset, scans are skipped and recorded as skipped.                 |
| `NEXT_PUBLIC_ANALYTICS_SRC`, `NEXT_PUBLIC_ANALYTICS_DOMAIN` | optional    | Plausible or Umami script. Loaded only after analytics consent.                                                       |

To generate a key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Scripts

| Script                               | What it does                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------ |
| `npm run dev`                        | Development server                                                                   |
| `npm run build` / `npm start`        | Production build and server (`output: "standalone"`)                                 |
| `npm run lint` / `npm run typecheck` | ESLint (zero warnings) and `tsc`                                                     |
| `npm run test:e2e`                   | Builds, starts on port 3100 with throwaway keys, and runs the Playwright smoke tests |
| `npm run purge`                      | Calls the retention job (see below)                                                  |

Husky runs lint-staged (ESLint and Prettier) on every commit.

## Deployment

The app is a Node server. It needs a writable, persistent `DATA_DIR`, so serverless platforms with an ephemeral disk are not suitable without a storage change.

1. **Host it in India.** For example, an AWS Mumbai or Azure Central India VM or container with an encrypted volume. This keeps personal data in the country and simplifies the cross-border section of the Privacy Policy.
2. **Put it behind a reverse proxy.** Caddy, nginx or Cloudflare all work. The proxy must:
   - terminate TLS;
   - overwrite `X-Forwarded-For`, because rate limiting trusts the first hop;
   - redirect HTTP to HTTPS.
3. **Build and run:**
   - `npm ci && npm run build`
   - run `node .next/standalone/server.js` with the environment set.
4. **Schedule the retention job daily**, for example with cron:
   ```
   15 2 * * *  curl -fsS -X POST -H "Authorization: Bearer $CRON_SECRET" https://fbglobal.in/api/cron/purge
   ```
5. **Run a single instance**, or move `lib/rate-limit.ts` to Redis first. The in-memory limiter is per process.
6. **Back up `DATA_DIR` encrypted, and keep backups shorter than the longest retention period.**

## Editing content

Copy and navigation live in typed files. JSX holds no hard-coded copy.

| What                                                                         | Where                  |
| ---------------------------------------------------------------------------- | ---------------------- |
| Firm details, contact, Grievance Officer, policy versions, retention periods | `config/site.ts`       |
| Services and pillars (the 11 services)                                       | `config/services.ts`   |
| DPDP services, FAQ, approach                                                 | `config/dpdp.ts`       |
| About text, team, statistics                                                 | `config/about.ts`      |
| Industries                                                                   | `config/industries.ts` |
| Navigation and footer                                                        | `config/nav.ts`        |
| Legacy `.aspx` 301 map                                                       | `config/redirects.ts`  |
| Privacy, cookie and terms text                                               | `content/legal/*.tsx`  |

**Show-when-ready blocks:**

- **Team page and its menu item:** appear when `team` in `config/about.ts` has entries.
- **Statistics with count-up:** appear when `stats` has entries. Use verified numbers only.
- **Insights:** add `content/insights/<slug>.mdx` with `export const metadata = { title, description, date, author }`. A file whose name starts with `_` is a draft, shown in development only. The Insights nav item and `/insights` appear once one published article exists.

### Updating the DPDP dates

Edit `dpdpDates` in `config/dpdp.ts`, and set `asOf` to the date you checked them. The hub timeline, the homepage band and the "You are here" marker all read from this list.

### Updating legal pages

1. Edit the text in `content/legal/`.
2. Bump the version and `lastUpdated` in `legalVersions` (`config/site.ts`).
   - Bumping `legalVersions.cookies.version` makes every visitor see the consent banner again.
   - The new version is written into every new consent record.
3. Review banners show in development. In production they are hidden unless `SHOW_REVIEW_BANNERS=true`.

## Data handling (DPDP by design)

See [`SECURITY.md`](SECURITY.md) for the full control list, and [`docs/incident-response.md`](docs/incident-response.md) for breach handling.

**Retention job:** `lib/retention.ts` deletes expired submissions and their encrypted files, consent records past their retention, and audit entries older than 3 years. It records each run in `audit_log`. Retention periods are set in `retentionDays` in `config/site.ts`. The job is idempotent and safe to run more often than daily.

## Project structure

```
app/            routes (App Router), API handlers, metadata routes
components/ui   primitives: button, field, accordion, reveal, placeholder
components/layout, consent, forms, motifs, sections
config/         typed content and configuration
content/        legal text, MDX insights
lib/            env, crypto, db, security, mail, uploads, retention, motion presets
styles/         design tokens (tokens.css)
tests/e2e       Playwright smoke tests
docs/           design direction, incident response, screenshots
```

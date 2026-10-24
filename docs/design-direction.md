# FinBridge: Design Direction (Step 0, awaiting approval)

Design read: an institutional advisory site for CFOs, promoters and boards of mid-to-large Indian enterprises. The language is editorial and Swiss-leaning, closer to a financial publication than a fintech app.

Dials (design-taste-frontend): variance 6, motion 3, density 3 to 4. That means asymmetric but calm, motion that only explains something, and generous space.

## 1. Reference study (1 image supplied)

**Monochrome fintech landing (black/white split, 3D blobs, floating UI cards)**

- **Take:** the 50/50 split hero, where one dark half carries the headline and one light half carries the visual. Also the sticky left-rail section index with an active dot, and large left-aligned headings sitting over short body copy on a wide measure.
- **Take:** the dark data cards with big figures and tiny labels. They prove that numbers can be the visual. We use them only where real numbers exist.
- **Do not copy:** the 3D blobs and chrome shapes, floating fake-UI widgets with invented balances, pill buttons everywhere, social icons in the hero, the pure #000 and #FFF, and the tiny low-contrast body text (about 9px in the reference).

**Combined direction:** keep the reference's split, its section rail and its "figures as graphics" idea. Swap the 3D renders for drawn finance geometry (an arc, a rating scale, ledger rules) and swap the monochrome for ink with one gold accent.

## 2. Mood and keywords

Institutional · editorial · measured · ledger-precise · quietly confident · Indian-enterprise serious (not Silicon Valley fintech).

## 3. Colour tokens (WCAG contrast verified)

| Token           | Light     | Dark      | Use                                                                            |
| --------------- | --------- | --------- | ------------------------------------------------------------------------------ |
| `--bg`          | `#F4F2EC` | `#0B1320` | page                                                                           |
| `--surface`     | `#FBFAF7` | `#121C2C` | raised panels, menus                                                           |
| `--ink`         | `#0F1A2A` | `#ECE8DF` | text, primary CTA fill (15.6:1 / 15.2:1)                                       |
| `--muted`       | `#4B5566` | `#A2ACBB` | secondary text, input borders (6.7:1 / 8.1:1)                                  |
| `--line`        | `#D9D4C8` | `#26344B` | decorative hairlines only (never input borders)                                |
| `--accent`      | `#8A5A12` | `#D2A857` | muted gold: links, active marker, focus ring, rating highlight (5.3:1 / 8.4:1) |
| `--accent-wash` | `#EDE4D0` | `#1E2636` | quiet tint bands                                                               |
| `--danger`      | `#9B2C2C` | `#F08A8A` | form errors                                                                    |
| `--band`        | `#0F1A2A` | `#060B14` | full-bleed ink bands (hero left, CTA)                                          |

- The accent is limited to about 5% of any viewport. The primary CTA is an ink fill with paper-coloured text, not gold.
- Selection colour: `--accent-wash` background with `--ink` text.
- Theme: follows `prefers-color-scheme`, locked per page (no mid-page inversion). The ink "band" sections are a deliberate surface tint, not a theme flip.

## 4. Font pairing

- **Display: Newsreader** (variable, with an optical-size axis). It is a serif drawn for screen headlines. The editorial serif is justified here because the brief is a financial publication and advisory register.
- **Body/UI: IBM Plex Sans.** ui-ux-pro-max's "Financial Trust" pairing. It is engineered for data, has true tabular figures (`tnum`), and has a sibling, IBM Plex Sans Devanagari, if a Hindi version comes later.
- **Data/labels: IBM Plex Mono**, used sparingly for ratings (AAA, BBB+), dates and reference IDs.
- All three are self-hosted via `next/font`, so there are no runtime Google requests.
- Deviation, stated openly: ui-ux-pro-max proposed EB Garamond with Lato. EB Garamond has a book-face x-height that is weak below 32px, and Lato reads as dated. Newsreader with Plex keeps the same legal-trust mood with better screen performance.

## 5. Type scale (fluid, ratio 1.25 at 375px up to 1.333 at 1440px)

| Step    | Mobile | Desktop | Font                                                                 |
| ------- | ------ | ------- | -------------------------------------------------------------------- |
| display | 44     | 88      | Newsreader 400, -0.02em, lh 1.02                                     |
| h1      | 36     | 64      | Newsreader 400, lh 1.06                                              |
| h2      | 28     | 44      | Newsreader 400, lh 1.12                                              |
| h3      | 22     | 28      | Plex Sans 500, lh 1.25                                               |
| lead    | 18     | 21      | Plex Sans 400, lh 1.55                                               |
| body    | 16     | 17      | Plex Sans 400, lh 1.6, max 68ch                                      |
| small   | 14     | 14      | Plex Sans 400                                                        |
| label   | 12     | 12      | Plex Sans 500 small-caps, +0.08em (rationed: about 1 per 3 sections) |
| figure  | 40     | 72      | Plex Sans 300, `tnum lnum`                                           |

## 6. Spacing and grid

- **Base unit 4px.** Scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 144 · 192.
- **Section rhythm uses three sizes, used deliberately:** tight 64/96 for related bands, standard 96/144, and open 144/192 before major chapter shifts. Equal spacing everywhere is banned.
- **Grid:** 12 columns, max 1360px, 24px gutter, side margins `clamp(20px, 5vw, 72px)`. 8 columns at md, 4 columns at below 768px with a 16px gutter.
- **Recurring placements:**
  - Headings start on column 1 or 2.
  - Reading columns sit at columns 3–9 or 5–11.
  - Visual columns sit at 8–12.
  - A sticky section rail sits at columns 1–2 on long pages (taken from the reference).
- Every asymmetric layout collapses to a single column below 768px, declared per component.

## 7. Corner radius and shadow

- **Radius 2px** for all buttons, cards, inputs, menus and dialogs. It is sharp and printed-document-like. The only exception is rating chips and avatars, which are full-round (documented rule).
- **No card shadows.** Hierarchy comes from hairlines, surface tint and space.
- **One elevation level**, used only for menus, dialogs and the consent panel: `0 12px 32px -12px rgb(15 26 42 / 0.18)` (ink-tinted, never pure black).
- **Card hover:** a 4px lift plus the hairline darkening to `--muted`.

## 8. Icons

Lucide, stroke 1.5, at 20px (16px inline), always `currentColor`, and `aria-hidden` unless an icon stands alone with a label. The SVG motifs are custom and few: the bridge arc, the rating scale, ledger rules and a sparkline. They are illustrations, not icons.

## 9. Motion principles

- **Easing:** `[0.22, 1, 0.36, 1]` throughout. Durations: micro 0.2s, UI 0.4s, reveal 0.6s, drawn paths 0.8 to 1.1s. Exits run at about 70% of the enter duration.
- **Choreography:**
  - One focal group per viewport.
  - Stagger 70ms.
  - `whileInView` with `once: true, margin: "-10%"`.
  - Fade-up distance is 12px, not 40px.
- **Signature moments (4):**
  1. Hero bridge arc drawing itself, under 1.1s total.
  2. Rating scale (D to AAA) whose marker climbs as you scroll.
  3. Process timeline (Understand → Evaluate → Strategise → Deliver) with a scroll-linked progress line.
  4. DPDP key-dates timeline with a "today" marker. Today is 22 Oct 2026, which sits between Rules notification and Consent Manager go-live.
- **Mega menu:** built to full a11y standard, but it is not treated as a signature moment.
- **No springs on content.** No parallax.
- **Reduced motion:** `MotionConfig reducedMotion="user"`. Every motif renders its final state statically.

## 10. Homepage layouts (two options)

### A. "Split ledger": closest to the reference

```
┌──────────────────────── header: logo · nav (one line) · [Book a Consultation] ────┐
├───────────── ink band ──────────────┬──────────── paper ────────────────────────┤
│ H1 (Newsreader, 2 lines)            │   bridge arc drawing over ledger rules,     │
│ sub (≤ 20 words)                    │   rating ticks D · C · B · BBB · A · AAA    │
│ [Book a Consultation]  Our services→│   along the arc's foot                      │
├─────────────────────────────────────┴───────────────────────────────────────────┤
│ col 1-2 rail │ col 3-9: who we are (lead para)       │ col 10-12: facts from brief│
├──────────────┴────────────────────────────────────────┴───────────────────────────┤
│ SERVICES: core pillar as a large 7-col panel │ 3 other pillars stacked, 5-col     │
├───────────────────────────────────────────────────────────────────────────────────┤
│ PROCESS: horizontal 4-step timeline, scroll-linked line (full-bleed)              │
├───────────────────────────────────────────────────────────────────────────────────┤
│ DPDP band (accent-wash): H2 left 1-6 │ key-dates mini-timeline 7-12 │ link /dpdp  │
├───────────────────────────────────────────────────────────────────────────────────┤
│ Industries: typographic index list, 2 columns, hover reveals one-line descriptor  │
├───────────── ink band: CTA H2 + short form (name, email, service, message) ───────┤
└ footer: 4 columns · legal links · Manage cookie preferences · © 2026 ─────────────┘
```

### B. "Editorial front page": typography-led

```
┌ header ──────────────────────────────────────────────────────────────────────────┐
│ col 1-8: display H1 across full width, paper bg                                  │
│ col 9-12: sub + CTA, aligned to H1 baseline                                      │
│ ───── full-width rating scale rule (D → AAA) that animates once under the H1 ─── │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 4 pillars as a numbered editorial list (01–04), core pillar expanded by default, │
│ others are rows that open on hover/focus; right column shows the services inside │
├──────────────────────────────────────────────────────────────────────────────────┤
│ ink band: "How we work" process timeline                                         │
├──────────────────────────────────────────────────────────────────────────────────┤
│ split: DPDP explainer col 2-6 │ date timeline col 8-12                           │
├──────────────────────────────────────────────────────────────────────────────────┤
│ CTA + footer                                                                     │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Recommendation: A.** It takes the reference's strongest move (the split), and the arc motif has room to be the hero visual. Without photography, B depends entirely on type, which is riskier until real images exist.

## 11. Skill outputs relied on

- **ui-ux-pro-max `--design-system`:**
  - Used: the pattern "Trust & Authority + Conversion" (CTA in nav and primary), "accent for CTA only", 44px targets, 3–4px focus rings, skip links and reduced motion.
  - Not used: EB Garamond/Lato and the blue `#0369A1` CTA (see §4).
- **ui-ux-pro-max colour search:** the "Banking/Traditional Finance" result (navy `#0F172A` with gold `#A16207`). I warmed the navy to `#0F1A2A` and darkened the gold to `#8A5A12`, so it reaches AA on the warm paper (`#A16207` gives 4.46:1 there, which fails).
- **ui-ux-pro-max typography search:** "Financial Trust: IBM Plex Sans".
- **design-taste-frontend (substitute for `frontend-design`, which is not installed):**
  - Applied: dials, the em-dash ban in shipped copy, one accent locked across the page, one radius system, the split-header and three-equal-cards bans, eyebrow rationing, and the hero discipline (≤ 20-word sub, ≤ 2-line H1, max `pt-24`).
- **Where your prompt overrides the skill:** Lucide (the skill prefers Phosphor), numbered sections (the skill bans them, so I use them only on the pillar list and process steps, where the number carries meaning), and the custom SVG motifs (the skill discourages hand-drawn SVG, but you asked for them).

---

## Revision 2: Apple-inspired system (2026-10-24)

This revision was requested by the client team. It was audited against the `apple-design` skill (HIG references: `design-principles`, `branding`, `motion`, `materials`, `layout`, `typography`, `color`, `accessibility`, `dark-mode`), with brand consistency checked using `ui-ux-pro-max:brand`. The token values live in `styles/tokens.css`.

**What changed, and why**

- **Typeface.** The system stack (SF Pro on Apple devices) now leads, with self-hosted Inter as the fallback on everything else. The Newsreader serif and IBM Plex are gone. The skill flags cream paper with a high-contrast serif as a recognised template look, and HIG `typography.md` says "Minimize the number of typefaces you use".
- **Colour, one meaning each:**
  - `--accent #0066cc` is for interactive elements only: links and buttons.
  - `--band #0b1424`, FinBridge navy, carries the brand in the content layer (HIG `branding.md` suggests moving brand colour into the content layer).
  - `--signal` (gold) is for status and rating highlights only.
- **Shape.** Buttons are pills. Tiles have 28px corners and cards 20px. Inputs have 12px corners with a 3.6:1 border.
- **Structure.** Pillar numbers are gone because the pillars are not a sequence, a template marker the skill flags. Numbers remain only on real sequences: the process steps.
- **Materials.** Glass appears only on the floating functional layer: the nav bar, the flyout and the mobile menu (HIG `materials.md`: "Don't use Liquid Glass in the content layer"). The consent banner uses a solid surface for legibility. Reduce transparency and increase contrast both fall back to solid colours.
- **Motion.** All motion is cancellable and scroll-linked where it tells a story (HIG `motion.md`):
  - The hero tile grows as you scroll.
  - The "Who we are" text darkens as it is read. Its base colour already passes AA.
  - "How we work" and the DPDP approach pin while their steps cross-fade.
  - Full-width flyouts reveal their links on a stagger.
  - Route changes crossfade (React `<ViewTransition>`), and service titles morph into the page heading.
  - Under reduced motion, every scroll-linked element is pinned to its final state, the pinned sequences fall back to plain lists, and view transitions are disabled.
- **Hero visual (2026-10-24, client request).** The bridge arc is replaced by "Rising grades": ascending columns in the logo blue, crowned by the logo orange, set beside the logo tagline "Trust. Expertise. Results." (`components/motifs/rising-grades.tsx`).

## Revision 3: "Aurora" (Oct 2026)

Brief from the client: vibrant and eye-catching but still professional, background animation, scroll effects, a 3D background that responds to touch, the theme taken from the logo, and the logo never recoloured.

- **Palette from the logo.** FinBridge blue `#24528d` is the only action colour (buttons, links, focus). FinBridge orange `#e74725` is the highlight for large type and graphics only (3.8:1). `--highlight-ink` `#c43a1b` is the orange for small text (5.2:1).
- **Light only.** Dark mode was removed so the logo always appears in its original colours. The dark logo variants were deleted.
- **Type.** Geist and Geist Mono, self-hosted through next/font.
- **Background, in three layers.**
  - `Aurora`: CSS-only drifting gradient blobs, with parallax on scroll.
  - `Terrain`: a canvas 2D perspective point field. Pointer or finger position tilts the camera, and a tap, click or drag sends ripples. It pauses off screen and draws one still frame under reduced motion.
  - A fixed film grain over everything.
- **Surfaces.**
  - Double-bezel cards (`bezel` / `bezel-core`).
  - A floating glass pill nav.
  - Pill buttons with a button-in-button arrow.
  - A pointer `Spotlight` on cards.
- **Scroll.**
  - The hero chart builds partway on load and scroll finishes it.
  - The brand line marquee, "Trust. Expertise. Results.", moves with scroll.
  - Read-along statement, pinned "How we work", and a horizontal pan through sectors on large screens.
- **Contrast with decoration.** Aurora strength is 0.2 on phones and 0.42 from 768px. On desktop the terrain is masked under the copy column; on phones it runs at about 40–45% opacity.
- **Fix found on the way.** Writing both `backdrop-filter` and `-webkit-backdrop-filter` made the CSS minifier keep only the prefix, so glass never blurred in current Chrome. The utility now writes only the unprefixed property.

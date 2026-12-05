import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Compass,
  Handshake,
  LineChart,
  Layers,
  Lightbulb,
  LockKeyhole,
  Scale,
  Search,
} from "lucide-react";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { Aurora } from "@/components/motion/aurora";
import { ExpertiseExplorer } from "@/components/motion/expertise-explorer";
import { Marquee } from "@/components/motion/marquee";
import { Terrain } from "@/components/motion/terrain";
import { StrokeReveal } from "@/components/motion/stroke-reveal";
import { WorkSteps } from "@/components/motion/work-steps";
import { WordReveal } from "@/components/motion/word-reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { SectorAccordion, type SectorPanel } from "@/components/sections/sector-accordion";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { HeroText } from "@/components/ui/hero-text";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about, leadership, team } from "@/config/about";
import { expertise, process } from "@/config/services";
import { site } from "@/config/site";

const wrap = "mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]";

const principleIcon = [Scale, Award, Layers, Handshake];
const bandValues = [
  { title: "Integrity", Icon: Scale },
  { title: "Confidentiality", Icon: LockKeyhole },
  { title: "Excellence", Icon: Award },
  { title: "Innovation", Icon: Lightbulb },
  { title: "Accountability", Icon: BadgeCheck },
];

// Partners as expanding photo panels, in the configured order.
const partnerPanels: SectorPanel[] = team.map((t) => ({
  title: t.name,
  meta: t.focus ?? t.credentials,
  description: t.teaser ?? t.bio[0]!.split(/(?<=[a-z]{3,}\.) /)[0]!,
  image: t.photo,
}));

// "How we work": the four stages, each with a mark. Icons are rendered here (server→client elements).
const workIcons = [
  <Search key="u" aria-hidden strokeWidth={1.75} className="size-5" />,
  <LineChart key="e" aria-hidden strokeWidth={1.75} className="size-5" />,
  <Compass key="s" aria-hidden strokeWidth={1.75} className="size-5" />,
  <CheckCircle2 key="d" aria-hidden strokeWidth={1.75} className="size-5" />,
];
const workSteps = process.map((s, i) => ({ ...s, icon: workIcons[i] }));

// The seven flagship services in the home "Our expertise" explorer (client's list, Nov 2026).
// [REVIEW: client] One-line descriptions are ours, merged from the earlier offering lines.
const offerings = [
  {
    t: "Business Launch & Global Expansion",
    d: "The right entity and structure from day one, at home or abroad",
  },
  {
    t: "Growth Capital & Funding",
    d: "Working capital, project finance, private credit and equity, from angel to pre-IPO",
  },
  { t: "Credit Rating Strategy", d: "Present your true credit strength to agencies and lenders" },
  {
    t: "IPO & Listed Company Advisory",
    d: "SME and Main Board readiness, listing support, LODR and investor disclosures",
  },
  {
    t: "Finance Transformation",
    d: "Fractional CFO, finance automation and ERP, implemented and connected",
  },
  { t: "ESG & AI Governance", d: "BRSR reporting and responsible AI aligned to ISO 42001" },
  {
    t: "Data Privacy & Cyber Trust",
    d: "DPDP, GDPR, ISO 27001 and CERT-In compliance, end to end",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: statement with a cursor-lit outline line. */}
      <section aria-labelledby="hero-h" className="relative isolate -mt-[var(--header-h)]">
        <Aurora variant="hero" parallax />
        {/* Faded under the copy column so body text stays readable; full strength on the right. */}
        <Terrain
          horizon={0.46}
          className="max-lg:opacity-45 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.18)_0%,rgb(0_0_0/0.18)_32%,#000_58%)]"
        />
        <div
          className={`${wrap} flex min-h-[100dvh] flex-col justify-center gap-10 pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pb-20`}
        >
          <div>
            <p className="inline-flex rounded-full border border-glass-line bg-raised/70 px-4 py-1.5 text-[0.875rem] font-medium tracking-[0.08em] text-ink uppercase">
              Shaping what&rsquo;s next for business
            </p>
            <HeroText as="h1" className="mt-6 max-w-[18ch] text-hero font-semibold lg:max-w-none">
              <span id="hero-h">
                Built to bridge the gap between{" "}
                <StrokeReveal className="text-highlight">performance and perception.</StrokeReveal>
              </span>
            </HeroText>
          </div>

          <div>
            <p className="text-lead text-muted">
              FinBridge brings finance, law and technology together to power businesses from
              foundation to expansion, from capital to IPO, and from compliance to transformation,
              with one team accountable for every step.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" arrow>
                Book a Consultation
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* The firm's values as a moving band in the logo's blue, orange marks and dividers. */}
      <div className="bg-brand-blue py-3.5 text-white md:py-4">
        <Marquee label={bandValues.map((v) => v.title).join(", ")}>
          {bandValues.map(({ title, Icon }) => (
            <span
              key={title}
              className="flex items-center gap-3 pl-8 text-[clamp(0.9375rem,0.85rem+0.4vw,1.125rem)] leading-none font-semibold tracking-[0.18em] uppercase md:pl-12"
            >
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-orange"
              >
                <Icon strokeWidth={2} className="size-4" />
              </span>
              {title}
              <span aria-hidden className="ml-5 size-1.5 rotate-45 bg-brand-orange md:ml-9" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Who we are: the purpose as a read-along statement, the four founding values beside it. */}
      <section
        aria-labelledby="who-h"
        className={`${wrap} grid gap-14 py-28 md:py-40 lg:grid-cols-12 lg:items-end`}
      >
        <div className="lg:col-span-7">
          <h2 id="who-h" className="label text-accent">
            Who we are
          </h2>
          <WordReveal text={about.purpose} className="mt-6 text-h2 leading-[1.15] font-semibold" />
          <p className="mt-8 text-muted">
            We help ambitious businesses move forward with clarity, confidence and control. Whether
            you&rsquo;re raising capital, entering new markets or preparing for scale, our experts
            see the full picture and guide you through every step.
          </p>
          <TextLink href="/about" className="mt-8">
            Our story
          </TextLink>
        </div>
        <Reveal as="ul" className="grid grid-cols-2 gap-3 lg:col-span-5" step={0.08}>
          {about.principles.map((v, i) => {
            const Icon = principleIcon[i % principleIcon.length]!;
            return (
              <RevealItem as="li" key={v.title} className="bezel">
                <div className="flex h-full min-h-[11rem] flex-col justify-between gap-6 bezel-core p-5">
                  <Icon aria-hidden strokeWidth={1.5} className="size-6 text-accent" />
                  <span>
                    <span className="block text-[1.125rem] leading-snug font-semibold tracking-[-0.014em]">
                      {v.title}
                    </span>
                    <span className="mt-1 block text-[0.875rem] leading-snug text-muted">
                      {v.body}
                    </span>
                  </span>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Our expertise: the firm's flagship offerings across finance, law and technology. */}
      <section aria-labelledby="services-h" className={`${wrap} pb-20 md:pb-24`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="services-h" className="text-h2">
              {expertise.headline}
            </h2>
            <p className="mt-3 text-muted">{expertise.tagline}</p>
            <p className="mt-2 label text-highlight-ink">{expertise.stages}</p>
          </div>
          <TextLink href="/services">View more</TextLink>
        </div>
        <ExpertiseExplorer items={offerings} />
      </section>

      {/* How we work: numbered step cards with a scroll-linked rail. */}
      <section aria-label="The FinBridge Way" className="bg-surface py-24 md:py-32">
        <WorkSteps
          eyebrow="The FinBridge Way"
          title="One clear process for every mandate, every time."
          steps={workSteps}
        />
      </section>

      {/* Data protection: the one dark block on the page, pointing to DPDP Edge. */}
      <section aria-labelledby="dpdp-h" className="px-3 pt-3 md:px-4 md:pt-4">
        <div className="relative tile isolate bg-band text-on-band">
          <Aurora variant="band" />
          <div className={`${wrap} grid gap-12 py-20 md:py-32 lg:grid-cols-2 lg:items-end`}>
            <div>
              <p className="label text-band-accent">Data Privacy · DPDP Act, 2023</p>
              <h2 id="dpdp-h" className="mt-3 text-h1">
                India&rsquo;s data protection clock is ticking.
              </h2>
              <p className="mt-4 text-h3 text-on-band">Is your business ready for 13 May 2027?</p>
              <p className="mt-5 text-lead text-on-band-muted">
                Through DPDP Edge, our dedicated privacy practice and an initiative of FinBridge
                &amp; MATAYO, we help businesses map personal data, fix consent and notices,
                strengthen security safeguards and stay audit-ready. That covers DPDP in India and
                GDPR worldwide.
              </p>
              <ButtonLink href={site.dpdpEdge} variant="on-band" arrow className="mt-9" newTab>
                Visit DPDP Edge
              </ButtonLink>
            </div>
            <div className="rounded-[22px] bg-white/5 p-6 ring-1 ring-white/10 md:p-8">
              <DpdpTimeline compact tone="band" />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership: expanding portrait panels, one partner open at a time. */}
      <div className={`${wrap} py-28 md:py-40`}>
        <SectorAccordion
          label="Leadership"
          heading={leadership.tagline}
          panels={partnerPanels}
          portraits
        />
        <TextLink href="/about/team" className="mt-8">
          Meet our leadership
        </TextLink>
      </div>

      <CtaBand title="Let’s turn “what if” into “what’s next”." />
    </>
  );
}

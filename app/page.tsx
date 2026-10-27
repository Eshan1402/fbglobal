import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Banknote,
  Calculator,
  ChartLine,
  ChartPie,
  Cpu,
  Factory,
  Landmark,
  Lock,
  MonitorSmartphone,
  Scale,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { RisingGrades } from "@/components/motifs/rising-grades";
import { Aurora } from "@/components/motion/aurora";
import { Marquee } from "@/components/motion/marquee";
import { Spotlight } from "@/components/motion/spotlight";
import { Terrain } from "@/components/motion/terrain";
import { StrokeReveal } from "@/components/motion/stroke-reveal";
import { StickySteps } from "@/components/motion/sticky-steps";
import { WordReveal } from "@/components/motion/word-reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { SectorAccordion, type SectorPanel } from "@/components/sections/sector-accordion";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { HeroText, SharedTitle } from "@/components/ui/hero-text";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about } from "@/config/about";
import { dpdpServices } from "@/config/dpdp";
import { industryGroups } from "@/config/industries";
import { pillars, process, servicesByPillar, type PillarId } from "@/config/services";
import { site } from "@/config/site";
// [PLACEHOLDER: sector photographs] procedural stand-ins; replace with real photos at the same paths.
import energyImg from "@/public/sectors/energy.jpg";
import financeImg from "@/public/sectors/finance.jpg";
import manufacturingImg from "@/public/sectors/manufacturing.jpg";
import technologyImg from "@/public/sectors/technology.jpg";

const wrap = "mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]";

const pillarIcon: Record<PillarId, typeof TrendingUp> = {
  "credit-capital": TrendingUp,
  "assurance-risk": ShieldCheck,
  "tax-corporate": Landmark,
  "operations-technology": Cpu,
};
const disciplineIcon = [Calculator, Scale, ChartPie, ChartLine];
// Sector list as a sentence: "manufacturing, engineering and aviation" (acronyms keep their case).
const asSentence = (items: readonly string[]) => {
  const words = items.map((w) => (w === w.toUpperCase() ? w : w.toLowerCase()));
  return `${words.slice(0, -1).join(", ")}${words.length > 1 ? " and " : ""}${words.at(-1)}`;
};
const sectorArt = [
  { icon: <Factory aria-hidden strokeWidth={1.5} className="acc-icon" />, image: manufacturingImg },
  { icon: <Zap aria-hidden strokeWidth={1.5} className="acc-icon" />, image: energyImg },
  { icon: <Banknote aria-hidden strokeWidth={1.5} className="acc-icon" />, image: financeImg },
  {
    icon: <MonitorSmartphone aria-hidden strokeWidth={1.5} className="acc-icon" />,
    image: technologyImg,
  },
];
// Soft hyphens (shown only when a line breaks there) so long words split cleanly in narrow closed panels.
const shy = (t: string) =>
  t
    .replace("Manufacturing", "Manu\u00adfac\u00adtur\u00ading")
    .replace("Infrastructure", "Infra\u00adstruc\u00adture")
    .replace("Financial", "Finan\u00adcial")
    .replace("Technology", "Tech\u00adnol\u00adogy");
const sectorPanels: SectorPanel[] = industryGroups.map((g, i) => ({
  title: shy(g.title),
  description: `Clients in ${asSentence(g.items)}.`,
  ...sectorArt[i % sectorArt.length]!,
}));

// Hero services menu: every advisory service by practice, plus DPDP. Split into two columns of
// near-equal height (7 rows + 2 headings vs 6 rows + 3 headings) so both end on the same line.
const heroGroup = (p: (typeof pillars)[number]) => ({
  title: p.title,
  href: `/services#pillar-${p.id}`,
  icon: pillarIcon[p.id],
  links: servicesByPillar(p.id).map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
});
const [credit, assurance, tax, ops] = pillars.map(heroGroup);
const heroColumns = [
  [credit!, assurance!],
  [
    tax!,
    ops!,
    {
      title: "DPDP Compliance",
      href: "/dpdp",
      icon: Lock,
      links: dpdpServices.slice(0, 2).map((s) => ({ href: `/dpdp/${s.slug}`, label: s.navTitle })),
    },
  ],
];

export default function HomePage() {
  const core = pillars.find((p) => p.core)!;
  const others = pillars.filter((p) => !p.core);

  return (
    <>
      {/* Hero: statement with a cursor-lit outline line, and the firm's services laid out as a live menu. */}
      <section aria-labelledby="hero-h" className="relative isolate -mt-[var(--header-h)]">
        <Aurora variant="hero" parallax />
        {/* Faded under the copy column so body text stays readable; full strength behind the services panel. */}
        <Terrain
          horizon={0.46}
          className="max-lg:opacity-45 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.18)_0%,rgb(0_0_0/0.18)_32%,#000_58%)]"
        />
        <div
          className={`${wrap} flex min-h-[100dvh] flex-col justify-center gap-10 pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pb-20`}
        >
          <div>
            <p className="inline-flex rounded-full border border-glass-line bg-raised/70 px-4 py-1.5 text-[0.875rem] font-medium text-ink">
              Credit rating &amp; capital markets advisory
            </p>
            <HeroText as="h1" className="mt-6 max-w-[18ch] text-hero font-semibold lg:max-w-none">
              <span id="hero-h">
                Prepared for the rating.
                <br />
                <StrokeReveal className="text-highlight">Ready for the capital.</StrokeReveal>
              </span>
            </HeroText>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-4">
              <p className="max-w-[36ch] text-lead text-muted">
                Advisory for medium and large enterprises across India: credit ratings, fund
                raising, IPOs, assurance and risk.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 xl:flex-nowrap">
                <ButtonLink href="/contact" arrow>
                  Book a Consultation
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary">
                  Explore services
                </ButtonLink>
              </div>
            </div>
            <nav
              aria-label="Our services"
              className="bezel motion-safe:animate-[rise_900ms_120ms_var(--ease-out)_both] lg:col-span-7"
            >
              <div className="grid gap-x-6 gap-y-6 bezel-core p-5 sm:grid-cols-2 md:p-7">
                {heroColumns.map((col, ci) => (
                  <div key={ci} className="grid content-start gap-6">
                    {col.map((g, gi) => (
                      <div key={g.title}>
                        <p className="flex h-5 items-center gap-2 text-[0.875rem] font-semibold text-ink">
                          <g.icon aria-hidden strokeWidth={1.75} className="size-4 text-accent" />
                          <Link href={g.href} className="hover:text-accent hover:underline">
                            {g.title}
                          </Link>
                        </p>
                        <ul className="mt-3 grid gap-2">
                          {g.links.map((l, li) => (
                            <li
                              key={l.href}
                              className="motion-safe:animate-[rise_600ms_var(--ease-out)_both] motion-safe:[animation-delay:calc(var(--i)*35ms+250ms)]"
                              style={{ "--i": ci * 3 + gi * 2 + li } as CSSProperties}
                            >
                              <Link
                                href={l.href}
                                className="group flex h-10 w-full items-center justify-between gap-3 rounded-full border border-line bg-surface pr-1.5 pl-4 text-[0.875rem] text-ink transition-[background-color,border-color,color] duration-300 ease-[var(--ease-spring)] hover:border-accent hover:bg-accent hover:text-white"
                              >
                                <span className="truncate">{l.label}</span>
                                <span
                                  aria-hidden
                                  className="grid size-7 shrink-0 place-items-center rounded-full bg-raised text-accent transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:bg-white/15 group-hover:text-white"
                                >
                                  <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </section>

      {/* Brand line as a moving band: the company's own three words. */}
      <div className="border-y border-line bg-raised/60 py-6 md:py-8">
        <Marquee label="Trust. Expertise. Results.">
          {["Trust.", "Expertise.", "Results."].map((w, i) => (
            <span
              key={w}
              className={`px-6 text-[clamp(2.5rem,1.8rem+3vw,4.75rem)] leading-none font-semibold tracking-[-0.035em] md:px-10 ${i === 2 ? "text-brand-orange" : "text-ink"}`}
            >
              {w}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Who we are: read-along statement, the firm's four disciplines beside it. */}
      <section
        aria-labelledby="who-h"
        className={`${wrap} grid gap-14 py-28 md:py-40 lg:grid-cols-12 lg:items-end`}
      >
        <div className="lg:col-span-7">
          <h2 id="who-h" className="label text-accent">
            Who we are
          </h2>
          <WordReveal text={about.body[0]} className="mt-6 text-h2 leading-[1.15] font-semibold" />
          <TextLink href="/about" className="mt-10">
            About the firm
          </TextLink>
        </div>
        <Reveal as="ul" className="grid grid-cols-2 gap-3 lg:col-span-5" step={0.08}>
          {about.disciplines.map((d, i) => {
            const Icon = disciplineIcon[i % disciplineIcon.length]!;
            return (
              <RevealItem as="li" key={d} className="bezel">
                <Spotlight className="flex aspect-[5/4] flex-col justify-between bezel-core p-5">
                  <Icon aria-hidden strokeWidth={1.5} className="size-6 text-accent" />
                  <span className="text-[1.125rem] leading-snug font-semibold tracking-[-0.014em]">
                    {d}
                  </span>
                </Spotlight>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Services: gapless bento (2x3 core + three tiles = 9 cells). Titles morph into the service page heading. */}
      <section aria-labelledby="services-h" className={`${wrap} pb-28 md:pb-40`}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="max-w-[16ch] text-h1">
            Four practices. One team on your mandate.
          </h2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <Reveal className="grid grid-flow-dense gap-4 lg:grid-cols-3 lg:grid-rows-3" step={0.09}>
          <RevealItem className="relative tile isolate bg-band p-8 text-on-band md:p-12 lg:col-span-2 lg:row-span-3">
            <Aurora variant="band" />
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white/10">
                <TrendingUp aria-hidden strokeWidth={1.5} className="size-5" />
              </span>
              <p className="label text-band-accent">Core practice</p>
            </div>
            <h3 className="mt-8 text-h2">{core.title}</h3>
            <div className="mt-4 grid items-end gap-8 md:grid-cols-[1fr_15rem] xl:grid-cols-[1fr_19rem]">
              <p className="max-w-[44ch] text-lead text-on-band-muted">{core.summary}</p>
              <figure className="max-md:max-w-[22rem]">
                <RisingGrades tone="band" />
                <figcaption className="mt-1 text-[0.8125rem] text-on-band-muted">
                  Illustrative rating path. Ratings are assigned by SEBI-registered agencies.
                </figcaption>
              </figure>
            </div>
            <ul className="mt-10 grid border-t border-white/12">
              {servicesByPillar(core.id).map((s) => (
                <li key={s.slug} className="border-b border-white/12">
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-6 py-4 transition-colors hover:text-band-accent"
                  >
                    <span className="text-[1.1875rem] font-semibold tracking-[-0.014em]">
                      <SharedTitle name={`svc-${s.slug}`}>{s.title}</SharedTitle>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/8 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:bg-white/15">
                      <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>
          {others.map((p) => {
            const Icon = pillarIcon[p.id];
            return (
              <RevealItem key={p.id} className="bezel">
                <Spotlight className="h-full bezel-core p-7">
                  <span className="grid size-11 place-items-center rounded-full bg-accent-wash text-accent">
                    <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                  </span>
                  <h3 className="mt-6 text-h3">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.summary}</p>
                  <ul className="mt-5 grid gap-1">
                    {servicesByPillar(p.id).map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group inline-flex items-center gap-1 text-accent hover:underline"
                        >
                          <SharedTitle name={`svc-${s.slug}`}>{s.title}</SharedTitle>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.75}
                            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-px"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* How we work: pinned sequence */}
      <div className="bg-surface">
        <StickySteps
          title="How we work"
          intro="The same four stages on every mandate, whether it is a rating, a raise or an audit."
          steps={process}
        />
      </div>

      {/* DPDP: the one dark block on the page, lit by the aurora. */}
      <section aria-labelledby="dpdp-h" className="px-3 pt-3 md:px-4 md:pt-4">
        <div className="relative tile isolate bg-band text-on-band">
          <Aurora variant="band" />
          <div className={`${wrap} grid gap-12 py-20 md:py-32 lg:grid-cols-2 lg:items-end`}>
            <div>
              <p className="label text-band-accent">New: DPDP Act, 2023</p>
              <h2 id="dpdp-h" className="mt-3 text-h1">
                India&rsquo;s data protection deadlines are set.
              </h2>
              <p className="mt-5 max-w-[42ch] text-lead text-on-band-muted">
                We help organisations map their personal data, fix consent and notices, secure what
                they hold, and stay audit-ready.
              </p>
              <ButtonLink href="/dpdp" variant="on-band" arrow className="mt-9">
                DPDP compliance services
              </ButtonLink>
            </div>
            <div className="rounded-[22px] bg-white/5 p-6 ring-1 ring-white/10 md:p-8">
              <DpdpTimeline compact tone="band" />
            </div>
          </div>
        </div>
      </section>

      {/* Industries: expanding photo panels, one sector open at a time. */}
      <div className={`${wrap} py-28 md:py-40`}>
        <SectorAccordion label="Industries" heading="Sectors we work in" panels={sectorPanels} />
        <TextLink href="/industries" className="mt-8">
          All industries
        </TextLink>
      </div>

      <div>
        <CtaBand
          title={`Based in ${site.contact.address.city}. Working with enterprises across India.`}
        />
      </div>
    </>
  );
}

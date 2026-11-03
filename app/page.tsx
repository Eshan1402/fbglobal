import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Award,
  Banknote,
  Briefcase,
  Cpu,
  Factory,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  MonitorSmartphone,
  Scale,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { ExternalMark } from "@/components/layout/external";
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
import { HeroText } from "@/components/ui/hero-text";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about } from "@/config/about";
import { industries, industryGroups } from "@/config/industries";
import {
  expertise,
  itemLink,
  pillars,
  process,
  serviceCount,
  type PillarId,
} from "@/config/services";
import { site } from "@/config/site";
// [PLACEHOLDER: sector photographs] procedural stand-ins; replace with real photos at the same paths.
import consumerImg from "@/public/sectors/consumer.jpg";
import energyImg from "@/public/sectors/energy.jpg";
import financeImg from "@/public/sectors/finance.jpg";
import healthcareImg from "@/public/sectors/healthcare.jpg";
import manufacturingImg from "@/public/sectors/manufacturing.jpg";
import publicImg from "@/public/sectors/public.jpg";
import technologyImg from "@/public/sectors/technology.jpg";

const wrap = "mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]";

const pillarIcon: Record<PillarId, typeof TrendingUp> = {
  "credit-capital": TrendingUp,
  "assurance-risk": ShieldCheck,
  "tax-regulatory": Landmark,
  "business-solutions": Briefcase,
  "technology-trust": Cpu,
};
const principleIcon = [Scale, Award, Layers, Handshake];

// One stand-in image and icon per industry group, in config order.
const icon = (I: typeof Factory) => <I aria-hidden strokeWidth={1.5} className="acc-icon" />;
const sectorArt = [
  { icon: icon(Factory), image: manufacturingImg },
  { icon: icon(Zap), image: energyImg },
  { icon: icon(Banknote), image: financeImg },
  { icon: icon(ShoppingBag), image: consumerImg },
  { icon: icon(HeartPulse), image: healthcareImg },
  { icon: icon(MonitorSmartphone), image: technologyImg },
  { icon: icon(Users), image: publicImg },
];
const sectorPanels: SectorPanel[] = industryGroups.map((g, i) => ({
  title: g.title,
  description: `${g.items.map((it) => it.name).join(", ")}.`,
  ...sectorArt[i % sectorArt.length]!,
}));

// Hero services menu. Left: the core practice, one row per service (40px + 8px gap).
// Right: the other practices plus DPDP Edge and "all services", as two-line rows (56px + 8px gap).
// 8 x 48 = 6 x 64, so both columns end on the same line.
const core = pillars.find((p) => p.core)!;
const others = pillars.filter((p) => !p.core);
const heroCore = core.items.slice(0, 8).map((it) => itemLink(it, core.id));
const heroMore = [
  ...others.map((p) => ({
    title: p.title,
    note: `${p.items.length} services`,
    href: `/services#pillar-${p.id}`,
    external: false,
  })),
  {
    title: "Data Protection",
    note: "On DPDP Edge, our data privacy practice",
    href: site.dpdpEdge,
    external: true,
  },
  {
    title: `All ${serviceCount} services`,
    note: "Every practice, in one list",
    href: "/services",
    external: false,
  },
];

const row =
  "group flex w-full items-center justify-between gap-3 rounded-full border border-line bg-surface pr-1.5 pl-4 text-[0.875rem] text-ink transition-[background-color,border-color,color] duration-300 ease-[var(--ease-spring)] hover:border-accent hover:bg-accent hover:text-white";
const rowArrow =
  "grid size-7 shrink-0 place-items-center rounded-full bg-raised text-accent transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:bg-white/15 group-hover:text-white";
const rise =
  "motion-safe:animate-[rise_600ms_var(--ease-out)_both] motion-safe:[animation-delay:calc(var(--i)*35ms+250ms)]";
const external = (on: boolean) => (on ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function HomePage() {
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
              Finance, law and technology advisory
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
                One partner across finance, law and technology for start-ups, MSMEs and large
                enterprises across India.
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
                <div>
                  <p className="flex h-5 items-center gap-2 text-[0.875rem] font-semibold text-ink">
                    <TrendingUp aria-hidden strokeWidth={1.75} className="size-4 text-accent" />
                    <Link
                      href={`/services#pillar-${core.id}`}
                      className="hover:text-accent hover:underline"
                    >
                      {core.title}
                    </Link>
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {heroCore.map((l, i) => (
                      <li key={l.title} className={rise} style={{ "--i": i } as CSSProperties}>
                        <Link href={l.href} className={`${row} h-10`}>
                          <span className="truncate">{l.title}</span>
                          <span aria-hidden className={rowArrow}>
                            <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex h-5 items-center gap-2 text-[0.875rem] font-semibold text-ink">
                    <Layers aria-hidden strokeWidth={1.75} className="size-4 text-accent" />
                    Across the business
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {heroMore.map((l, i) => (
                      <li key={l.title} className={rise} style={{ "--i": i + 2 } as CSSProperties}>
                        <Link
                          href={l.href}
                          {...external(l.external)}
                          className={`${row} h-14 rounded-[18px]`}
                        >
                          <span className="min-w-0">
                            <span className="block truncate font-medium">
                              {l.title}
                              {l.external && <ExternalMark />}
                            </span>
                            <span className="block truncate text-[0.8125rem] text-muted group-hover:text-white/80">
                              {l.note}
                            </span>
                          </span>
                          <span aria-hidden className={rowArrow}>
                            <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </section>

      {/* Brand line as a moving band: the practice in five words. */}
      <div className="border-y border-line bg-raised/60 py-6 md:py-8">
        <Marquee label={expertise.tagline}>
          {expertise.tagline.split(" ").map((w, i, all) => (
            <span
              key={w}
              className={`px-6 text-[clamp(2.5rem,1.8rem+3vw,4.75rem)] leading-none font-semibold tracking-[-0.035em] md:px-10 ${i === all.length - 1 ? "text-brand-orange" : "text-ink"}`}
            >
              {w}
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
          <p className="mt-8 max-w-[52ch] text-muted">{about.whoWeAre[1]}</p>
          <TextLink href="/about" className="mt-8">
            Our story
          </TextLink>
        </div>
        <Reveal as="ul" className="grid grid-cols-2 gap-3 lg:col-span-5" step={0.08}>
          {about.principles.map((v, i) => {
            const Icon = principleIcon[i % principleIcon.length]!;
            return (
              <RevealItem as="li" key={v.title} className="bezel">
                <Spotlight className="flex h-full min-h-[11rem] flex-col justify-between gap-6 bezel-core p-5">
                  <Icon aria-hidden strokeWidth={1.5} className="size-6 text-accent" />
                  <span>
                    <span className="block text-[1.125rem] leading-snug font-semibold tracking-[-0.014em]">
                      {v.title}
                    </span>
                    <span className="mt-1 block text-[0.875rem] leading-snug text-muted">
                      {v.body}
                    </span>
                  </span>
                </Spotlight>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Expertise: gapless bento (2x4 core + four stacked tiles = 12 cells). */}
      <section aria-labelledby="services-h" className={`${wrap} pb-28 md:pb-40`}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="services-h" className="max-w-[18ch] text-h1">
              {expertise.headline}
            </h2>
            <p className="mt-4 max-w-[60ch] text-lead text-muted">{expertise.tagline}</p>
          </div>
          <TextLink href="/services">All {serviceCount} services</TextLink>
        </div>
        <Reveal className="grid grid-flow-dense gap-4 lg:grid-cols-3 lg:grid-rows-4" step={0.09}>
          <RevealItem className="relative tile isolate bg-band p-8 text-on-band md:p-12 lg:col-span-2 lg:row-span-4">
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
            <ul className="mt-10 grid border-t border-white/12 sm:grid-cols-2 sm:gap-x-8">
              {core.items.map((it) => {
                const l = itemLink(it, core.id);
                return (
                  <li key={l.title} className="border-b border-white/12">
                    <Link
                      href={l.href}
                      className="group flex items-center justify-between gap-4 py-3 transition-colors hover:text-band-accent"
                    >
                      <span className="font-medium tracking-[-0.01em]">{l.title}</span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.75}
                        className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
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
                  <Link
                    href={`/services#pillar-${p.id}`}
                    className="group mt-5 inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    {p.items.length} services
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.75}
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-px"
                    />
                  </Link>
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

      {/* Data protection: the one dark block on the page, pointing to DPDP Edge. */}
      <section aria-labelledby="dpdp-h" className="px-3 pt-3 md:px-4 md:pt-4">
        <div className="relative tile isolate bg-band text-on-band">
          <Aurora variant="band" />
          <div className={`${wrap} grid gap-12 py-20 md:py-32 lg:grid-cols-2 lg:items-end`}>
            <div>
              <p className="label text-band-accent">DPDP Act, 2023</p>
              <h2 id="dpdp-h" className="mt-3 text-h1">
                India&rsquo;s data protection deadlines are set.
              </h2>
              <p className="mt-5 max-w-[42ch] text-lead text-on-band-muted">
                Our data privacy and DPDP Act compliance work lives on DPDP Edge: mapping personal
                data, consent and notices, security safeguards and audit readiness.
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

      {/* Industries: expanding photo panels, one sector group open at a time. */}
      <div className={`${wrap} py-28 md:py-40`}>
        <SectorAccordion label="Industries" heading={industries.headline} panels={sectorPanels} />
        <TextLink href="/industries" className="mt-8">
          All industries
        </TextLink>
      </div>

      <CtaBand title="Let's talk about your next milestone." />
    </>
  );
}

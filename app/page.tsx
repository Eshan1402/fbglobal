import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  Calculator,
  ChartLine,
  ChartPie,
  Cpu,
  Factory,
  Landmark,
  MonitorSmartphone,
  Scale,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { RisingGrades } from "@/components/motifs/rising-grades";
import { Aurora } from "@/components/motion/aurora";
import { HorizontalPan } from "@/components/motion/horizontal-pan";
import { Marquee } from "@/components/motion/marquee";
import { Spotlight } from "@/components/motion/spotlight";
import { Terrain } from "@/components/motion/terrain";
import { StickySteps } from "@/components/motion/sticky-steps";
import { WordReveal } from "@/components/motion/word-reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { HeroText, SharedTitle } from "@/components/ui/hero-text";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about } from "@/config/about";
import { industryGroups } from "@/config/industries";
import { pillars, process, servicesByPillar, type PillarId } from "@/config/services";
import { site } from "@/config/site";

const wrap = "mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]";

const pillarIcon: Record<PillarId, typeof TrendingUp> = {
  "credit-capital": TrendingUp,
  "assurance-risk": ShieldCheck,
  "tax-corporate": Landmark,
  "operations-technology": Cpu,
};
const disciplineIcon = [Calculator, Scale, ChartPie, ChartLine];
const industryIcon = [Factory, Zap, Banknote, MonitorSmartphone];
// Industry cards alternate surfaces so the row has rhythm, not four identical boxes.
const industryTone = [
  "bg-raised",
  "bg-accent-wash",
  "bg-band text-on-band [&_p]:text-on-band-muted",
  "bg-raised",
];

export default function HomePage() {
  const core = pillars.find((p) => p.core)!;
  const others = pillars.filter((p) => !p.core);

  return (
    <>
      {/* Hero: full-width statement over a drifting aurora; the rating chart builds as you arrive and scroll. */}
      <section aria-labelledby="hero-h" className="relative isolate -mt-[var(--header-h)]">
        <Aurora variant="hero" parallax />
        {/* Faded under the copy column so body text stays readable; full strength around the chart. */}
        <Terrain
          horizon={0.46}
          className="max-lg:opacity-45 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.18)_0%,rgb(0_0_0/0.18)_32%,#000_58%)]"
        />
        <div
          className={`${wrap} flex min-h-[100dvh] flex-col justify-center gap-12 pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pb-20`}
        >
          <div>
            <p className="inline-flex rounded-full border border-glass-line bg-raised/70 px-4 py-1.5 text-[0.875rem] font-medium text-ink">
              Credit rating &amp; capital markets advisory
            </p>
            <HeroText as="h1" className="mt-6 max-w-[18ch] text-hero font-semibold lg:max-w-none">
              <span id="hero-h">
                Prepared for the rating.
                <br />
                <span className="text-highlight">Ready for the capital.</span>
              </span>
            </HeroText>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pb-6">
              <p className="max-w-[36ch] text-lead text-muted">
                Advisory for medium and large enterprises across India: credit ratings, fund
                raising, IPOs, assurance and risk.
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
            <figure className="bezel motion-safe:animate-[rise_900ms_120ms_var(--ease-out)_both] lg:col-span-6 lg:col-start-7">
              <div className="bezel-core px-5 pt-5 pb-4 md:px-8 md:pt-7">
                <figcaption className="flex items-baseline justify-between gap-4 text-[0.875rem]">
                  <span className="font-semibold text-ink">Illustrative rating path</span>
                  <span className="text-muted">Assigned by SEBI-registered agencies</span>
                </figcaption>
                <div className="mt-2 md:mx-auto md:max-w-[30rem]">
                  <RisingGrades />
                </div>
              </div>
            </figure>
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
            <p className="mt-4 max-w-[44ch] text-lead text-on-band-muted">{core.summary}</p>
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
      <div className="relative isolate overflow-hidden bg-surface">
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

      {/* Industries: vertical scroll pans the sector cards sideways while the heading holds. */}
      <HorizontalPan
        header={
          <div
            className={`${wrap} mb-10 flex w-full flex-wrap items-end justify-between gap-4 pt-28 md:pt-40 lg:motion-safe:pt-0`}
          >
            <h2 className="max-w-[18ch] text-h1">Sectors we work in</h2>
            <TextLink href="/industries">Industries</TextLink>
          </div>
        }
      >
        {industryGroups.map((g, i) => {
          const Icon = industryIcon[i % industryIcon.length]!;
          return (
            <li key={g.title} className="w-[min(84vw,26rem)] shrink-0 snap-start bezel">
              <div
                className={`flex min-h-[22rem] flex-col bezel-core p-8 ${industryTone[i % industryTone.length]}`}
              >
                <Icon aria-hidden strokeWidth={1.5} className="size-8" />
                <h3 className="mt-auto pt-12 text-h3">{g.title}</h3>
                <p className="mt-3 text-muted">{g.items.join(", ")}</p>
              </div>
            </li>
          );
        })}
      </HorizontalPan>

      <div className="pt-28 md:pt-40 lg:motion-safe:pt-0">
        <CtaBand
          title={`Based in ${site.contact.address.city}. Working with enterprises across India.`}
        />
      </div>
    </>
  );
}

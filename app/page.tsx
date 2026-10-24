import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { RisingGrades, RisingWord } from "@/components/motifs/rising-grades";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { Carousel } from "@/components/motion/carousel";
import { ScrollHero } from "@/components/motion/scroll-hero";
import { StickySteps } from "@/components/motion/sticky-steps";
import { WordReveal } from "@/components/motion/word-reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { HeroText, SharedTitle } from "@/components/ui/hero-text";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about } from "@/config/about";
import { industryGroups } from "@/config/industries";
import { pillars, process, servicesByPillar } from "@/config/services";
import { site } from "@/config/site";

const wrap = "mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]";

export default function HomePage() {
  const core = pillars.find((p) => p.core)!;
  const others = pillars.filter((p) => !p.core);

  return (
    <>
      {/* Hero: centered statement, then the signature arc in a navy tile that grows as you scroll. */}
      <ScrollHero
        copy={
          <div className="mx-auto max-w-[76rem] px-[var(--margin)] pt-16 pb-12 text-center md:pt-24 md:pb-16">
            <p className="label text-accent">Credit rating &amp; capital markets advisory</p>
            <HeroText className="mt-4 text-hero">
              Prepared for the rating.
              <br />
              Ready for the capital.
            </HeroText>
            <p className="mx-auto mt-6 max-w-[38ch] text-lead text-muted">
              Advisory for medium and large enterprises across India: credit ratings, fund raising,
              IPOs, assurance and risk.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <ButtonLink href="/contact">Book a Consultation</ButtonLink>
              <TextLink href="/services">Explore our services</TextLink>
            </div>
          </div>
        }
        visual={
          <div className="tile grid items-center gap-10 bg-surface px-[var(--margin)] py-12 md:grid-cols-2 md:py-16">
            <p className="text-[clamp(2.5rem,1.8rem+3vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:pl-6">
              <RisingWord i={0}>Trust.</RisingWord>
              <br />
              <RisingWord i={1}>Expertise.</RisingWord>
              <br />
              <RisingWord i={2} className="text-brand-orange">
                Results.
              </RisingWord>
            </p>
            <figure>
              <RisingGrades />
              <figcaption className="mt-3 text-center text-[0.8125rem] text-muted">
                Illustrative rating path. Ratings are assigned by SEBI-registered agencies.
              </figcaption>
            </figure>
          </div>
        }
      />

      {/* Who we are: read-along statement */}
      <section aria-labelledby="who-h" className={`${wrap} py-28 md:py-40`}>
        <h2 id="who-h" className="label text-muted">
          Who we are
        </h2>
        <WordReveal
          text={about.body[0]}
          className="mt-6 max-w-[30ch] text-h2 leading-[1.15] font-semibold"
        />
        <Reveal as="ul" className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4" step={0.08}>
          {about.disciplines.map((d) => (
            <RevealItem
              as="li"
              key={d}
              className="rounded-[20px] bg-surface px-5 py-6 text-[1.1875rem] font-semibold tracking-[-0.014em]"
            >
              {d}
            </RevealItem>
          ))}
        </Reveal>
        <TextLink href="/about" className="mt-8">
          About the firm
        </TextLink>
      </section>

      {/* Services: bento. Core practice dominant; titles morph into the service page heading. */}
      <section aria-labelledby="services-h" className={`${wrap} pb-28 md:pb-40`}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="text-h2">
            What we do
          </h2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <Reveal className="grid gap-4 lg:grid-cols-3 lg:grid-rows-3" step={0.09}>
          <RevealItem className="tile bg-band p-8 text-on-band md:p-12 lg:col-span-2 lg:row-span-3">
            <p className="label text-band-accent">Core practice</p>
            <h3 className="mt-3 text-h2">{core.title}</h3>
            <p className="mt-4 max-w-[44ch] text-lead text-on-band-muted">{core.summary}</p>
            <ul className="mt-10 grid border-t border-band-line">
              {servicesByPillar(core.id).map((s) => (
                <li key={s.slug} className="border-b border-band-line">
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-6 py-4 transition-colors hover:text-band-accent"
                  >
                    <span className="text-[1.1875rem] font-semibold tracking-[-0.014em]">
                      <SharedTitle name={`svc-${s.slug}`}>{s.title}</SharedTitle>
                    </span>
                    <ChevronRight
                      aria-hidden
                      className="size-5 shrink-0 text-on-band-muted transition-transform duration-300 ease-brand group-hover:translate-x-1 group-hover:text-band-accent"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>
          {others.map((p) => (
            <RevealItem
              key={p.id}
              className="tile bg-surface p-8 transition-transform duration-500 ease-brand hover:scale-[1.015]"
            >
              <h3 className="text-h3">{p.title}</h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <ul className="mt-5 grid gap-1">
                {servicesByPillar(p.id).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group inline-flex items-center gap-0.5 text-accent hover:underline"
                    >
                      <SharedTitle name={`svc-${s.slug}`}>{s.title}</SharedTitle>
                      <ChevronRight
                        aria-hidden
                        strokeWidth={2}
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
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

      {/* DPDP */}
      <section aria-labelledby="dpdp-h" className="px-3 pt-3 md:px-4 md:pt-4">
        <div className="tile bg-band text-on-band">
          <div className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-end`}>
            <div>
              <p className="label text-band-accent">New · DPDP Act, 2023</p>
              <h2 id="dpdp-h" className="mt-3 text-h2">
                India&rsquo;s data protection deadlines are set.
              </h2>
              <p className="mt-5 max-w-[42ch] text-lead text-on-band-muted">
                We help organisations map their personal data, fix consent and notices, secure what
                they hold, and stay audit-ready.
              </p>
              <TextLink href="/dpdp" tone="band" className="mt-8">
                DPDP compliance services
              </TextLink>
            </div>
            <DpdpTimeline compact tone="band" />
          </div>
        </div>
      </section>

      {/* Industries carousel */}
      <section aria-labelledby="ind-h" className="py-28 md:py-40">
        <div className={`${wrap} mb-10 flex flex-wrap items-end justify-between gap-4`}>
          <h2 id="ind-h" className="text-h2">
            Sectors we work in
          </h2>
          <TextLink href="/industries">Industries</TextLink>
        </div>
        <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))]">
          <Carousel label="Sectors">
            {industryGroups.map((g) => (
              <li
                key={g.title}
                className="tile flex w-[min(80vw,22rem)] shrink-0 snap-start flex-col bg-surface p-8"
              >
                <h3 className="text-h3">{g.title}</h3>
                <p className="mt-4 text-muted">{g.items.join(", ")}</p>
              </li>
            ))}
          </Carousel>
        </div>
      </section>

      <CtaBand
        title={`Based in ${site.contact.address.city}. Working with enterprises across India.`}
      />
    </>
  );
}

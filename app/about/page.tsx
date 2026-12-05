import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { TextLink } from "@/components/ui/button";
import { StepRail } from "@/components/motion/work-steps";
import { Counter } from "@/components/ui/counter";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about, leadership, stats, team } from "@/config/about";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description: about.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const vm = about.visionMission;
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={about.story.headline}
        lead={about.story.tagline}
        crumbs={[{ href: "/about", label: "Who We Are" }]}
      />

      {/* Vision and mission: first thing after the hero, three equal columns. */}
      <section id="vision" aria-labelledby="vision-h" className="bg-band text-on-band">
        <div className="container-grid gap-y-8 py-14 md:py-20">
          <div className="col-span-full">
            <h2 id="vision-h" className="text-h2">
              Vision &amp; Mission
            </h2>
            <p className="mt-3 text-lead text-on-band-muted">{vm.tagline}</p>
          </div>
          <Reveal className="col-span-full grid gap-px bg-band-line md:grid-cols-3" step={0.09}>
            {[
              { k: "Vision", v: vm.vision },
              { k: "Mission", v: vm.mission },
              { k: "Goal", v: vm.goal },
            ].map((x) => (
              <RevealItem key={x.k} className="bg-band p-6 md:p-8">
                <h3 className="label text-band-accent">{x.k}</h3>
                <p className="mt-3 leading-relaxed text-on-band">{x.v}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Purpose and who we are */}
      <section className="container-grid gap-y-10 py-14 md:py-20">
        <div className="col-span-full lg:col-span-4">
          <h2 className="text-h2">Our Purpose</h2>
        </div>
        <p className="col-span-full text-h3 leading-[1.3] font-semibold lg:col-span-8">
          {about.purpose}
        </p>
        <div className="col-span-full lg:col-span-4">
          <h2 className="text-h2">Who We Are</h2>
        </div>
        <div className="col-span-full grid gap-4 text-muted lg:col-span-7">
          {about.whoWeAre.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      {stats.length > 0 && (
        <section aria-label="The firm in figures" className="border-y border-line">
          <dl className="container-grid gap-y-10 py-16">
            {stats.map((s) => (
              <div key={s.label} className="col-span-2 md:col-span-2 lg:col-span-3">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="mt-2 text-figure tabular">
                  <Counter value={s.value} />
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Foundation: the founding belief and four guiding values */}
      <section aria-labelledby="foundation-h" className="bg-surface">
        <div className="container-grid gap-y-10 py-14 md:py-20">
          <div className="col-span-full lg:col-span-5">
            <h2 id="foundation-h" className="text-h2">
              Our Foundation
            </h2>
            <p className="mt-4 text-muted">{about.foundation}</p>
          </div>
          <Reveal
            as="ul"
            className="col-span-full grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7"
            step={0.08}
          >
            {about.principles.map((v) => (
              <RevealItem as="li" key={v.title} className="bezel">
                <div className="h-full bezel-core p-6">
                  <h3 className="text-[1.125rem] font-semibold">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What we do: the business lifecycle */}
      <section aria-labelledby="lifecycle-h" className="container-grid gap-y-10 py-14 md:py-20">
        <div className="col-span-full flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="lifecycle-h" className="text-h2">
              What We Do
            </h2>
            <p className="mt-4 text-lead text-muted">
              We support clients across the whole business lifecycle.
            </p>
          </div>
          <TextLink href="/services">Our expertise</TextLink>
        </div>
        <StepRail steps={about.lifecycle} className="col-span-full" />
      </section>

      {/* Commitment */}
      <section aria-labelledby="commitment-h" className="container-grid gap-y-6 pb-14 md:pb-20">
        <h2 id="commitment-h" className="col-span-full text-h2 lg:col-span-4">
          Our Commitment
        </h2>
        <div className="col-span-full lg:col-span-7">
          <p className="text-muted">{about.commitment}</p>
          <p className="mt-8 text-h3">
            {site.name}: <span className="text-highlight">{site.tagline}</span>
          </p>
        </div>
      </section>

      {/* Core values */}
      <section
        id="values"
        aria-labelledby="values-h"
        className="container-grid gap-y-10 py-14 md:py-20"
      >
        <div className="col-span-full">
          <h2 id="values-h" className="text-h2">
            Core Values
          </h2>
          <p className="mt-3 text-lead text-ink">{about.values.tagline}</p>
          <p className="mt-3 text-muted">{about.values.brief}</p>
        </div>
        <dl className="col-span-full grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.items.map((v) => (
            <div key={v.title} className="bezel">
              <div className="h-full bezel-core p-6">
                <dt className="text-[1.125rem] font-semibold">{v.title}</dt>
                <dd className="mt-2 text-muted">{v.body}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Leadership teaser */}
      {team.length > 0 && (
        <section aria-labelledby="leaders-h" className="bg-surface">
          <div className="container-grid gap-y-8 py-14 md:py-20">
            <div className="col-span-full">
              <h2 id="leaders-h" className="text-h2">
                Leadership
              </h2>
              <p className="mt-3 text-lead text-ink">{leadership.tagline}</p>
              <p className="mt-3 text-muted">{leadership.brief}</p>
            </div>
            <ul className="col-span-full grid gap-4 md:grid-cols-3">
              {team.map((m) => (
                <li key={m.name}>
                  <Link
                    href={`/about/team#${m.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="group block h-full overflow-hidden rounded-[22px] bg-raised ring-1 ring-glass-line transition-shadow hover:shadow-pop"
                  >
                    {m.photo && (
                      <Image
                        src={m.photo}
                        alt={`Portrait of ${m.name}`}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="aspect-[16/10] w-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                    <span className="block p-5">
                      <span className="block text-[1.125rem] font-semibold group-hover:text-accent">
                        {m.name}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] text-muted">
                        {m.credentials}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/about/team" className="col-span-full">
              Meet our leadership
            </TextLink>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about, stats } from "@/config/about";
import { site } from "@/config/site";
import { Counter } from "@/components/ui/counter";

export const metadata: Metadata = {
  title: "About the Firm",
  description: about.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About the firm"
        lead={about.intro}
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section className="container-grid gap-y-8 py-20 md:py-28">
        <div className="col-span-full grid gap-6 text-lead lg:col-span-7 lg:col-start-3">
          {about.body.map((p, i) => (
            <p key={i} className={i === 0 ? "text-ink" : "text-muted"}>
              {p}
            </p>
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

      <section id="goals" className="bg-band text-on-band">
        <div className="container-grid gap-y-12 py-20 md:py-28">
          <h2 className="col-span-full text-h2 lg:col-span-4">What we work towards</h2>
          <Reveal
            className="col-span-full grid gap-px bg-band-line md:grid-cols-3 lg:col-span-8"
            step={0.09}
          >
            {[
              { k: "Goal", v: about.goal },
              { k: "Vision", v: about.vision },
              { k: "Mission", v: about.mission },
            ].map((x) => (
              <RevealItem key={x.k} className="bg-band p-6 md:p-8">
                <h3 className="text-sm text-band-accent">{x.k}</h3>
                <p className="mt-4 font-display text-[1.375rem] leading-snug">{x.v}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-grid gap-y-10 py-20 md:py-28">
        <h2 className="col-span-full text-h2 lg:col-span-4">How we hold ourselves</h2>
        <ul className="col-span-full grid grid-cols-2 gap-x-6 border-t border-line lg:col-span-7 lg:col-start-6">
          {about.values.map((v) => (
            <li key={v} className="border-b border-line py-6 font-display text-h3">
              {v}
            </li>
          ))}
        </ul>
        <p className="col-span-full text-muted lg:col-span-7 lg:col-start-6">
          Our team includes {about.disciplines.slice(0, -1).join(", ").toLowerCase()} and{" "}
          {about.disciplines.at(-1)!.toLowerCase()} specialists, based in{" "}
          {site.contact.address.city}.
        </p>
      </section>

      <CtaBand />
    </>
  );
}

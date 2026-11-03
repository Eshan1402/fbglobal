import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { industries, industryGroups } from "@/config/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: industries.brief,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title={industries.headline}
        lead={industries.tagline}
        crumbs={[{ href: "/industries", label: "Industries" }]}
      >
        <p className="max-w-[68ch] text-muted">{industries.brief}</p>
      </PageHero>
      <div className="container-grid pb-12 md:pb-20">
        {industryGroups.map((g, i) => (
          <section
            key={g.title}
            aria-labelledby={`ind-${i}`}
            className="col-span-full grid gap-y-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-[var(--gutter)]"
          >
            <h2 id={`ind-${i}`} className="text-h3 lg:col-span-4">
              {g.title}
            </h2>
            <Reveal
              as="ul"
              className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:col-start-5"
              step={0.06}
            >
              {g.items.map((it) => (
                <RevealItem as="li" key={it.name} className="bezel">
                  <div className="h-full bezel-core p-5">
                    <h3 className="text-[1.1875rem] font-semibold tracking-[-0.014em]">
                      {it.name}
                    </h3>
                    <p className="mt-1 text-muted">{it.line}</p>
                  </div>
                </RevealItem>
              ))}
            </Reveal>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}

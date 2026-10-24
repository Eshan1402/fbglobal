import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { industryGroups } from "@/config/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Sectors we advise: manufacturing, engineering, financial services, infrastructure, technology, healthcare and more.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Sectors we work in"
        lead="Each sector is read differently by lenders and rating agencies. We bring that context to every mandate."
        crumbs={[{ href: "/industries", label: "Industries" }]}
      />
      <div className="container-grid py-12 md:py-20">
        {industryGroups.map((g, i) => (
          <section
            key={g.title}
            aria-labelledby={`ind-${i}`}
            className="col-span-full grid gap-y-6 border-b border-line py-12 lg:grid-cols-12 lg:gap-x-[var(--gutter)]"
          >
            <h2 id={`ind-${i}`} className="text-h3 lg:col-span-4">
              {g.title}
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {g.items.map((it) => (
                <li key={it} className="border-t border-line py-4 font-display text-[1.375rem]">
                  {it}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="col-span-full mt-8 font-mono text-xs text-accent">
          [REVIEW: client] Sector list taken from the current Risk Advisory page; confirm it applies
          firm-wide.
        </p>
      </div>
      <CtaBand />
    </>
  );
}

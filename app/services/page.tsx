import type { Metadata } from "next";
import Link from "next/link";
import { ProcessTimeline } from "@/components/motifs/process-timeline";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { pillars, process, servicesByPillar } from "@/config/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Credit rating advisory, fund raising, IPO advisory, assurance, risk, tax, corporate advisory, outsourcing and IT services for enterprises across India.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Eleven services, one standard of work."
        lead="Grouped into four practices. Credit and capital markets is where we started, and it shapes how we approach everything else."
        crumbs={[{ href: "/services", label: "Services" }]}
      />

      <div className="container-grid">
        {pillars.map((p) => (
          <section key={p.id} aria-labelledby={`pillar-${p.id}`} className="col-span-full grid gap-y-8 border-b border-line py-16 md:py-20 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
            <div className="lg:col-span-4">
              <p className={`tabular font-mono text-sm ${p.core ? "text-accent" : "text-muted"}`}>
                {p.number}
                {p.core && " · Core practice"}
              </p>
              <h2 id={`pillar-${p.id}`} className="mt-3 text-h2">
                {p.title}
              </h2>
              <p className="mt-4 max-w-[38ch] text-muted">{p.summary}</p>
            </div>
            <ul className={`grid gap-px bg-line lg:col-span-7 lg:col-start-6 ${servicesByPillar(p.id).length > 2 ? "md:grid-cols-2" : ""}`}>
              {servicesByPillar(p.id).map((s) => (
                <li key={s.slug} className="bg-bg">
                  <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-2 py-6 pr-6 transition-[background-color,transform] duration-300 ease-brand hover:-translate-y-1 hover:bg-surface md:p-6">
                    <span className="text-[1.0625rem] font-medium text-ink group-hover:text-accent">{s.title}</span>
                    <span className="text-muted">{s.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="container-grid gap-y-14 py-24 md:py-32">
        <h2 className="col-span-full text-h2">How we work</h2>
        <ProcessTimeline steps={process} />
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ExternalMark } from "@/components/layout/external";
import { StepRail } from "@/components/motion/work-steps";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SharedTitle } from "@/components/ui/hero-text";
import { expertise, itemLink, pillars, process, services } from "@/config/services";

export const metadata: Metadata = {
  title: "Our Expertise",
  description: expertise.intro,
  alternates: { canonical: "/services" },
};

const hasPage = (title: string) => services.some((s) => s.title === title);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title={expertise.headline}
        lead={expertise.tagline}
        crumbs={[{ href: "/services", label: "Our Expertise" }]}
      >
        <p className="text-muted">{expertise.intro}</p>
      </PageHero>

      <div className="container-grid">
        {pillars.map((p) => (
          <section
            key={p.id}
            aria-labelledby={`pillar-${p.id}`}
            className="col-span-full grid gap-y-8 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-x-[var(--gutter)]"
          >
            <div className="lg:col-span-4">
              {p.core && <p className="label text-accent">Core practice</p>}
              <h2 id={`pillar-${p.id}`} className="mt-2 text-h2">
                {p.title}
              </h2>
              <p className="mt-4 text-muted">{p.summary}</p>
              <ButtonLink
                href={`/contact?service=${p.id}`}
                variant="secondary"
                size="sm"
                className="mt-6"
              >
                Enquire about {p.title}
              </ButtonLink>
            </div>
            <ul className="grid content-start gap-2 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
              {p.items.map((it) => {
                const l = itemLink(it, p.id);
                const linked = l.external || hasPage(l.title);
                const box = `flex min-h-12 items-center justify-between gap-3 rounded-[16px] px-4 py-3 ${p.core ? "bg-band text-on-band" : "bg-surface text-ink"}`;
                return (
                  <li key={l.title}>
                    {linked ? (
                      <Link
                        href={l.href}
                        {...(l.external && { target: "_blank", rel: "noopener noreferrer" })}
                        className={`group ${box} font-medium ring-1 ring-transparent transition-[box-shadow] hover:ring-accent`}
                      >
                        <span>
                          {l.external ? (
                            <>
                              {l.title} on DPDP Edge
                              <ExternalMark />
                            </>
                          ) : (
                            <SharedTitle
                              name={`svc-${services.find((s) => s.title === l.title)!.slug}`}
                            >
                              {l.title}
                            </SharedTitle>
                          )}
                        </span>
                        {!l.external && (
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.75}
                            className="size-4 shrink-0"
                          />
                        )}
                      </Link>
                    ) : (
                      <span className={box}>{l.title}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="container-grid gap-y-14 py-24 md:py-32">
        <h2 className="col-span-full text-h2">The Bridge Framework</h2>
        <StepRail steps={process} className="col-span-full" />
      </section>

      <CtaBand title="Your next breakthrough is one conversation away." />
    </>
  );
}

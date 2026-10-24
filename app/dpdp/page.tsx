import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { StickySteps } from "@/components/motion/sticky-steps";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SharedTitle } from "@/components/ui/hero-text";
import { ChevronRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { dpdpApproach, dpdpAudience, dpdpFaq, dpdpServices } from "@/config/dpdp";
import { site } from "@/config/site";

const description =
  "DPDP Act, 2023 compliance services: readiness assessment, data mapping, consent and notices, rights and grievance workflows, breach response, DPO-as-a-Service and training.";

export const metadata: Metadata = {
  title: "DPDP Compliance Services",
  description,
  alternates: { canonical: "/dpdp" },
  openGraph: { title: `DPDP compliance, made practical | ${site.name}`, description, url: "/dpdp" },
};

export default function DpdpPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital Personal Data Protection Act, 2023"
        title="DPDP compliance, made practical."
        lead="India's data protection regime is now in force. We help organisations map their personal data, fix consent and notices, secure what they hold, and stay audit-ready before the deadlines, not after."
        crumbs={[{ href: "/dpdp", label: "DPDP Services" }]}
      >
        <ButtonLink href="#enquire">Book a DPDP readiness consultation</ButtonLink>
      </PageHero>

      <section aria-labelledby="dates-h" className="container-grid gap-y-12 py-20 md:py-28">
        <h2 id="dates-h" className="col-span-full text-h2 lg:col-span-6">
          The key dates
        </h2>
        <DpdpTimeline />
      </section>

      <section aria-labelledby="who-h" className="px-3 md:px-4">
        <div className="tile container-grid gap-y-8 bg-surface py-20 md:py-28">
          <h2 id="who-h" className="col-span-full text-h2 lg:col-span-5">
            Who needs this
          </h2>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <p className="text-lead">
              Any organisation that processes digital personal data of individuals in India. The
              baseline obligations apply regardless of company size.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {dpdpAudience.map((a) => (
                <li key={a} className="rounded-full bg-bg px-4 py-2 text-[0.9375rem]">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-h" className="container-grid gap-y-10 py-20 md:py-28">
        <h2 id="svc-h" className="col-span-full text-h2">
          Our DPDP services
        </h2>
        <Reveal
          as="ul"
          className="col-span-full grid gap-3 md:grid-cols-2 lg:grid-cols-3"
          step={0.06}
        >
          {dpdpServices.map((s) => (
            <RevealItem as="li" key={s.slug}>
              <Link
                href={`/dpdp/${s.slug}`}
                className="group flex h-full flex-col justify-between gap-8 rounded-[20px] bg-surface p-7 transition-transform duration-500 ease-brand hover:scale-[1.02]"
              >
                <span className="text-h3 text-ink">{s.tagline}</span>
                <span className="inline-flex items-center gap-0.5 text-accent group-hover:underline">
                  <SharedTitle name={`dpdp-${s.slug}`}>{s.navTitle}</SharedTitle>
                  <ChevronRight
                    aria-hidden
                    strokeWidth={2}
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <div className="px-3 md:px-4">
        <div className="tile bg-band text-on-band">
          <StickySteps
            title="Our approach"
            intro="Four stages, from first assessment to steady-state compliance."
            steps={dpdpApproach}
            tone="band"
          />
        </div>
      </div>

      <section aria-labelledby="faq-h" className="container-grid gap-y-10 py-20 md:py-28">
        <div className="col-span-full lg:col-span-4">
          <h2 id="faq-h" className="text-h2">
            Common questions
          </h2>
          <p className="mt-4 font-mono text-xs text-muted">
            [REVIEW: legal] Answers to be checked by a lawyer or CA before launch.
          </p>
        </div>
        <div className="col-span-full lg:col-span-7 lg:col-start-6">
          <Accordion
            items={dpdpFaq.map((f, i) => ({ id: `faq-${i}`, title: f.q, body: <p>{f.a}</p> }))}
          />
        </div>
      </section>

      <section id="enquire" className="bg-surface">
        <div className="container-grid gap-y-10 py-20 md:py-28">
          <div className="col-span-full lg:col-span-4">
            <h2 className="text-h2">Book a DPDP readiness consultation</h2>
            <p className="mt-4 max-w-[40ch] text-muted">
              Tell us about your organisation and the personal data you handle. We reply within two
              working days.
            </p>
          </div>
          <div className="col-span-full lg:col-span-7 lg:col-start-6">
            <EnquiryForm defaultService="dpdp" />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "DPDP compliance services",
          description,
          areaServed: { "@type": "Country", name: "India" },
          provider: { "@id": `${site.url}/#org` },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "DPDP services",
            itemListElement: dpdpServices.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/dpdp/${s.slug}` },
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: dpdpFaq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}

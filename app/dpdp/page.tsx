import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { ProcessTimeline } from "@/components/motifs/process-timeline";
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
        <ButtonLink href="#enquire" variant="on-band">
          Book a DPDP readiness consultation
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="dates-h" className="container-grid gap-y-12 py-20 md:py-28">
        <h2 id="dates-h" className="col-span-full text-h2 lg:col-span-6">
          The key dates
        </h2>
        <DpdpTimeline />
      </section>

      <section aria-labelledby="who-h" className="bg-accent-wash">
        <div className="container-grid gap-y-8 py-20 md:py-28">
          <h2 id="who-h" className="col-span-full text-h2 lg:col-span-5">
            Who needs this
          </h2>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <p className="text-lead">
              Any organisation that processes digital personal data of individuals in India. The baseline obligations apply regardless of company size.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {dpdpAudience.map((a) => (
                <li key={a} className="rounded-full border border-ink/25 px-4 py-1.5 text-sm">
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
        <ol className="col-span-full border-t border-line">
          {dpdpServices.map((s, i) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/dpdp/${s.slug}`}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-6 transition-colors hover:bg-surface md:grid-cols-[4rem_1fr_1fr_2rem] md:px-4"
              >
                <span className="tabular font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.125rem] font-medium text-ink group-hover:text-accent">{s.navTitle}</span>
                <span className="col-start-2 text-muted md:col-start-3 md:font-display md:text-[1.25rem] md:text-ink">{s.tagline}</span>
                <span aria-hidden className="hidden text-right text-muted transition-transform duration-300 ease-brand group-hover:translate-x-1 md:block">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="approach-h" className="bg-band text-on-band">
        <div className="container-grid gap-y-14 py-20 md:py-28">
          <h2 id="approach-h" className="col-span-full text-h2">
            Our approach
          </h2>
          <ProcessTimeline steps={dpdpApproach} tone="band" />
        </div>
      </section>

      <section aria-labelledby="faq-h" className="container-grid gap-y-10 py-20 md:py-28">
        <div className="col-span-full lg:col-span-4">
          <h2 id="faq-h" className="text-h2">
            Common questions
          </h2>
          <p className="mt-4 font-mono text-xs text-accent">[REVIEW: legal] Answers to be checked by a lawyer or CA before launch.</p>
        </div>
        <div className="col-span-full lg:col-span-7 lg:col-start-6">
          <Accordion items={dpdpFaq.map((f, i) => ({ id: `faq-${i}`, title: f.q, body: <p>{f.a}</p> }))} />
        </div>
      </section>

      <section id="enquire" className="border-t border-line bg-surface">
        <div className="container-grid gap-y-10 py-20 md:py-28">
          <div className="col-span-full lg:col-span-4">
            <h2 className="text-h2">Book a DPDP readiness consultation</h2>
            <p className="mt-4 max-w-[40ch] text-muted">Tell us about your organisation and the personal data you handle. We reply within two working days.</p>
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
            itemListElement: dpdpServices.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/dpdp/${s.slug}` } })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: dpdpFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}

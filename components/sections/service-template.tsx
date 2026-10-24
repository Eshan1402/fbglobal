import Link from "next/link";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ProcessTimeline } from "@/components/motifs/process-timeline";
import { Aurora } from "@/components/motion/aurora";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { OnThisPage } from "./on-this-page";
import { PageHero } from "./page-hero";

type Props = {
  crumbs: { href: string; label: string }[];
  eyebrow: string;
  title: string;
  lead: string;
  overview: string[];
  offerings: { title: string; detail?: string }[];
  audience: string[];
  process: readonly { title: string; body: string }[];
  related: { href: string; title: string; short: string }[];
  formService: string;
  feature?: ReactNode; // optional signature visual between overview and offerings
  extraLinks?: { href: string; label: string }[];
  /** Shared-element name so the clicked service title morphs into this page heading. */
  titleName?: string;
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "what-we-offer", label: "What we offer" },
  { id: "who-its-for", label: "Who it's for" },
  { id: "process", label: "How we work" },
  { id: "related", label: "Related services" },
  { id: "enquire", label: "Enquire" },
];

/** Shared template for the 11 advisory services and 7 DPDP services. */
export function ServiceTemplate(p: Props) {
  return (
    <article>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={p.crumbs}
        titleName={p.titleName}
      >
        <ButtonLink href="#enquire" arrow>
          Book a Consultation
        </ButtonLink>
      </PageHero>

      <div className="container-grid">
        <aside className="hidden pt-24 lg:col-span-2 lg:block">
          <OnThisPage items={sections} />
        </aside>

        <div className="col-span-full lg:col-span-9 lg:col-start-4">
          <section id="overview" className="grid gap-6 py-16 md:py-24">
            <h2 className="sr-only">Overview</h2>
            {p.overview.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "max-w-[30ch] text-h3 leading-snug font-semibold md:text-[2.25rem]"
                    : "max-w-[68ch] text-lead text-muted"
                }
              >
                {para}
              </p>
            ))}
          </section>

          {p.feature}

          <section id="what-we-offer" className="border-t border-line py-16 md:py-24">
            <h2 className="text-h2">What we offer</h2>
            <Reveal as="ol" className="mt-10 grid gap-3 md:grid-cols-2">
              {p.offerings.map((o, i) => (
                <RevealItem as="li" key={o.title} className="bezel">
                  <div className="flex h-full gap-5 bezel-core p-6 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-0.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-wash font-mono text-sm text-accent tabular">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.1875rem] font-semibold tracking-[-0.014em] text-ink">
                        {o.title}
                      </h3>
                      {o.detail && <p className="mt-1.5 text-muted">{o.detail}</p>}
                    </div>
                  </div>
                </RevealItem>
              ))}
            </Reveal>
            {p.extraLinks && (
              <p className="mt-8 text-muted">
                See also:{" "}
                {p.extraLinks.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ", "}
                    <Link href={l.href} className="text-accent hover:underline">
                      {l.label}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </section>

          <section
            id="who-its-for"
            className="relative tile isolate grid gap-8 bg-band p-8 text-on-band md:grid-cols-9 md:p-12"
          >
            <Aurora variant="band" />
            <h2 className="text-h2 md:col-span-3">Who it&rsquo;s for</h2>
            <ul className="grid gap-4 md:col-span-6">
              {p.audience.map((a) => (
                <li key={a} className="flex gap-4 text-lead">
                  <span aria-hidden className="mt-[0.7em] h-px w-5 shrink-0 bg-band-signal" />
                  {a}
                </li>
              ))}
            </ul>
          </section>

          <section id="process" className="py-16 md:py-24">
            <h2 className="text-h2">How we work</h2>
            <div className="mt-12 grid">
              <ProcessTimeline steps={p.process} />
            </div>
          </section>

          <section id="related" className="border-t border-line py-16 md:py-20" data-no-print>
            <h2 className="text-h3">Related services</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {p.related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="group flex h-full flex-col gap-2 rounded-[22px] bg-surface p-6 ring-1 ring-glass-line transition-[transform,box-shadow] duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 hover:shadow-pop"
                  >
                    <span className="text-[1.1875rem] font-semibold tracking-[-0.014em] text-ink group-hover:text-accent">
                      {r.title}
                    </span>
                    <span className="text-sm text-muted">{r.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section id="enquire" className="relative isolate overflow-hidden bg-surface" data-no-print>
        <div className="container-grid gap-y-10 py-20 md:py-28">
          <div className="col-span-full lg:col-span-4">
            <h2 className="text-h2">
              Discuss{" "}
              {p.title.toLowerCase().startsWith("dpdp") ? "DPDP compliance" : "this service"} with
              us
            </h2>
            <p className="mt-4 max-w-[40ch] text-muted">
              Tell us where you are and what you need. We reply within two working days.
            </p>
          </div>
          <div className="col-span-full lg:col-span-7 lg:col-start-6">
            <EnquiryForm defaultService={p.formService} />
          </div>
        </div>
      </section>
    </article>
  );
}

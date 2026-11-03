import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ExternalMark } from "@/components/layout/external";
import { MapFacade } from "@/components/sections/map-facade";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/config/site";

// Copy from the client's "FBA Our Story" document (Nov 2026).
const brief =
  "Whether you're preparing for a rating review, planning a fund raise or need clarity on a regulatory change, a senior FinBridge professional will respond within one working day. Every conversation is confidential.";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `${brief} Offices in Rewa and Delhi NCR. Call ${site.contact.phone}.`,
  alternates: { canonical: "/contact" },
};

const link = "hover:text-accent hover:underline";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const c = site.contact;
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your next milestone"
        lead="One conversation can change your rating, your raise, your roadmap."
        crumbs={[{ href: "/contact", label: "Contact Us" }]}
      >
        <p className="max-w-[68ch] text-muted">{brief}</p>
        <div className="mt-2 flex w-full flex-wrap gap-3">
          {/* [PLACEHOLDER: booking link] falls back to the enquiry form until site.bookingUrl is set. */}
          <ButtonLink href={site.bookingUrl ?? "#enquire"} arrow newTab={!!site.bookingUrl}>
            Schedule a 30-minute call
          </ButtonLink>
          <ButtonLink href={c.whatsappHref} variant="secondary" newTab>
            WhatsApp us
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-grid gap-y-14 pb-20 md:pb-28">
        <div id="enquire" className="col-span-full scroll-mt-28 lg:col-span-7">
          <h2 className="mb-6 text-h2">Send us an enquiry</h2>
          <EnquiryForm defaultService={service ?? "general"} />
        </div>

        <aside className="col-span-full grid content-start gap-8 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="text-h3">Reach us directly</h2>
            <dl className="mt-4 grid gap-3">
              <div>
                <dt className="text-sm text-muted">Call / WhatsApp</dt>
                <dd>
                  <a href={c.phoneHref} className={`text-[1.25rem] font-semibold tabular ${link}`}>
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${c.email}`} className={`break-all ${link}`}>
                    {c.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Website</dt>
                <dd>www.fbglobal.in</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Hours</dt>
                <dd>{c.hours}</dd>
              </div>
              {site.social
                .filter((s) => s.href)
                .map((s) => (
                  <div key={s.label}>
                    <dt className="text-sm text-muted">{s.label}</dt>
                    <dd>
                      <a href={s.href!} target="_blank" rel="noopener noreferrer" className={link}>
                        Follow us on {s.label}
                      </a>
                    </dd>
                  </div>
                ))}
            </dl>
          </div>

          <div className="grid gap-2 text-sm text-muted">
            <p>
              For DPDP compliance, visit{" "}
              <a
                href={site.dpdpEdge}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                DPDP Edge
                <ExternalMark />
              </a>
              .
            </p>
            <p>
              For questions about your personal data, write to{" "}
              <a
                href={`mailto:${c.email}?subject=Privacy%20request`}
                className="text-accent hover:underline"
              >
                {c.email}
              </a>{" "}
              with the subject &ldquo;Privacy request&rdquo;.
            </p>
          </div>
        </aside>
      </section>

      <section aria-labelledby="offices-h" className="bg-surface" data-no-print>
        <div className="container-grid gap-y-8 py-20 md:py-24">
          <h2 id="offices-h" className="col-span-full text-h2">
            Our offices
          </h2>
          {site.offices.map((o) => (
            <div
              key={o.name}
              className="col-span-full grid content-start gap-4 md:col-span-4 lg:col-span-6"
            >
              <div>
                <h3 className="text-h3">{o.name}</h3>
                <address className="mt-2 text-muted not-italic">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <MapFacade query={o.mapQuery} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

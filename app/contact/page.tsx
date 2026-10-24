import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { MapFacade } from "@/components/sections/map-facade";
import { PageHero } from "@/components/sections/page-hero";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: `Contact ${site.name} in Rewa, Madhya Pradesh. Call ${site.contact.phone} or send an enquiry.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const a = site.contact.address;
  return (
    <>
      <PageHero
        title="Book a consultation"
        lead="Tell us where you are and what you need. We reply within two working days."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <section className="container-grid gap-y-14 py-20 md:py-28">
        <div className="col-span-full lg:col-span-7">
          <EnquiryForm defaultService={service ?? "general"} />
        </div>
        <aside className="col-span-full grid content-start gap-10 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="text-sm text-muted">Call</h2>
            <a
              href={site.contact.phoneHref}
              className="mt-1 block font-display text-h3 tabular hover:text-accent"
            >
              {site.contact.phone}
            </a>
          </div>
          <div>
            <h2 className="text-sm text-muted">Email</h2>
            <a
              href={`mailto:${site.contact.email}`}
              className="mt-1 block break-all hover:text-accent"
            >
              {site.contact.email}
            </a>
          </div>
          <div>
            <h2 className="text-sm text-muted">Office</h2>
            <address className="mt-1 not-italic">
              {a.line1}
              <br />
              {a.city}, {a.region} {a.postalCode}
            </address>
          </div>
          <MapFacade />
        </aside>
      </section>
    </>
  );
}

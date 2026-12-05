import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { itemLink, type PillarId } from "@/config/services";

// [REVIEW: client] Page copy is ours; the services listed are the firm's own (config/services.ts).
const lead =
  "A single desk for small and medium businesses: registrations, funding, subsidies, compliance and growth, answered by a senior FinBridge professional.";

export const metadata: Metadata = {
  title: "MSME Helpdesk",
  description: lead,
  alternates: { canonical: "/msme-helpdesk" },
};

const help: [string, PillarId][] = [
  ["Business Setup & Incorporation", "business-solutions"],
  ["Accounting & Bookkeeping", "business-solutions"],
  ["Working Capital Solutions", "credit-capital"],
  ["Government-Backed Finance", "credit-capital"],
  ["Government Incentives & Subsidies", "business-solutions"],
  ["Credit Rating Advisory", "credit-capital"],
  ["SME IPO Advisory", "credit-capital"],
  ["Global Expansion & MSME Growth Advisory", "business-solutions"],
];

export default function MsmeHelpdeskPage() {
  return (
    <>
      <PageHero
        eyebrow="MSME Helpdesk"
        title="Answers for growing businesses"
        lead={lead}
        crumbs={[{ href: "/msme-helpdesk", label: "MSME Helpdesk" }]}
      />
      <section className="container-grid gap-y-14 pb-20 md:pb-28">
        <div className="col-span-full lg:col-span-4">
          <h2 className="text-h3">What we can help with</h2>
          <ul className="mt-5 border-t border-line">
            {help.map(([item, pillar]) => {
              const l = itemLink(item, pillar);
              return (
                <li key={item}>
                  <Link
                    href={l.href}
                    className="block border-b border-line py-3 transition-colors hover:text-accent"
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div id="enquire" className="col-span-full scroll-mt-28 lg:col-span-7 lg:col-start-6">
          <h2 className="mb-6 text-h2">Ask the helpdesk</h2>
          <EnquiryForm defaultService="business-solutions" />
        </div>
      </section>
    </>
  );
}

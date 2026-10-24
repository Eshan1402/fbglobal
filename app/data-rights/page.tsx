import type { Metadata } from "next";
import Link from "next/link";
import { DataRightsForm } from "@/components/forms/data-rights-form";
import { PageHero } from "@/components/sections/page-hero";
import { ReviewBanner } from "@/components/ui/placeholder";
import { grievanceOfficer } from "@/config/site";

export const metadata: Metadata = {
  title: "Data Rights Request",
  description:
    "Exercise your rights under the DPDP Act, 2023: access, correction, erasure, nomination, grievance and withdrawal of consent.",
  alternates: { canonical: "/data-rights" },
};

export default function DataRightsPage() {
  return (
    <>
      <ReviewBanner />
      <PageHero
        title="Data rights request"
        lead="Ask us for a summary of your data, correct or erase it, nominate someone, withdraw consent or raise a grievance."
        crumbs={[{ href: "/data-rights", label: "Data rights request" }]}
      />
      <section className="container-grid gap-y-10 py-20 md:py-28">
        <div className="col-span-full grid content-start gap-5 text-muted lg:col-span-4">
          <h2 className="text-h3 text-ink">What happens next</h2>
          <ol className="grid gap-4">
            {[
              "You receive a reference number on screen and by email.",
              "We confirm your identity, usually by replying to your email.",
              `We act on the request and reply within ${grievanceOfficer.responseDays} days.`,
            ].map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="font-mono text-sm text-accent tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="text-sm">
            Read more about your rights in our{" "}
            <Link
              href="/privacy-policy#your-rights"
              className="text-ink underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="col-span-full lg:col-span-7 lg:col-start-6">
          <DataRightsForm />
        </div>
      </section>
    </>
  );
}

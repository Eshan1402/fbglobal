import type { Metadata } from "next";
import { CareersForm } from "@/components/forms/careers-form";
import { PageHero } from "@/components/sections/page-hero";
import { Placeholder } from "@/components/ui/placeholder";
import { about } from "@/config/about";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work with Chartered Accountants, corporate lawyers, cost specialists and credit analysts at FinBridge Advisors.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers"
        lead={`We work in small teams that combine ${about.disciplines.join(", ").toLowerCase()}. If that is the kind of work you want to do, we would like to hear from you.`}
        crumbs={[{ href: "/careers", label: "Careers" }]}
      />
      <section className="container-grid gap-y-10 py-20 md:py-28">
        <div className="col-span-full lg:col-span-4">
          <h2 className="text-h2">Current openings</h2>
          <p className="mt-4 text-muted">
            <Placeholder>current openings, or confirm &ldquo;none listed&rdquo;</Placeholder>
          </p>
          <p className="mt-4 text-muted">
            You can send us your CV at any time and we will consider it for suitable roles.
          </p>
        </div>
        <div className="col-span-full lg:col-span-7 lg:col-start-6">
          <CareersForm />
        </div>
      </section>
    </>
  );
}

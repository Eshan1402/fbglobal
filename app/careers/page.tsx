import type { Metadata } from "next";
import { CareersForm } from "@/components/forms/careers-form";
import { PageHero } from "@/components/sections/page-hero";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// Copy from the client's "FBA Our Story" document (Nov 2026).
const brief =
  "At FinBridge, you won't wait years to do meaningful work. You'll sit alongside Chartered Accountants, Company Secretaries, advocates and technology specialists on live rating, funding, IPO, audit and advisory mandates, learning across disciplines from day one.";

const why = [
  { title: "Work that matters", body: "Real client mandates from your first month." },
  {
    title: "Learn across disciplines",
    body: "Finance, law, credit and technology under one roof.",
  },
  {
    title: "Mentorship that's personal",
    body: "Guidance from professionals with decades of experience.",
  },
  { title: "Grow with structure", body: "Training, certifications and clear progression." },
  {
    title: "A culture of trust",
    body: "Integrity, confidentiality and accountability in everything we do.",
  },
];

export const metadata: Metadata = {
  title: "Join Us",
  description: brief,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Us"
        title="Build what's next, with us"
        lead="Real mandates. Senior mentors. Room to grow."
        crumbs={[{ href: "/careers", label: "Join Us" }]}
      >
        <p className="max-w-[68ch] text-muted">{brief}</p>
      </PageHero>

      <section aria-labelledby="why-h" className="container-grid gap-y-10 pb-20 md:pb-28">
        <h2 id="why-h" className="col-span-full text-h2 lg:col-span-4">
          Why FinBridge
        </h2>
        <Reveal
          as="ul"
          className="col-span-full grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:col-start-5"
          step={0.06}
        >
          {why.map((w) => (
            <RevealItem as="li" key={w.title} className="bezel">
              <div className="h-full bezel-core p-6">
                <h3 className="text-h3">{w.title}</h3>
                <p className="mt-2 text-muted">{w.body}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
        <p className="col-span-full text-h3 lg:col-span-8 lg:col-start-5">
          Bring your ambition.{" "}
          <span className="text-highlight">We&rsquo;ll bring the opportunities.</span>
        </p>
      </section>

      <section className="bg-surface">
        <div className="container-grid gap-y-10 py-20 md:py-28">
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
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { team } from "@/config/about";

export const metadata: Metadata = { title: "Our Team", alternates: { canonical: "/about/team" } };

/** Hidden (404) until real team profiles are added to config/about.ts. */
export default function TeamPage() {
  if (team.length === 0) notFound();
  return (
    <>
      <PageHero
        title="Our team"
        crumbs={[
          { href: "/about", label: "About" },
          { href: "/about/team", label: "Our Team" },
        ]}
      />
      <ul className="container-grid gap-y-12 py-20">
        {team.map((m) => (
          <li key={m.name} className="col-span-full md:col-span-4">
            <h2 className="font-display text-h3">{m.name}</h2>
            <p className="text-sm text-muted">{m.role}</p>
            <p className="mt-3 text-muted">{m.bio}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

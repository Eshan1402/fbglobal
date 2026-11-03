import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { leadership, team } from "@/config/about";

export const metadata: Metadata = {
  title: "Leadership",
  description: leadership.brief,
  alternates: { canonical: "/about/team" },
};

const anchor = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

/** Hidden (404) if no profiles are listed in config/about.ts. */
export default function TeamPage() {
  if (team.length === 0) notFound();
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title={leadership.tagline}
        lead={leadership.brief}
        crumbs={[
          { href: "/about", label: "Who We Are" },
          { href: "/about/team", label: "Leadership" },
        ]}
      />
      <ul className="container-grid gap-y-6 pb-20 md:pb-28">
        {team.map((m) => (
          <li key={m.name} id={anchor(m.name)} className="col-span-full bezel">
            <article className="grid gap-6 bezel-core p-6 md:p-10 lg:grid-cols-12">
              <header className="lg:col-span-4">
                <h2 className="text-h2">{m.name}</h2>
                <p className="mt-3 text-[0.9375rem] text-muted">{m.credentials}</p>
              </header>
              <div className="grid gap-4 text-muted lg:col-span-7 lg:col-start-6">
                {m.bio.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {m.roles && (
                  <>
                    <h3 className="mt-2 font-semibold text-ink">Professional roles</h3>
                    <ul className="grid gap-2">
                      {m.roles.map((r) => (
                        <li key={r} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-highlight" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
      <CtaBand />
    </>
  );
}

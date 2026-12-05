import type { Metadata } from "next";
import Image from "next/image";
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
            <article className="grid gap-6 bezel-core p-6 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-10 md:p-8">
              {m.photo && (
                <Image
                  src={m.photo}
                  alt={`Portrait of ${m.name}`}
                  sizes="(min-width: 768px) 240px, 100vw"
                  className="aspect-[4/5] w-full max-w-[15rem] rounded-[18px] object-cover object-[50%_15%]"
                />
              )}
              <div className="min-w-0">
                <h2 className="text-h3">{m.name}</h2>
                {m.title && <p className="mt-1.5 font-medium text-accent">{m.title}</p>}
                <p className="mt-2 text-[0.875rem] text-muted">{m.credentials}</p>
                <div className="mt-5 grid gap-4 text-muted">
                  {m.bio.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                {m.roles && (
                  <>
                    <h3 className="mt-6 font-semibold text-ink">Current roles</h3>
                    <ul className="mt-3 grid gap-2 text-muted">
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

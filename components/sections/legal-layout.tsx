import type { ReactNode } from "react";
import { ReviewBanner } from "@/components/ui/placeholder";
import { OnThisPage } from "./on-this-page";
import { PageHero } from "./page-hero";

export type LegalSection = { id: string; title: string; body: ReactNode };

const fmt = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso)
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : iso;

/** Legal page: sticky contents on desktop, collapsible contents on mobile, numbered sections, print-friendly. */
export function LegalLayout({
  title,
  lead,
  href,
  lastUpdated,
  effectiveFrom,
  version,
  sections,
}: {
  title: string;
  lead: string;
  href: string;
  lastUpdated: string;
  effectiveFrom?: string;
  version: string;
  sections: LegalSection[];
}) {
  const toc = sections.map((s, i) => ({ id: s.id, label: `${i + 1}. ${s.title}` }));
  return (
    <>
      <ReviewBanner />
      <PageHero title={title} lead={lead} crumbs={[{ href, label: title }]} />
      <div className="container-grid py-12 md:py-20">
        <dl className="col-span-full flex flex-wrap gap-x-10 gap-y-2 border-b border-line pb-8 text-sm lg:col-span-8 lg:col-start-5">
          <div>
            <dt className="inline text-muted">Last updated: </dt>
            <dd className="inline tabular">{fmt(lastUpdated)}</dd>
          </div>
          {effectiveFrom && (
            <div>
              <dt className="inline text-muted">Effective from: </dt>
              <dd className="inline tabular">{fmt(effectiveFrom)}</dd>
            </div>
          )}
          <div>
            <dt className="inline text-muted">Version: </dt>
            <dd className="inline tabular">{version}</dd>
          </div>
        </dl>

        <aside className="col-span-full pt-8 lg:col-span-3 lg:row-span-2 lg:row-start-1">
          <details className="group border border-line lg:hidden" data-no-print>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-medium">
              Contents
              <span aria-hidden className="transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <ol className="border-t border-line px-4 py-3 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="block py-1.5 text-muted hover:text-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>
          <div className="hidden lg:block">
            <OnThisPage items={toc} />
          </div>
        </aside>

        <div className="col-span-full lg:col-span-8 lg:col-start-5">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="border-b border-line py-10">
              <h2 className="font-sans text-h3 font-medium">
                <span className="mr-3 font-mono text-base text-muted tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </h2>
              <div className="prose-legal mt-5 max-w-[68ch] text-muted">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { ExternalMark } from "@/components/layout/external";
import { PageHero } from "@/components/sections/page-hero";
import { insightCategories, insightsCopy } from "@/config/insights";
import { site } from "@/config/site";
import { insightSlugs, loadInsight } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: insightsCopy.brief,
  alternates: { canonical: "/insights" },
};

/** Categories are the sub-tabs; each lists its published articles, or says none yet. */
export default async function InsightsPage() {
  const posts = (
    await Promise.all(
      insightSlugs().map(async (slug) => ({ slug, meta: (await loadInsight(slug))!.metadata })),
    )
  ).sort((a, b) => b.meta.date.localeCompare(a.meta.date));

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={insightsCopy.headline}
        lead={insightsCopy.tagline}
        crumbs={[{ href: "/insights", label: "Insights" }]}
      >
        <p className="max-w-[68ch] text-muted">{insightsCopy.brief}</p>
      </PageHero>

      <nav aria-label="Insight categories" className="container-grid pb-6">
        <ul className="col-span-full flex flex-wrap gap-2">
          {insightCategories.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-raised px-4 text-[0.9375rem] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {c.title}
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.dpdpEdge}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full border border-line bg-raised px-4 text-[0.9375rem] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Data Protection Insights
              <ExternalMark />
            </a>
          </li>
        </ul>
      </nav>

      <div className="container-grid pb-16">
        {insightCategories.map((c) => {
          const list = posts.filter((p) => p.meta.category === c.id);
          return (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={`${c.id}-h`}
              className="col-span-full grid gap-y-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-[var(--gutter)]"
            >
              <div className="lg:col-span-4">
                <h2 id={`${c.id}-h`} className="text-h3">
                  {c.title}
                </h2>
                <p className="mt-2 text-muted">{c.body}</p>
              </div>
              {list.length ? (
                <ol className="lg:col-span-7 lg:col-start-6">
                  {list.map((p) => (
                    <li key={p.slug} className="border-b border-line">
                      <Link href={`/insights/${p.slug}`} className="group block py-6">
                        <time className="font-mono text-sm text-muted tabular">{p.meta.date}</time>
                        <h3 className="mt-2 text-h3 group-hover:text-accent">{p.meta.title}</h3>
                        <p className="mt-2 text-muted">{p.meta.description}</p>
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-muted lg:col-span-7 lg:col-start-6">
                  Nothing published here yet. Subscribe below and we&rsquo;ll send it to you first.
                </p>
              )}
            </section>
          );
        })}
      </div>

      <section aria-labelledby="newsletter-h" className="bg-surface" data-no-print>
        <div className="container-grid gap-y-10 py-20 md:py-28">
          <div className="col-span-full lg:col-span-4">
            <h2 id="newsletter-h" className="text-h2">
              Get our regulatory updates.
            </h2>
            <p className="mt-4 text-muted">{insightsCopy.tagline}</p>
          </div>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}

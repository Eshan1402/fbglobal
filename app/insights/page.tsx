import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { insightSlugs, loadInsight } from "@/lib/insights";

export const metadata: Metadata = { title: "Insights", alternates: { canonical: "/insights" } };

/** Hidden (404) until at least one published article exists in content/insights. */
export default async function InsightsPage() {
  const slugs = insightSlugs();
  if (slugs.length === 0) notFound();
  const posts = (
    await Promise.all(
      slugs.map(async (slug) => ({ slug, meta: (await loadInsight(slug))!.metadata })),
    )
  ).sort((a, b) => b.meta.date.localeCompare(a.meta.date));
  return (
    <>
      <PageHero title="Insights" crumbs={[{ href: "/insights", label: "Insights" }]} />
      <ol className="container-grid py-16">
        {posts.map((p) => (
          <li
            key={p.slug}
            className="col-span-full border-b border-line lg:col-span-8 lg:col-start-3"
          >
            <Link href={`/insights/${p.slug}`} className="group block py-8">
              <time className="font-mono text-sm text-muted tabular">{p.meta.date}</time>
              <h2 className="mt-2 font-display text-h3 group-hover:text-accent">{p.meta.title}</h2>
              <p className="mt-2 text-muted">{p.meta.description}</p>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

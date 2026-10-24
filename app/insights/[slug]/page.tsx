import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { loadInsight } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadInsight(slug);
  if (!post) return {};
  return {
    title: post.metadata.title,
    description: post.metadata.description,
    alternates: { canonical: `/insights/${slug}` },
    robots: slug.startsWith("_") ? { index: false } : undefined,
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const post = await loadInsight(slug);
  if (!post) notFound();
  const { default: Body, metadata } = post;
  return (
    <article>
      <PageHero
        title={metadata.title}
        lead={metadata.description}
        crumbs={[
          { href: "/insights", label: "Insights" },
          { href: `/insights/${slug}`, label: metadata.title },
        ]}
      />
      <div className="container-grid py-16 md:py-24">
        <div className="col-span-full max-w-[68ch] text-lead lg:col-span-8 lg:col-start-3 [&_h2]:mt-12 [&_h2]:text-h2 [&_p]:mt-5 [&_p]:text-muted">
          <p className="!mt-0 font-mono text-sm">
            {metadata.date}
            {metadata.author && ` · ${metadata.author}`}
          </p>
          <Body />
        </div>
      </div>
    </article>
  );
}

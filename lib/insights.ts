import "server-only";
import { readdirSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content/insights");

export type InsightMeta = {
  title: string;
  description: string;
  date: string;
  author?: string;
  /** One of insightCategories ids (config/insights.ts). */
  category?: string;
};

/** Files starting with "_" are drafts: visible in development only. */
export function insightSlugs(): string[] {
  const showDrafts = process.env.NODE_ENV !== "production";
  try {
    return readdirSync(dir)
      .filter((f) => f.endsWith(".mdx") && (showDrafts || !f.startsWith("_")))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

export const hasInsights = () => insightSlugs().length > 0;

export async function loadInsight(slug: string) {
  if (!insightSlugs().includes(slug)) return null;
  const mod = (await import(`@/content/insights/${slug}.mdx`)) as {
    default: React.ComponentType;
    metadata: InsightMeta;
  };
  return mod;
}

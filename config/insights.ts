// Insights section, from the client's "FBA Our Story" document (Nov 2026).
export const insightsCopy = {
  headline: "Perspectives that keep you a step ahead",
  tagline: "Clear thinking on credit, capital, tax and technology.",
  brief:
    "Regulation moves fast, and every change reaches your balance sheet. Our professionals share practical analysis, timely regulatory updates and ready-to-use tools, so you can act with clarity rather than react under pressure.",
} as const;

/** Sub-tabs. An article's `category` front matter must be one of these ids. */
export const insightCategories = [
  {
    id: "articles",
    title: "Articles & Analysis",
    body: "Expert perspectives on the issues shaping Indian business.",
  },
  {
    id: "regulatory-updates",
    title: "Regulatory Updates",
    body: "What changed, and what it means for you.",
  },
  { id: "guides", title: "Guides & Checklists", body: "Practical tools for confident decisions." },
  { id: "media", title: "In the Media", body: "Where our voices are heard." },
  { id: "events", title: "Events & Webinars", body: "Learn with us, live and on demand." },
  { id: "case-studies", title: "Case Studies", body: "Real mandates. Measurable outcomes." },
] as const;
export type InsightCategory = (typeof insightCategories)[number]["id"];

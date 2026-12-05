import { team } from "./about";
import { insightCategories } from "./insights";
import { itemLink, pillars, serviceCount } from "./services";
import { site } from "./site";

/** `external` links open the sister site (DPDP Edge) in a new tab and show an outward arrow. */
export type NavLink = { href: string; label: string; description?: string; external?: boolean };

export const aboutMenu: NavLink[] = [
  { href: "/about", label: "Our Story", description: "Who we are and why we exist" },
  {
    href: "/about#vision",
    label: "Vision & Mission",
    description: "Bridging ambition and achievement",
  },
  {
    href: "/about#values",
    label: "Core Values",
    description: "What we stand for, on every mandate",
  },
  ...(team.length
    ? [{ href: "/about/team", label: "Leadership", description: "Seasoned minds on every mandate" }]
    : []),
];

/** Mega menu: each practice with its first few services and a link to the full list. */
const MENU_ITEMS = 4;
export const servicesMenu = pillars.map((p) => ({
  ...p,
  links: [
    ...p.items.slice(0, MENU_ITEMS).map((it) => {
      const l = itemLink(it, p.id);
      return { href: l.href, label: l.title, external: l.external };
    }),
    { href: `/services#pillar-${p.id}`, label: `All ${p.items.length} services` },
  ],
}));

export const dpdpEdgeLink = (label: string): NavLink => ({
  href: site.dpdpEdge,
  label,
  external: true,
});

export const insightsMenu: NavLink[] = [
  ...insightCategories.map((c) => ({
    href: `/insights#${c.id}`,
    label: c.title,
    description: c.body,
  })),
  dpdpEdgeLink("Data Protection Insights on DPDP Edge"),
];

/** Top-level links. Industries sits between Services and Insights; the rest follow Insights. */
export const primaryLinks: NavLink[] = [
  { href: "/industries", label: "Industries" },
  { href: "/careers", label: "Careers" },
  { href: "/msme-helpdesk", label: "MSME Helpdesk" },
  { href: "/contact", label: "Contact Us" },
  dpdpEdgeLink("DPDP Edge"),
];

export const cta: NavLink = { href: "/contact", label: "Book a Consultation" };

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Who We Are",
    links: [
      ...aboutMenu,
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Our Expertise",
    links: [
      ...pillars.map((p) => ({ href: `/services#pillar-${p.id}`, label: p.title })),
      { href: "/services", label: `All ${serviceCount} services` },
    ],
  },
  {
    title: "Insights",
    links: [
      { href: "/insights", label: "All insights" },
      { href: "/industries", label: "Industries" },
      dpdpEdgeLink("DPDP Edge"),
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/cookie-policy", label: "Cookie Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/privacy-policy#grievance-officer", label: "Grievance Officer" },
      { href: "/data-rights", label: "Data rights request" },
    ],
  },
];

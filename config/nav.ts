import { team } from "./about";
import { dpdpServices } from "./dpdp";
import { pillars, services } from "./services";
import { hasInsights } from "@/lib/insights";

export type NavLink = { href: string; label: string; description?: string };

export const aboutMenu: NavLink[] = [
  { href: "/about", label: "About the Firm", description: "Who we are and how we work" },
  ...(team.length ? [{ href: "/about/team", label: "Our Team", description: "The people behind the work" }] : []),
];

export const servicesMenu = pillars.map((p) => ({
  ...p,
  links: services.filter((s) => s.pillar === p.id).map((s) => ({ href: `/services/${s.slug}`, label: s.title, description: s.short })),
}));

export const dpdpMenu: NavLink[] = [
  { href: "/dpdp", label: "DPDP Compliance Overview", description: "The Act, the deadlines and our approach" },
  ...dpdpServices.map((s) => ({ href: `/dpdp/${s.slug}`, label: s.navTitle, description: s.tagline })),
];

export const primaryLinks: NavLink[] = [
  { href: "/industries", label: "Industries" },
  ...(hasInsights() ? [{ href: "/insights", label: "Insights" }] : []),
  { href: "/careers", label: "Careers" },
];

export const cta: NavLink = { href: "/contact", label: "Book a Consultation" };

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Firm",
    links: [...aboutMenu, { href: "/industries", label: "Industries" }, { href: "/careers", label: "Careers" }, { href: "/contact", label: "Contact" }],
  },
  { title: "Services", links: [{ href: "/services", label: "All services" }, ...services.slice(0, 5).map((s) => ({ href: `/services/${s.slug}`, label: s.title }))] },
  { title: "DPDP", links: dpdpMenu.slice(0, 5) },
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

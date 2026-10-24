import type { MetadataRoute } from "next";
import { team } from "@/config/about";
import { dpdpServices } from "@/config/dpdp";
import { services } from "@/config/services";
import { site } from "@/config/site";
import { insightSlugs } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    ...(team.length ? ["/about/team"] : []),
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/dpdp",
    ...dpdpServices.map((s) => `/dpdp/${s.slug}`),
    "/industries",
    "/careers",
    "/contact",
    ...(insightSlugs().length ? ["/insights", ...insightSlugs().map((s) => `/insights/${s}`)] : []),
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
    "/data-rights",
  ];
  const lastModified = new Date("2026-10-22");
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified,
    priority: p === "" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6,
  }));
}

import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { site } from "./config/site";

// Static security headers. CSP is per-request (nonce) and lives in proxy.ts.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: { root: import.meta.dirname },
  poweredByHeader: false,
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { formats: ["image/avif", "image/webp"] },
  // inlineCss is off on purpose: Next does not nonce inlined <style> tags, which the strict CSP would block.
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  // Retired pages (Nov 2026 content update): DPDP moved to DPDP Edge; services folded into practice lists.
  async redirects() {
    const pillar = (slug: string, id: string) => ({
      source: `/services/${slug}`,
      destination: `/services#pillar-${id}`,
      permanent: true,
    });
    return [
      { source: "/dpdp", destination: site.dpdpEdge, permanent: true },
      { source: "/dpdp/:path*", destination: site.dpdpEdge, permanent: true },
      pillar("resolution-plan-rating-advisory", "credit-capital"),
      pillar("fund-raising-advisory", "credit-capital"),
      pillar("assurance", "assurance-risk"),
      pillar("risk-advisory", "assurance-risk"),
      pillar("tax-advisory", "tax-regulatory"),
      pillar("corporate-advisory", "business-solutions"),
      pillar("outsourcing", "business-solutions"),
      pillar("information-technology", "technology-trust"),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default createMDX({})(nextConfig);

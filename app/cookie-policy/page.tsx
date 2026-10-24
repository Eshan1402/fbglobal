import type { Metadata } from "next";
import { LegalLayout } from "@/components/sections/legal-layout";
import { legalVersions } from "@/config/site";
import { cookieSections } from "@/content/legal/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  const v = legalVersions.cookies;
  return (
    <LegalLayout
      title="Cookie Policy"
      lead="The cookies and similar technologies this website uses, and how to control them."
      href="/cookie-policy"
      lastUpdated={v.lastUpdated}
      version={v.version}
      sections={cookieSections}
    />
  );
}

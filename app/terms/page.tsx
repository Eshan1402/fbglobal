import type { Metadata } from "next";
import { LegalLayout } from "@/components/sections/legal-layout";
import { legalVersions } from "@/config/site";
import { termsSections } from "@/content/legal/terms";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  const v = legalVersions.terms;
  return (
    <LegalLayout
      title="Terms of Use"
      lead="The terms that apply when you use this website."
      href="/terms"
      lastUpdated={v.lastUpdated}
      version={v.version}
      sections={termsSections}
    />
  );
}

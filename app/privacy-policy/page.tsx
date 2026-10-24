import type { Metadata } from "next";
import { LegalLayout } from "@/components/sections/legal-layout";
import { legalVersions } from "@/config/site";
import { privacySections } from "@/content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FinBridge Advisors handles personal data as a Data Fiduciary under the DPDP Act, 2023.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  const v = legalVersions.privacy;
  return (
    <LegalLayout
      title="Privacy Policy"
      lead="What personal data we collect through this website, why, how long we keep it, and how you can exercise your rights."
      href="/privacy-policy"
      lastUpdated={v.lastUpdated}
      effectiveFrom={v.effectiveFrom}
      version={v.version}
      sections={privacySections}
    />
  );
}

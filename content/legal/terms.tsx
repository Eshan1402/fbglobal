import Link from "next/link";
import type { LegalSection } from "@/components/sections/legal-layout";
import { Placeholder } from "@/components/ui/placeholder";
import { site } from "@/config/site";

// [REVIEW: legal]
export const termsSections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms apply to your use of this website, operated by {site.legalName}. By using the
        site you accept them.
      </p>
    ),
  },
  {
    id: "no-advice",
    title: "Information, not advice",
    body: (
      <p>
        Content on this site is general information. It is not financial, legal, tax or investment
        advice, and it does not create an adviser-client relationship. An engagement begins only
        when we agree terms with you in writing.
      </p>
    ),
  },
  {
    id: "ratings",
    title: "Credit ratings",
    body: (
      <p>
        Credit ratings are assigned independently by SEBI-registered Credit Rating Agencies. We
        advise on preparation and process. We do not assign ratings and cannot guarantee any rating
        outcome.
      </p>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <ul>
        <li>
          Do not attempt to gain unauthorised access to the site or its systems, or interfere with
          its operation.
        </li>
        <li>
          Do not submit unlawful content, malware, or someone else&rsquo;s personal data without
          their authority.
        </li>
        <li>
          Report security issues responsibly to the contact in our{" "}
          <a href="/.well-known/security.txt">security.txt</a>.
        </li>
      </ul>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        The content, design and marks on this site belong to {site.legalName} or its licensors. You
        may view and print pages for personal reference.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        We take care to keep the site accurate, but it is provided &ldquo;as is&rdquo;. To the
        extent the law allows, we are not liable for loss arising from reliance on its general
        content or from temporary unavailability.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
        <Link href="/cookie-policy">Cookie Policy</Link> explain how we handle personal data.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Courts at{" "}
        <Placeholder>jurisdiction, e.g. Rewa, Madhya Pradesh</Placeholder> have exclusive
        jurisdiction.
      </p>
    ),
  },
];

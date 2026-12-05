import Link from "next/link";
import type { LegalSection } from "@/components/sections/legal-layout";
import { ManageCookiesButton } from "@/components/consent/consently";

// [REVIEW: legal]
export const cookieSections: LegalSection[] = [
  {
    id: "summary",
    title: "Summary",
    body: (
      <p>
        We set one strictly necessary cookie. Nothing optional runs until you choose, and
        &ldquo;Reject all&rdquo; is as easy as &ldquo;Accept all&rdquo;. You can change your choice
        at any time:{" "}
        <ManageCookiesButton className="text-ink underline underline-offset-4 hover:text-accent" />.
      </p>
    ),
  },
  {
    id: "necessary",
    title: "Strictly necessary",
    body: (
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Purpose</th>
            <th scope="col">Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-mono text-sm">consently_consent</td>
            <td>
              Set by our consent provider, Consently. Remembers your cookie choice. Contains a
              random identifier, never your name or email.
            </td>
            <td>12 months</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "analytics",
    title: "Analytics (optional)",
    body: (
      <p>
        Only if you opt in, we load a privacy-friendly analytics script that counts page views
        without cookies, without cross-site tracking and without building advertising profiles. If
        you withdraw consent, the script stops loading immediately.
      </p>
    ),
  },
  {
    id: "marketing",
    title: "Marketing (optional)",
    body: (
      <p>
        We do not currently use marketing cookies. If that changes, the category will stay off until
        you turn it on.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <ul>
        <li>
          <strong>Cloudflare Turnstile</strong> runs on pages with a form to check that submissions
          come from a person. It is used for security only.
        </li>
        <li>
          <strong>Google Maps</strong> loads on the contact page only after you click &ldquo;Load
          map&rdquo;. Google may then set its own cookies.
        </li>
      </ul>
    ),
  },
  {
    id: "consent-records",
    title: "How we record your choice",
    body: (
      <p>
        When you make a choice we store a consent record containing a hashed identifier, the policy
        version, the categories you chose and a timestamp. We do not store your IP address. See our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
];

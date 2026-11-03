import Link from "next/link";
import type { LegalSection } from "@/components/sections/legal-layout";
import { Placeholder } from "@/components/ui/placeholder";
import { grievanceOfficer, retentionDays, site } from "@/config/site";

// [REVIEW: legal] Drafted against the DPDP Act, 2023 and DPDP Rules, 2025. Must be reviewed by a qualified lawyer/CA.

const a = site.contact.address;
const years = (d: number) =>
  d % 365 === 0 ? `${d / 365} year${d === 365 ? "" : "s"}` : `${d} days`;

export const privacySections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {site.legalName} (&ldquo;FinBridge&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a
          financial and credit rating advisory firm at {a.line1}, {a.city}, {a.region}{" "}
          {a.postalCode}, India. For the personal data described in this policy we are a{" "}
          <strong>Data Fiduciary</strong> under the Digital Personal Data Protection Act, 2023 (the
          &ldquo;Act&rdquo;) and the Digital Personal Data Protection Rules, 2025 (the
          &ldquo;Rules&rdquo;).
        </p>
        <p>
          Contact: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>,{" "}
          {site.contact.phone}.
        </p>
        <p>
          This policy covers this website and the enquiries, applications and requests you send us
          through it. Personal data we process while carrying out client engagements is governed by
          our engagement terms with that client.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What personal data we collect",
    body: (
      <>
        <p>
          We collect only what you choose to give us, and only what we need for the purpose stated
          on each form.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Source</th>
              <th scope="col">Data</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enquiry and consultation forms</td>
              <td>Name, email, topic and message. Optional: phone, company.</td>
            </tr>
            <tr>
              <td>Newsletter signup</td>
              <td>Email address.</td>
            </tr>
            <tr>
              <td>Careers applications</td>
              <td>
                Name, email, CV (PDF or DOCX). Optional: phone, role of interest, covering note.
              </td>
            </tr>
            <tr>
              <td>Data rights requests</td>
              <td>Name, email, request type and description. Optional: phone.</td>
            </tr>
            <tr>
              <td>Email and phone communications</td>
              <td>Whatever you include when you write to or call us.</td>
            </tr>
            <tr>
              <td>Cookies and analytics (only with consent)</td>
              <td>Aggregate, cookieless page statistics. See section 6.</td>
            </tr>
          </tbody>
        </table>
        <p>
          We do not ask for, and ask you not to send through this website, financial statements,
          account numbers or identity documents.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we process it",
    body: (
      <ul>
        <li>
          <strong>Enquiries and consultations:</strong> to reply, understand your requirement, and
          arrange a consultation.
        </li>
        <li>
          <strong>Newsletter:</strong> to send the regulatory updates you asked for. Unsubscribe at
          any time by writing to {site.contact.email} with the subject &ldquo;Unsubscribe&rdquo;.
        </li>
        <li>
          <strong>Careers applications:</strong> to assess you for current or future roles and
          contact you about them.
        </li>
        <li>
          <strong>Data rights requests:</strong> to verify your identity, act on the request, and
          keep a record that we did.
        </li>
        <li>
          <strong>Consent records:</strong> to prove what you agreed to and when, as the Act
          requires.
        </li>
        <li>
          <strong>Analytics (only with consent):</strong> to understand which pages are useful and
          improve the site.
        </li>
        <li>
          <strong>Security:</strong> to protect the site and your data from abuse, for example by
          rate-limiting and bot checks.
        </li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal basis",
    body: (
      <>
        <p>
          We rely on your <strong>consent</strong> (section 6 of the Act) for enquiries,
          applications, the newsletter and analytics. You give it by ticking the consent box on a
          form or choosing analytics in the cookie panel. Nothing is pre-ticked.
        </p>
        <p>
          We rely on <strong>legitimate uses</strong> under section 7 of the Act where they apply:
          for example, where you voluntarily provide data for a specified purpose, to comply with a
          legal obligation, or to keep records of how we handled a data rights request.
        </p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Consent and withdrawing it",
    body: (
      <>
        <p>
          Consent is given through a clear action on each form and in the cookie panel. Each form
          states its purpose next to the consent box.
        </p>
        <p>
          You can withdraw consent at any time, as easily as you gave it: use &ldquo;Manage cookie
          preferences&rdquo; in the footer for analytics, or submit a{" "}
          <Link href="/data-rights">data rights request</Link> (choose &ldquo;Withdraw
          consent&rdquo;) or email us for anything else.
        </p>
        <p>
          Withdrawal stops future processing based on consent. It does not affect processing already
          carried out, and we may keep a minimal record where the law requires it. If you withdraw
          consent for an open enquiry or application, we will not be able to continue with it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <p>
        We use one strictly necessary cookie to remember your privacy choice. Analytics run only if
        you opt in, and we use a privacy-friendly, cookieless analytics service. Full details are in
        our <Link href="/cookie-policy">Cookie Policy</Link>.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    body: (
      <>
        <p>
          We do not sell personal data. We share it only with Data Processors that help us run this
          website, each bound by a written contract:
        </p>
        <ul>
          <li>
            <strong>Hosting and storage:</strong> <Placeholder>hosting provider</Placeholder>
          </li>
          <li>
            <strong>Email delivery:</strong> <Placeholder>email provider, e.g. Resend</Placeholder>
          </li>
          <li>
            <strong>Bot protection:</strong> Cloudflare Turnstile, which checks that form
            submissions come from a person.
          </li>
          <li>
            <strong>Analytics (only with consent):</strong>{" "}
            <Placeholder>analytics provider</Placeholder>
          </li>
          <li>
            <strong>Maps (only if you click &ldquo;Load map&rdquo;):</strong> Google, which receives
            your IP address when the map loads.
          </li>
        </ul>
        <p>We may also disclose data where required by law, a court, or a regulator.</p>
      </>
    ),
  },
  {
    id: "cross-border",
    title: "Transfers outside India",
    body: (
      <>
        <p>
          Our website data is stored in{" "}
          <Placeholder>hosting region, recommended: India</Placeholder>. Some processors (for
          example email delivery and bot protection) may process data outside India. We transfer
          data only to countries not restricted by the Central Government under section 16 of the
          Act, and only under contracts that require equivalent protection.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <table>
          <thead>
            <tr>
              <th scope="col">Record</th>
              <th scope="col">Kept for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enquiries</td>
              <td>{years(retentionDays.enquiry)} from submission</td>
            </tr>
            <tr>
              <td>Newsletter signups</td>
              <td>{years(retentionDays.newsletter)}, or until you unsubscribe if sooner</td>
            </tr>
            <tr>
              <td>Careers applications and CVs</td>
              <td>{years(retentionDays.application)} from submission, unless you join us</td>
            </tr>
            <tr>
              <td>Data rights requests</td>
              <td>{years(retentionDays.dataRights)}, as evidence that we handled the request</td>
            </tr>
            <tr>
              <td>Consent records</td>
              <td>{years(retentionDays.consentLog)}</td>
            </tr>
          </tbody>
        </table>
        <p>
          An automated job deletes records, and any attached files, when their period ends. If an
          enquiry becomes a client engagement, the engagement terms govern retention from then on.
          We erase data earlier if you ask and no law requires us to keep it.
        </p>
      </>
    ),
  },
  {
    id: "security-safeguards",
    title: "How we protect it",
    body: (
      <ul>
        <li>
          Encryption in transit (HTTPS only) and at rest, with separate field-level encryption for
          email addresses and phone numbers.
        </li>
        <li>
          Uploaded CVs stored encrypted, outside the public website, under random file names, and
          opened only through short-lived signed links.
        </li>
        <li>
          Access limited to authorised staff, with security and audit logs. Personal data is masked
          in application logs.
        </li>
        <li>Bot protection, rate limiting and strict browser security policies on every page.</li>
        <li>A documented incident response plan, tested periodically.</li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights as a Data Principal",
    body: (
      <>
        <p>Under the Act you can:</p>
        <ul>
          <li>
            obtain a summary of your personal data we process and the processing activities, and the
            identities of those we have shared it with;
          </li>
          <li>have your personal data corrected, completed, updated or erased;</li>
          <li>have a grievance about our handling of your data redressed;</li>
          <li>
            nominate another person to exercise your rights in the event of your death or
            incapacity;
          </li>
          <li>withdraw consent at any time.</li>
        </ul>
        <p>
          Use our <Link href="/data-rights">data rights request form</Link>. You will receive a
          reference number and an acknowledgement by email. We will verify your identity before
          acting and respond within {grievanceOfficer.responseDays} days.{" "}
          <span className="font-mono text-xs text-accent">[REVIEW: legal] confirm timeline</span>
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children's data",
    body: (
      <p>
        This website is not directed at children and we do not knowingly collect personal data of
        anyone under 18. If we learn that we have, we will delete it. Where we need to process a
        child&rsquo;s data, we will first obtain verifiable consent from a parent or lawful guardian
        as the Act and Rules require.
      </p>
    ),
  },
  {
    id: "breach",
    title: "If there is a data breach",
    body: (
      <p>
        If a personal data breach affects you, we will inform you without delay, in plain language,
        describing what happened, the likely consequences, what we are doing about it and what you
        can do. We will also inform the Data Protection Board of India as the Rules require.
      </p>
    ),
  },
  {
    id: "grievance-officer",
    title: "Grievance Officer",
    body: (
      <>
        <p>For questions or complaints about how we handle your personal data, contact:</p>
        <address className="not-italic">
          <strong>{grievanceOfficer.name}</strong>
          <br />
          {grievanceOfficer.designation}
          <br />
          Email: {grievanceOfficer.email}
          <br />
          {grievanceOfficer.address}
        </address>
        <p>
          We will respond within {grievanceOfficer.responseDays} days of receiving your grievance.
        </p>
      </>
    ),
  },
  {
    id: "board",
    title: "Complaints to the Data Protection Board",
    body: (
      <p>
        If you are not satisfied with our response, or we do not respond within the stated time, you
        may complain to the Data Protection Board of India after using our grievance process.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will update this policy when our practices or the law change. The &ldquo;Last
        updated&rdquo; date and version at the top will change. If a change affects what you have
        consented to, we will ask for your consent again.
      </p>
    ),
  },
];

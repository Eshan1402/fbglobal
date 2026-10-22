// DPDP service line. [REVIEW: client] Confirm FinBridge offers these services before launch;
// the list is a proposal that extends Risk Advisory and Information Technology.

/** Key dates. Edit here only; the hub timeline and homepage band read from this list. */
export const dpdpDates = {
  asOf: "2026-10-22", // "as of the date of publishing"
  items: [
    {
      date: "2023-08-11",
      title: "DPDP Act, 2023 enacted",
      body: "The Digital Personal Data Protection Act receives assent.",
    },
    {
      date: "2025-11-13",
      title: "DPDP Rules, 2025 notified",
      body: "Data Protection Board provisions take effect.",
    },
    {
      date: "2026-11-13",
      title: "Consent Managers go live",
      body: "The Consent Manager framework becomes operational.",
    },
    {
      date: "2027-05-13",
      title: "Core obligations apply",
      body: "Notices, consent, security safeguards, breach intimation, Data Principal rights and Significant Data Fiduciary duties.",
    },
  ],
  penaltyNote: "Penalties under the Act can reach ₹250 crore per instance.",
} as const;

export const dpdpApproach = [
  { title: "Assess", body: "Classify your role, map what personal data you hold, and measure the gaps against the Act and Rules." },
  { title: "Design", body: "Notices, consent flows, retention rules and rights workflows, written for how your organisation actually works." },
  { title: "Implement", body: "Put the controls in place with your teams and vendors: contracts, safeguards, logs and training." },
  { title: "Monitor", body: "Periodic reviews, audits and reporting so you stay compliant as the business and the rules change." },
] as const;

export const dpdpAudience = [
  "Companies and groups",
  "NBFCs",
  "Hospitals and clinics",
  "Schools and colleges",
  "E-commerce",
  "SaaS and technology",
  "CA and professional firms",
] as const;

export type DpdpService = {
  slug: string;
  navTitle: string;
  title: string;
  tagline: string;
  summary: string;
  offerings: { title: string; detail?: string }[];
  audience: string[];
  related: string[];
  links?: { href: string; label: string }[];
};

export const dpdpServices: DpdpService[] = [
  {
    slug: "readiness-assessment",
    navTitle: "Readiness & Gap Assessment",
    title: "DPDP Readiness & Gap Assessment",
    tagline: "Know exactly where you stand.",
    summary:
      "A structured assessment of your obligations under the DPDP Act and Rules, ending in a ranked plan your board can act on.",
    offerings: [
      { title: "Role classification", detail: "Data Fiduciary or Data Processor, and your exposure to Significant Data Fiduciary status." },
      { title: "Gap analysis", detail: "Your current practices measured against the Act and the DPDP Rules, 2025." },
      { title: "Risk-ranked remediation roadmap", detail: "What to fix first, who owns it, and by when." },
      { title: "Board-level report", detail: "A concise report for directors on exposure, priorities and budget." },
    ],
    audience: ["Organisations starting their DPDP programme", "Boards that need an independent view of exposure"],
    related: ["data-mapping", "dpo-services"],
  },
  {
    slug: "data-mapping",
    navTitle: "Data Discovery & Mapping",
    title: "Data Discovery & Mapping",
    tagline: "You can't protect what you can't see.",
    summary:
      "A complete inventory of the personal data you hold, where it flows and why, which is the foundation for every other obligation.",
    offerings: [
      { title: "Personal data inventory" },
      { title: "Data flow mapping", detail: "Across systems, teams, vendors and borders." },
      { title: "Purpose and lawful-basis register" },
      { title: "Retention schedule" },
      { title: "Third-party and processor register" },
    ],
    audience: ["Organisations with data spread across many systems or vendors"],
    related: ["readiness-assessment", "consent-management"],
  },
  {
    slug: "consent-management",
    navTitle: "Consent & Privacy Notice Framework",
    title: "Consent & Privacy Notice Framework",
    tagline: "Consent that stands up to scrutiny.",
    summary:
      "Notices people can understand and consent records you can prove, across your website, apps, forms and offline channels.",
    offerings: [
      { title: "Plain-language privacy notices" },
      { title: "Consent capture and withdrawal flows", detail: "Withdrawal as easy as giving consent." },
      { title: "Consent logs" },
      { title: "Cookie consent" },
      { title: "Verifiable parental consent for children's data" },
      { title: "Consent Manager readiness" },
    ],
    audience: ["Consumer-facing businesses", "Schools, hospitals and platforms that process children's data"],
    related: ["data-mapping", "rights-grievance"],
  },
  {
    slug: "rights-grievance",
    navTitle: "Data Principal Rights & Grievance Setup",
    title: "Data Principal Rights & Grievance Setup",
    tagline: "Respond to every request, on time.",
    summary:
      "Workflows that let you receive, verify, track and answer Data Principal requests and grievances within the required timelines.",
    offerings: [
      { title: "Access, correction, erasure and nomination workflows" },
      { title: "Grievance redressal mechanism" },
      { title: "Response SLAs" },
      { title: "Request tracking" },
    ],
    audience: ["Organisations with large customer or employee bases"],
    related: ["consent-management", "dpo-services"],
  },
  {
    slug: "breach-response",
    navTitle: "Breach Response & Security Safeguards",
    title: "Breach Response & Security Safeguards",
    tagline: "Prepared before it happens.",
    summary:
      "Reasonable security safeguards and a tested plan for detecting, containing and reporting a personal data breach.",
    offerings: [
      { title: "Reasonable security safeguards", detail: "Encryption, masking, access control and logging." },
      { title: "Incident response plan" },
      { title: "Intimation templates", detail: "For the Data Protection Board and affected Data Principals." },
      { title: "Tabletop drills" },
      { title: "Vulnerability assessment and penetration testing (VAPT)" },
    ],
    audience: ["Organisations holding sensitive or large volumes of personal data"],
    related: ["dpo-services", "readiness-assessment"],
    links: [
      { href: "/services/information-technology", label: "Information Technology services" },
      { href: "/services/risk-advisory", label: "Risk Advisory" },
    ],
  },
  {
    slug: "dpo-services",
    navTitle: "DPO-as-a-Service & Ongoing Compliance",
    title: "DPO-as-a-Service & Ongoing Compliance",
    tagline: "A privacy function without the headcount.",
    summary:
      "Outsourced privacy officer support and a regular compliance cycle, so obligations are met month after month.",
    offerings: [
      { title: "Outsourced DPO and privacy officer support" },
      { title: "Periodic audits" },
      { title: "DPIA support for Significant Data Fiduciaries" },
      { title: "Processor contract (DPA) reviews" },
      { title: "Quarterly compliance reporting" },
    ],
    audience: ["Mid-sized organisations without an in-house privacy team", "Significant Data Fiduciaries"],
    related: ["rights-grievance", "breach-response"],
  },
  {
    slug: "training",
    navTitle: "DPDP Training & Awareness",
    title: "DPDP Training & Awareness",
    tagline: "Make privacy everyone's job.",
    summary: "Training that matches what each role actually does with personal data.",
    offerings: [
      { title: "Role-based staff training" },
      { title: "Leadership briefings" },
      { title: "Awareness material" },
    ],
    audience: ["All organisations processing personal data"],
    related: ["dpo-services", "consent-management"],
  },
];

export const getDpdpService = (slug: string) => dpdpServices.find((s) => s.slug === slug);

/** [REVIEW: legal] Every answer must be checked by a lawyer or CA before launch. */
export const dpdpFaq = [
  {
    q: "Who is a Data Fiduciary?",
    a: "Any person or organisation that, alone or with others, decides the purpose and means of processing personal data. If you decide why and how customer, employee or patient data is used, you are a Data Fiduciary.",
  },
  {
    q: "What is a Significant Data Fiduciary?",
    a: "A Data Fiduciary, or class of them, that the Central Government notifies based on factors such as the volume and sensitivity of data processed and the risk to individuals. Significant Data Fiduciaries carry extra duties, including appointing a Data Protection Officer based in India, an independent data auditor, and periodic Data Protection Impact Assessments.",
  },
  {
    q: "What counts as valid consent?",
    a: "Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the data needed for the stated purpose. It must follow a clear notice, and withdrawing it must be as easy as giving it.",
  },
  {
    q: "What happens if there's a data breach?",
    a: "You must inform the Data Protection Board and each affected individual. Under the DPDP Rules, 2025, affected individuals are informed without delay and the Board receives a detailed report within 72 hours. Failing to take reasonable security safeguards can attract a penalty of up to ₹250 crore.",
  },
  {
    q: "Do small businesses need to comply?",
    a: "Yes. The Act applies to any organisation processing digital personal data of individuals in India, regardless of size. The Government may exempt certain classes, such as notified startups, from some provisions, but the baseline obligations still apply.",
  },
] as const;

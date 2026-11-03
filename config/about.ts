// "Who We Are" content, from the client's "FBA Our Story" document (Nov 2026).
export const about = {
  story: {
    tagline: "Where sound businesses find their true standing.",
    headline: "Built to bridge the gap between performance and perception.",
  },
  purpose:
    "To help Indian businesses grow with confidence, by bringing finance, law and technology together in one trusted advisory partnership.",
  intro:
    "FinBridge Advisors is a multidisciplinary professional services firm based in Delhi NCR, bringing finance, law and technology together for businesses across India.",
  whoWeAre: [
    "FinBridge Advisors is a multidisciplinary professional services firm based in Delhi NCR. Our people include Chartered Accountants, Company Secretaries, Advocates, management consultants, software engineers, technology specialists and cyber security professionals. They bring deep experience in their own fields and work as one integrated team.",
    "We serve start-ups, MSMEs and large enterprises across India. Every engagement rests on the same idea: business decisions are rarely only financial, only legal or only technical. That is why our advice isn't split that way either.",
  ],
  foundation:
    "We were built on a clear belief. A business deserves one advisor who sees all of it, not a separate consultant for every challenge. That belief shapes how we hire, how we organise our teams and how we serve our clients.",
  principles: [
    {
      title: "Integrity",
      body: "Independent, objective advice that puts the client's long-term interest first.",
    },
    {
      title: "Excellence",
      body: "High professional standards, rigorous quality review and attention to detail.",
    },
    {
      title: "Integration",
      body: "Finance, law and technology delivered as one coordinated solution.",
    },
    {
      title: "Partnership",
      body: "Relationships that last through every stage of a client's growth.",
    },
  ],
  lifecycle: [
    { title: "Establish", body: "Incorporation, business structuring, registrations and setup" },
    { title: "Operate", body: "Bookkeeping, accounting, MIS, payroll and regulatory compliance" },
    {
      title: "Assure",
      body: "Statutory, internal and specialised audits; tax advisory and representation",
    },
    {
      title: "Finance",
      body: "Debt and equity funding, credit rating advisory, government subsidies and incentives",
    },
    { title: "Transform", body: "M&A, restructuring, listing readiness and growth strategy" },
    {
      title: "Secure",
      body: "Data privacy and DPDP Act compliance, cyber security, ISO readiness and AI-led automation",
    },
  ],
  commitment:
    "Our name reflects our role. We bridge where a business stands today and where it can go next. Whether a client is starting out, scaling up or adapting to new regulation and technology, FinBridge offers a single trusted partner for its financial, legal and technology needs.",
  visionMission: {
    tagline: "Bridging ambition and achievement.",
    vision:
      "To be the most trusted advisory partner for India's growing enterprises, known for integrity, depth of expertise and results that last.",
    mission:
      "To bring finance, law and technology together for every client and give advice that is insightful, rigorous and ready to act on. We combine deep sector knowledge with a practical, hands-on approach, and we build partnerships that outlast any single mandate.",
    goal: "To turn insight into lasting enterprise value. We help businesses build strong foundations, access the right capital, stay compliant and secure, and compete with confidence at every scale, in India and beyond.",
  },
  values: {
    tagline: "What we stand for, on every mandate.",
    brief:
      "Our values aren't framed on a wall. They are at work every day, in the businesses we structure, the numbers we stand behind, the contracts we draft and the data we protect.",
    items: [
      {
        title: "Integrity",
        body: "We give independent, objective advice and report the facts as they are, even when they are not what anyone hoped to hear.",
      },
      {
        title: "Confidentiality",
        body: "Client information is handled with the highest discretion and shared only with the professionals working on the engagement.",
      },
      {
        title: "Excellence",
        body: "We hold every analysis, document and interaction to rigorous professional standards.",
      },
      {
        title: "Client First",
        body: "Our advice is shaped by each client's business, objectives and context, never by templates.",
      },
      {
        title: "Innovation",
        body: "We pair current regulatory knowledge and modern technology with seasoned professional judgement.",
      },
      {
        title: "Accountability",
        body: "We stand behind our advice and stay engaged until the intended outcome is delivered.",
      },
    ],
  },
  /** The disciplines named in "Who we are" (used on Join Us and the home page). */
  disciplines: [
    "Chartered Accountants",
    "Company Secretaries",
    "Advocates",
    "Management consultants",
    "Software engineers",
    "Technology specialists",
    "Cyber security professionals",
  ],
} as const;

export const leadership = {
  tagline: "Seasoned minds on every mandate.",
  brief:
    "A senior professional leads every FinBridge engagement, from the first conversation to the final outcome. Our leadership brings decades of combined experience across chartered accountancy, corporate law, banking, credit analysis and technology.",
};

/** Leadership profiles, shown on /about/team. Empty = page and nav item hidden. */
export const team: {
  name: string;
  credentials: string;
  bio: string[];
  roles?: string[];
  image?: string; // [PLACEHOLDER: portrait photos]
}[] = [
  {
    name: "CA Anuruddh Tiwari",
    credentials: "LL.B., B.Com (H), ACA, DISA, FAFD, AML Specialist, BRSR, PF&GA, DPCAC (ICAI)",
    bio: [
      "Anuruddh Tiwari is a Chartered Accountant and law graduate with more than 30 years of experience in audit, taxation, banking and regulatory advisory. He began his career at Ernst & Young. He has since led statutory, concurrent and bank audits and specialised monitoring assignments, including large corporate engagements with credit exposure of over ₹5,000 crore.",
      "At FinBridge, he leads quality review, risk advisory and the data privacy (DPDP) practice, and he advises MSMEs and start-ups on funding, scaling and growth.",
      "Trained in leadership at the Indian School of Business (ISB), he is a recognised voice on specialised monitoring, bank audits, risk advisory, data privacy and quality review. He speaks regularly at professional forums and helps MSMEs and start-ups grow with confidence.",
    ],
    roles: [
      "Co-opted Member, Committee on Members in Practice, NIRC of ICAI (2026-27)",
      "Special Invitee, Committee on MSME & Start-up, ICAI (2025-26)",
      "Co-opted Member, Committee on MSME & Start-up, NIRC of ICAI (2025-26)",
      "President, Global Entrepreneurs & Professionals Association (GEPA)",
    ],
  },
  {
    name: "CA Krishna Kumar Mittal",
    credentials: "FCA, Certified DPDPA Compliance Professional",
    bio: [
      "Krishna Kumar Mittal is a Fellow Chartered Accountant with more than 15 years of experience in valuation, audit, taxation, financial reporting and technology advisory. His practice covers business valuation, M&A, consolidation of listed companies, bank and NBFC due diligence, IFRS convergence and GST advisory. He leads information systems, ISO 27001 and data privacy audits, and is a Special Invitee to ICAI's Insolvency and Valuation Committee (2025-26).",
    ],
  },
  {
    name: "Dr. G. Sudhakar",
    credentials: "ISO/IEC 27001 Lead Auditor, PCI DSS Implementer",
    bio: [
      "Dr. G. Sudhakar is a cybersecurity and Governance, Risk & Compliance (GRC) professional and a leader at MATAYO AI Solutions Pvt. Ltd. His expertise spans ISO/IEC 27001, SOC 2, PCI DSS, GDPR and India's DPDP Act. He specialises in privacy gap assessments, data discovery and mapping, third-party risk management, security controls and audit readiness. He translates complex regulation into practical, business-ready compliance programmes that protect organisations and build lasting trust.",
    ],
  },
];

/** Real, verified statistics only. Empty = stats block hidden. [PLACEHOLDER: verified firm statistics] */
export const stats: { value: number; suffix?: string; label: string }[] = [];

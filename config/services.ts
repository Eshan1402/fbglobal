// Service content. Practices and service lists from the client's "FBA Our Story" document (Nov 2026).
// Only services with a written-up page appear in `services`; every other service is listed by name
// under its practice (`pillar.items`) until its page content is supplied. [PLACEHOLDER: service pages]

import { site } from "./site";

export type PillarId =
  | "credit-capital"
  | "assurance-risk"
  | "tax-regulatory"
  | "business-solutions"
  | "technology-trust";

/** A listed service: a name, or a name with an external link (e.g. Data Protection on DPDP Edge). */
export type PillarItem = string | { title: string; href: string };

export type Pillar = {
  id: PillarId;
  number: string;
  title: string;
  summary: string;
  items: PillarItem[];
  core?: boolean;
};

export type Service = {
  slug: string;
  pillar: PillarId;
  title: string;
  short: string;
  summary: string;
  overview: string[];
  offerings: { title: string; detail?: string }[];
  audience: string[];
  related: string[];
};

export const expertise = {
  headline: "Expertise for every stage of your growth",
  tagline: "Rated. Funded. Listed. Compliant. Protected.",
  intro:
    "From incorporation to listing, FinBridge is one partner across finance, law and technology. Our Chartered Accountants, Company Secretaries, advocates and technology specialists read your business the way lenders, rating agencies and regulators do. That's why the enterprises we serve borrow better, raise capital with confidence and grow without compliance surprises.",
} as const;

// [REVIEW: client] The one-line practice summaries are ours; the document lists services only.
export const pillars: Pillar[] = [
  {
    id: "credit-capital",
    number: "01",
    title: "Credit & Capital Markets",
    summary:
      "Ratings, listings and every kind of funding. The work we are known for, from choosing a rating agency to preparing for a public issue.",
    core: true,
    items: [
      "Credit Rating Advisory",
      "ESG Rating Readiness",
      "SME IPO Advisory",
      "Main Board IPO Advisory",
      "IPO Monitoring Advisory",
      "Listed Company Compliance",
      "Bonds & Debt Capital Markets",
      "Working Capital Solutions",
      "Project Finance & Term Loans",
      "Green & Sustainable Finance",
      "Smart Refinancing & Loan Takeover",
      "Equity & Venture Capital",
      "Government-Backed Finance",
      "Stressed Asset Resolution",
    ],
  },
  {
    id: "assurance-risk",
    number: "02",
    title: "Assurance, Risk & ESG",
    summary:
      "Audits, controls, risk management and ESG reporting that stand up to lenders and boards.",
    items: [
      "Statutory & Tax Audit",
      "Risk-Based Internal Audit",
      "Process Audit & Optimisation",
      "IS Audit (Information Systems Audit)",
      "Lender Monitoring & End-Use Verification",
      "Forensic Audit & Fraud Investigation",
      "Transaction Due Diligence",
      "Certifications & Attestation",
      "Internal Financial Controls",
      "Enterprise Risk Management",
      "Governance & Board Effectiveness",
      "AML/KYC & Compliance Reviews",
      "ESG & BRSR Reporting",
    ],
  },
  {
    id: "tax-regulatory",
    number: "03",
    title: "Tax & Regulatory",
    summary:
      "Direct and indirect tax, corporate secretarial work and regulatory compliance, with representation when it matters.",
    items: [
      "Direct Tax Advisory, Litigation & Representation",
      "GST Compliance, Advisory & Litigation",
      "Customs & Foreign Trade",
      "Transfer Pricing",
      "International Tax & NRI Services",
      "Corporate Secretarial Services",
      "Corporate Changes & Closures",
      "FEMA & RBI Compliance",
      "SEBI Compliance",
      "Labour Law & Payroll Compliance",
      "Legal Support",
    ],
  },
  {
    id: "business-solutions",
    number: "04",
    title: "Business Solutions",
    summary:
      "Setup, finance operations, valuation, transactions and growth strategy, from first registration to expansion.",
    items: [
      "Business Setup & Incorporation",
      "Start-up Launchpad",
      "India Entry Services",
      "Accounting & Bookkeeping",
      "Payroll Management",
      "Virtual CFO",
      "MIS & Performance Dashboards",
      "Business Valuation",
      "Mergers & Acquisitions",
      "Corporate Restructuring",
      "Family Business & Succession",
      "Strategy & Business Planning",
      "Cost & Profitability Improvement",
      "Working Capital Optimisation",
      "Government Incentives & Subsidies",
      "Global Expansion",
      "MSME Growth Advisory",
    ],
  },
  {
    id: "technology-trust",
    number: "05",
    title: "Technology & Digital Trust",
    summary:
      "IT governance, cyber security, automation and AI, so your systems are as sound as your numbers.",
    items: [
      "IT Governance & Controls",
      "ERP & Application Controls Review",
      "Accounting Software Audit Trail",
      "Cyber Security Assessment",
      "Incident Response & CERT-In Compliance",
      "ISO Certification Readiness",
      "ERP Selection & Implementation",
      "Finance Automation & RPA",
      "AI Adoption & Governance",
      "Data Analytics & Dashboards",
      "Digital Transformation",
      { title: "Data Protection", href: site.dpdpEdge },
    ],
  },
];

export const process = [
  {
    title: "Understand",
    body: "We study how your business earns, spends and borrows before we form a view.",
  },
  {
    title: "Evaluate",
    body: "A detailed financial evaluation against the standards your lenders, rating agency or regulator apply.",
  },
  {
    title: "Strategise",
    body: "A plan with clear priorities: what to fix, what to present, and in which order.",
  },
  {
    title: "Deliver",
    body: "We see it through to the report, the listing or the filing, and stay on for monitoring.",
  },
] as const;

export const services: Service[] = [
  {
    slug: "credit-rating-advisory",
    pillar: "credit-capital",
    title: "Credit Rating Advisory",
    short: "Prepare for, obtain and improve your credit rating.",
    summary:
      "We guide you through the rating process so that your rating reflects the real strength of the business, and your borrowing terms follow.",
    overview: [
      "A credit rating shapes what you pay for debt and who will lend to you. The agencies assess what they are shown. Our job is to make sure the full picture of your business is presented clearly and accurately.",
      "We analyse your operations and financials the way a rating analyst would, identify what is holding the rating back, and help you address it before and during the rating exercise.",
    ],
    offerings: [
      {
        title: "Rating readiness review",
        detail:
          "A detailed financial evaluation of the business from a rating analyst's point of view.",
      },
      {
        title: "Choosing a Credit Rating Agency",
        detail: "Guidance on selecting the agency that suits your instrument and sector.",
      },
      {
        title: "Process management",
        detail:
          "Information requests, management meetings and follow-ups, through to completion of the rating report.",
      },
      {
        title: "Rating improvement",
        detail: "Strategies to strengthen your credit standing and the factors agencies weigh.",
      },
      {
        title: "Ongoing monitoring",
        detail: "Support through surveillance reviews so the rating holds.",
      },
    ],
    audience: [
      "Companies borrowing from banks where the rating affects interest rates and limits",
      "Issuers of bonds, NCDs or commercial paper",
      "Businesses whose rating has been downgraded or placed on watch",
    ],
    related: ["sme-ipo-advisory", "main-board-ipo-advisory"],
  },
  {
    slug: "sme-ipo-advisory",
    pillar: "credit-capital",
    title: "SME IPO Advisory",
    short: "Take a small or medium enterprise from private to listed.",
    summary:
      "Advisory for small and medium enterprises moving from private to public through an SME IPO.",
    overview: [
      "An SME listing gives a growing business access to public capital and visibility, with obligations that need planning.",
      "We support the move from strategy through to investor relations after listing.",
    ],
    offerings: [
      { title: "Strategic planning for the listing" },
      { title: "Regulatory compliance" },
      { title: "Valuation" },
      { title: "Investor relations" },
    ],
    audience: ["Small and medium enterprises considering an SME platform listing"],
    related: ["main-board-ipo-advisory", "credit-rating-advisory"],
  },
  {
    slug: "main-board-ipo-advisory",
    pillar: "credit-capital",
    title: "Main Board IPO Advisory",
    short: "From pre-listing preparation to post-listing compliance on BSE and NSE.",
    summary:
      "Advisory for IPOs and FPOs on the main boards of BSE and NSE, from pre-listing preparation through post-listing compliance.",
    overview: [
      "Listing on a main board changes how a company is governed, reported and scrutinised. Preparation starts well before the offer document.",
      "We help you get the business, the numbers and the governance ready, and we stay on after listing for the compliance that follows.",
    ],
    offerings: [
      { title: "IPO readiness and pre-listing preparation" },
      { title: "Support for IPOs and FPOs on BSE and NSE" },
      { title: "Post-listing compliance support" },
    ],
    audience: [
      "Companies planning a main board IPO",
      "Listed companies planning a follow-on offer",
    ],
    related: ["sme-ipo-advisory", "credit-rating-advisory"],
  },
];

export const servicesByPillar = (id: PillarId) => services.filter((s) => s.pillar === id);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getPillar = (id: PillarId) => pillars.find((p) => p.id === id)!;
export const serviceCount = pillars.reduce((n, p) => n + p.items.length, 0);

/** Where a listed service links: its own page if it has one, the external site, or its practice section. */
export function itemLink(item: PillarItem, pillar: PillarId) {
  if (typeof item !== "string") return { title: item.title, href: item.href, external: true };
  const page = services.find((s) => s.title === item);
  return {
    title: item,
    href: page ? `/services/${page.slug}` : `/services#pillar-${pillar}`,
    external: false,
  };
}

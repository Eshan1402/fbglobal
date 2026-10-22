// Service content. Sourced from fbglobal.in (Oct 2026) pending finbridge-website-brief.md.
// [REVIEW: client] The four-pillar grouping is a proposal; the brief defines the final pillars.

export type PillarId = "credit-capital" | "assurance-risk" | "tax-corporate" | "operations-technology";

export type Pillar = {
  id: PillarId;
  number: string;
  title: string;
  summary: string;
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

export const pillars: Pillar[] = [
  {
    id: "credit-capital",
    number: "01",
    title: "Credit & Capital Markets",
    summary:
      "Rating advisory, fund raising and listings. The work we are known for, from choosing a rating agency to preparing for a public issue.",
    core: true,
  },
  {
    id: "assurance-risk",
    number: "02",
    title: "Assurance & Risk",
    summary: "Audits, internal controls and enterprise risk, performed to ICAI standards.",
  },
  {
    id: "tax-corporate",
    number: "03",
    title: "Tax & Corporate Advisory",
    summary: "Direct and indirect tax, valuations, due diligence and transactions.",
  },
  {
    id: "operations-technology",
    number: "04",
    title: "Outsourcing & Technology",
    summary: "Accounting, payroll and compliance support, with IT security and audit.",
  },
];

export const process = [
  { title: "Understand", body: "We study how your business earns, spends and borrows before we form a view." },
  { title: "Evaluate", body: "A detailed financial evaluation against the standards your lenders, rating agency or regulator apply." },
  { title: "Strategise", body: "A plan with clear priorities: what to fix, what to present, and in which order." },
  { title: "Deliver", body: "We see it through to the report, the listing or the filing, and stay on for monitoring." },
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
      { title: "Rating readiness review", detail: "A detailed financial evaluation of the business from a rating analyst's point of view." },
      { title: "Choosing a Credit Rating Agency", detail: "Guidance on selecting the agency that suits your instrument and sector." },
      { title: "Process management", detail: "Information requests, management meetings and follow-ups, through to completion of the rating report." },
      { title: "Rating improvement", detail: "Strategies to strengthen your credit standing and the factors agencies weigh." },
      { title: "Ongoing monitoring", detail: "Support through surveillance reviews so the rating holds." },
    ],
    audience: [
      "Companies borrowing from banks where the rating affects interest rates and limits",
      "Issuers of bonds, NCDs or commercial paper",
      "Businesses whose rating has been downgraded or placed on watch",
    ],
    related: ["resolution-plan-rating-advisory", "fund-raising-advisory", "risk-advisory"],
  },
  {
    slug: "resolution-plan-rating-advisory",
    pillar: "credit-capital",
    title: "Resolution Plan Rating Advisory",
    short: "Independent assessment of resolution plans under insolvency.",
    summary:
      "Independent assessment and guidance to develop and strengthen resolution plans for corporate debtors in insolvency.",
    overview: [
      "Resolution plans for corporate debtors are evaluated and rated before creditors decide on them. A well-structured plan stands a better chance of approval.",
      "We assess the plan independently and advise on how to improve its structure, feasibility and presentation.",
    ],
    offerings: [
      { title: "Independent plan assessment" },
      { title: "Guidance on plan structure and feasibility" },
      { title: "Support through the rating of the resolution plan" },
    ],
    audience: ["Resolution applicants", "Resolution professionals", "Committees of creditors seeking an independent view"],
    related: ["credit-rating-advisory", "corporate-advisory", "fund-raising-advisory"],
  },
  {
    slug: "fund-raising-advisory",
    pillar: "credit-capital",
    title: "Fund Raising Advisory",
    short: "Raise debt or equity on the right terms and on schedule.",
    summary:
      "We bring market knowledge to valuation, deal structure and due diligence, and keep your fund raise on schedule.",
    overview: [
      "Raising capital is a project with many moving parts: a credible valuation, a structure that suits both sides, and diligence that will not stall at the last stage.",
      "We manage those parts so that you can keep running the business while the raise progresses.",
    ],
    offerings: [
      { title: "Valuation" },
      { title: "Deal structuring" },
      { title: "Due diligence support" },
      { title: "Process management to keep the raise on schedule" },
    ],
    audience: ["Growing companies raising debt or equity", "Promoters planning a capital restructure"],
    related: ["credit-rating-advisory", "main-board-ipo-advisory", "corporate-advisory"],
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
    audience: ["Companies planning a main board IPO", "Listed companies planning a follow-on offer"],
    related: ["sme-ipo-advisory", "fund-raising-advisory", "assurance"],
  },
  {
    slug: "sme-ipo-advisory",
    pillar: "credit-capital",
    title: "SME IPO Advisory",
    short: "Take a small or medium enterprise from private to listed.",
    summary: "Advisory for small and medium enterprises moving from private to public through an SME IPO.",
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
    related: ["main-board-ipo-advisory", "fund-raising-advisory", "outsourcing"],
  },
  {
    slug: "assurance",
    pillar: "assurance-risk",
    title: "Assurance",
    short: "Audits and accounting opinions performed to ICAI standards.",
    summary:
      "Audits, investigations and accounting conversions performed under ICAI standards, with close attention to internal controls.",
    overview: [
      "Assurance work is only useful if it is independent and rigorous. We perform it to the standards issued by the Institute of Chartered Accountants of India.",
    ],
    offerings: [
      { title: "Statutory audits" },
      { title: "Special audits and investigations" },
      { title: "Special audits of entities and projects funded by multilateral lending agencies" },
      { title: "Tax and GST audits" },
      { title: "Opinions on accounting and auditing matters" },
      { title: "Conversion of financial statements to IFRS and Ind AS" },
    ],
    audience: ["Companies requiring statutory or special audits", "Projects funded by multilateral agencies"],
    related: ["risk-advisory", "tax-advisory", "main-board-ipo-advisory"],
  },
  {
    slug: "risk-advisory",
    pillar: "assurance-risk",
    title: "Risk Advisory",
    short: "Internal controls, governance and enterprise risk.",
    summary: "Controls, governance and risk management that hold up to auditors, lenders and boards.",
    overview: [
      "Weak controls show up in audit findings, rating reports and, eventually, losses. We help you design controls that work in practice and test that they do.",
    ],
    offerings: [
      { title: "Internal control review" },
      { title: "Corporate governance" },
      { title: "Risk assessment" },
      { title: "Internal Financial Controls (IFC)", detail: "Design, implementation support and testing." },
      { title: "SOX compliance" },
      { title: "Forensic reviews" },
      { title: "Design and review of SOPs and accounting manuals" },
      { title: "Enterprise Risk Management (ERM)" },
      { title: "Diagnostic reviews" },
      { title: "Business process documentation" },
      { title: "Cyber security" },
    ],
    audience: ["Boards and audit committees", "Companies preparing for listing or a rating", "Organisations after a control failure"],
    related: ["assurance", "information-technology", "credit-rating-advisory"],
  },
  {
    slug: "tax-advisory",
    pillar: "tax-corporate",
    title: "Tax Advisory",
    short: "Direct and indirect tax: compliance, litigation and advice.",
    summary:
      "Compliance, litigation and advisory across direct and indirect tax, for organisations and individuals.",
    overview: [
      "Our tax team brings together chartered accountants and a retired Appellate Tribunal member. [REVIEW: client] Confirm this description before launch.",
    ],
    offerings: [
      { title: "Direct tax", detail: "Compliance, advisory and litigation support." },
      { title: "Indirect tax", detail: "GST compliance, advisory and litigation support." },
    ],
    audience: ["Companies and groups", "Individuals with complex tax positions"],
    related: ["assurance", "corporate-advisory", "outsourcing"],
  },
  {
    slug: "corporate-advisory",
    pillar: "tax-corporate",
    title: "Corporate Advisory",
    short: "Valuations, due diligence and transactions.",
    summary:
      "Objective, plain-language advice for growth decisions: joint ventures, acquisitions, valuations and the work around them.",
    overview: [
      "Growth decisions such as a joint venture or an acquisition depend on sound numbers and a clear view of risk. We provide both, explained plainly.",
    ],
    offerings: [
      { title: "Valuation services" },
      { title: "Due diligence" },
      { title: "Deal structuring" },
      { title: "M&A advisory" },
      { title: "Corporate secretarial services" },
      { title: "Agency for Specialised Monitoring (ASM) for banks" },
      { title: "Sustainability" },
    ],
    audience: ["Companies evaluating acquisitions or joint ventures", "Banks requiring specialised monitoring of borrowers"],
    related: ["fund-raising-advisory", "tax-advisory", "resolution-plan-rating-advisory"],
  },
  {
    slug: "outsourcing",
    pillar: "operations-technology",
    title: "Outsourcing",
    short: "Accounting, payroll and statutory compliance, handled.",
    summary: "Business process outsourcing for finance and compliance work, so your team can focus on the business.",
    overview: [
      "Routine finance and compliance work still has to be right every time. We take it on and keep it current.",
    ],
    offerings: [
      { title: "Registration under various enactments" },
      { title: "Book-keeping and accounting" },
      { title: "Payroll processing" },
      { title: "Statutory compliances" },
      { title: "Preparation of financial statements" },
      { title: "Asset verification and updating of records" },
    ],
    audience: ["Growing companies without a full in-house finance function", "Groups managing many entities"],
    related: ["tax-advisory", "assurance", "sme-ipo-advisory"],
  },
  {
    slug: "information-technology",
    pillar: "operations-technology",
    title: "Information Technology",
    short: "IT audit, cyber security and data analytics.",
    summary: "IT risk, security and audit services, including assessments, forensics and training.",
    overview: [
      "Technology risk is now financial risk. We assess how your systems are secured and controlled, and help close the gaps.",
    ],
    offerings: [
      { title: "Data analytics" },
      { title: "IT security audit, IT risk assessment and GDPR review" },
      { title: "Vulnerability assessment" },
      { title: "Cyber security audit" },
      { title: "Cyber forensic investigation and management services" },
      { title: "ERP functionality and post-implementation review" },
      { title: "Specialised IT and security corporate training" },
    ],
    audience: ["Organisations handling sensitive financial or personal data", "Companies after an ERP implementation"],
    related: ["risk-advisory", "assurance", "outsourcing"],
  },
];

export const servicesByPillar = (id: PillarId) => services.filter((s) => s.pillar === id);
export const getService = (slug: string) => services.find((s) => s.slug === slug);

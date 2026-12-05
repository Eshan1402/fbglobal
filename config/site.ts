// Contact details from the client's "FBA Our Story" document (Nov 2026).
/** Consently cookie-banner widget (loaded in app/layout.tsx). */
export const CONSENTLY_ID = "cookie_87e3bea7";

export const site = {
  name: "FinBridge Advisors",
  shortName: "FinBridge",
  legalName: "FinBridge Advisors",
  tagline: "One partner. Every stage of growth.",
  description:
    "Finance, law and technology advisory for start-ups, MSMEs and large enterprises across India: credit ratings, funding, IPOs, audit, tax, compliance and digital trust.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  contact: {
    email: "info@fbglobal.in",
    phone: "+91 95659 29111",
    phoneHref: "tel:+919565929111",
    whatsappHref: "https://wa.me/919565929111",
    hours: "Monday to Saturday, 10:00 am to 6:30 pm IST",
    /** Head office: used for structured data and the grievance address. */
    address: {
      line1: '"Tapasya", Arun Nagar, Ward No. 14',
      city: "Rewa",
      region: "Madhya Pradesh",
      postalCode: "486001",
      country: "IN",
    },
    mapQuery: "Arun Nagar, Rewa, Madhya Pradesh 486001",
  },
  offices: [
    {
      name: "Head Office",
      lines: ['"Tapasya", Arun Nagar, Ward No. 14', "Rewa, Madhya Pradesh 486001"],
      mapQuery: "Arun Nagar, Rewa, Madhya Pradesh 486001",
    },
    {
      name: "NCR Office",
      lines: ["C-40, 2nd Floor, Ten Tower, Sector 15", "Vasundhara, Ghaziabad, Uttar Pradesh"],
      mapQuery: "Ten Tower, Sector 15, Vasundhara, Ghaziabad, Uttar Pradesh",
    },
  ],
  /** Data protection lives on the sister site. */
  dpdpEdge: "https://www.dpdpedge.com",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/143943784" as string | null },
    { label: "Instagram", href: "https://www.instagram.com/ask_dpdp" as string | null },
    { label: "Facebook", href: null as string | null }, // [PLACEHOLDER: Facebook page URL]
  ],
  bookingUrl: null as string | null, // [PLACEHOLDER: 30-minute call booking link]
  brochure: null as string | null, // [PLACEHOLDER: brochure PDF]
  launchYear: 2026,
} as const;

export const grievanceOfficer = {
  name: "[PLACEHOLDER: Grievance Officer name]",
  designation: "[PLACEHOLDER: designation]",
  email: "[PLACEHOLDER: grievance email]",
  address: `${site.contact.address.line1}, ${site.contact.address.city}, ${site.contact.address.region} ${site.contact.address.postalCode}`,
  responseDays: 30, // [REVIEW: legal] confirm against DPDP Rules, 2025 timelines
} as const;

/** Policy versions are written into every consent record. Bump when the text changes materially. */
export const legalVersions = {
  privacy: {
    version: "1.0",
    lastUpdated: "2026-10-22",
    effectiveFrom: "[PLACEHOLDER: go-live date]",
  },
  cookies: { version: "1.0", lastUpdated: "2026-10-22" },
  terms: { version: "1.0", lastUpdated: "2026-10-22" },
} as const;

/** Retention per record type, in days. The purge job (app/api/cron/purge) enforces these. [REVIEW: legal] */
export const retentionDays = {
  enquiry: 365,
  application: 180,
  dataRights: 3 * 365, // kept as evidence of compliance with the request
  consentLog: 3 * 365,
  newsletter: 2 * 365, // [REVIEW: legal] or until unsubscribed, whichever is sooner
} as const;

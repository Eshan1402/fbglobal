export const site = {
  name: "FinBridge Advisors",
  shortName: "FinBridge",
  legalName: "FinBridge Advisors",
  description:
    "Credit rating and capital markets advisory for medium and large enterprises across India. Based in Rewa, Madhya Pradesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  contact: {
    email: "infofinbridgeadvisors@gmail.com",
    phone: "+91 95559 29111",
    phoneHref: "tel:+919555929111",
    address: {
      line1: "Tapasya, Arun Nagar",
      city: "Rewa",
      region: "Madhya Pradesh",
      postalCode: "486001",
      country: "IN",
    },
    mapQuery: "Arun Nagar, Rewa, Madhya Pradesh 486001",
  },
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
  privacy: { version: "1.0", lastUpdated: "2026-10-22", effectiveFrom: "[PLACEHOLDER: go-live date]" },
  cookies: { version: "1.0", lastUpdated: "2026-10-22" },
  terms: { version: "1.0", lastUpdated: "2026-10-22" },
} as const;

/** Retention per record type, in days. The purge job (app/api/cron/purge) enforces these. [REVIEW: legal] */
export const retentionDays = {
  enquiry: 365,
  application: 180,
  dataRights: 3 * 365, // kept as evidence of compliance with the request
  consentLog: 3 * 365,
} as const;

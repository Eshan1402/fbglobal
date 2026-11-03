// DPDP Act key dates for the home-page band. The DPDP service line itself lives on DPDP Edge (site.dpdpEdge).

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

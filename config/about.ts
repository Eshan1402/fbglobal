// Sourced from fbglobal.in About and Goals pages, tightened. [REVIEW: client] approve wording.
export const about = {
  intro:
    "FinBridge Advisors is a financial and credit rating advisory firm based in Rewa, Madhya Pradesh. We work with medium and large enterprises across India.",
  body: [
    "Our team brings together Chartered Accountants, corporate lawyers, cost management specialists and credit analysts. That mix lets us look at a business the way its lenders, rating agencies and regulators will.",
    "We start by understanding how a client's business actually works, carry out a detailed financial evaluation, and apply what we know of the sector. On rating mandates we help select the Credit Rating Agency, manage the process to the final report, and stay involved for monitoring afterwards.",
    "Clients trust us with sensitive information. We treat confidentiality as part of the work, not a promise on a page.",
  ],
  disciplines: ["Chartered Accountancy", "Corporate Law", "Cost Management", "Credit Analysis"],
  goal: "To give businesses and individuals practical financial insight and strategies that support lasting growth, as a dependable and personal advisory partner.",
  vision: "To be a trusted name in financial advisory, known for integrity and for solutions that make a measurable difference to clients.",
  mission:
    "To deliver advisory work that is perceptive and focused on results, built on sector knowledge, careful analysis and long-term relationships.",
  values: ["Confidentiality", "Integrity", "Rigour", "Long-term relationships"],
} as const;

/** Team members. Empty = /about/team and its nav item are hidden. [PLACEHOLDER: team profiles] */
export const team: { name: string; role: string; bio: string; image?: string }[] = [];

/** Real, verified statistics only. Empty = stats block hidden. [PLACEHOLDER: verified firm statistics] */
export const stats: { value: number; suffix?: string; label: string }[] = [];

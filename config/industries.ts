// Sectors listed on fbglobal.in (Risk Advisory page). [REVIEW: client] confirm these apply firm-wide.
export const industryGroups = [
  {
    title: "Manufacturing & industry",
    items: ["Manufacturing", "Engineering", "Automotive", "Textiles", "Pharma", "FMCG", "Aviation"],
  },
  { title: "Infrastructure & energy", items: ["Infrastructure", "Power generation services"] },
  {
    title: "Financial services",
    items: ["Non-banking financial institutions", "Insurance", "Credit rating agencies"],
  },
  {
    title: "Technology, media & services",
    items: ["Information technology", "ITES", "Media & entertainment", "Trading", "Healthcare", "Non-profit organisations"],
  },
] as const;

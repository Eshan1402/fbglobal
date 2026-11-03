// 301 map from the legacy ASP.NET site. Keys are lower-cased; matching is case-insensitive (see proxy.ts).
export const legacyRedirects: Record<string, string> = {
  "/index.aspx": "/",
  "/default.aspx": "/",
  "/aboutus.aspx": "/about",
  "/goals.aspx": "/about#vision",
  "/contactus.aspx": "/contact",
  "/creditratingadvisory.aspx": "/services/credit-rating-advisory",
  "/resolutionplan.aspx": "/services#pillar-credit-capital",
  "/fundraisingadvisory.aspx": "/services#pillar-credit-capital",
  "/mainboardipo.aspx": "/services/main-board-ipo-advisory",
  "/smeipo.aspx": "/services/sme-ipo-advisory",
  "/assurance.aspx": "/services#pillar-assurance-risk",
  "/riskadvisory.aspx": "/services#pillar-assurance-risk",
  "/taxadvisory.aspx": "/services#pillar-tax-regulatory",
  "/corporateadvisory.aspx": "/services#pillar-business-solutions",
  "/outsourcing.aspx": "/services#pillar-business-solutions",
  "/informationtechnology.aspx": "/services#pillar-technology-trust",
};

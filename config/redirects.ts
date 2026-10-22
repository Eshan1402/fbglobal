// 301 map from the legacy ASP.NET site. Keys are lower-cased; matching is case-insensitive (see proxy.ts).
export const legacyRedirects: Record<string, string> = {
  "/index.aspx": "/",
  "/default.aspx": "/",
  "/aboutus.aspx": "/about",
  "/goals.aspx": "/about#goals",
  "/contactus.aspx": "/contact",
  "/creditratingadvisory.aspx": "/services/credit-rating-advisory",
  "/resolutionplan.aspx": "/services/resolution-plan-rating-advisory",
  "/fundraisingadvisory.aspx": "/services/fund-raising-advisory",
  "/mainboardipo.aspx": "/services/main-board-ipo-advisory",
  "/smeipo.aspx": "/services/sme-ipo-advisory",
  "/assurance.aspx": "/services/assurance",
  "/riskadvisory.aspx": "/services/risk-advisory",
  "/taxadvisory.aspx": "/services/tax-advisory",
  "/corporateadvisory.aspx": "/services/corporate-advisory",
  "/outsourcing.aspx": "/services/outsourcing",
  "/informationtechnology.aspx": "/services/information-technology",
};

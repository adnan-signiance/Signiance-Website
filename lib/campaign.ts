/** The campaign in the bar above the nav, on every page but its own. Set it to null to take the bar down. */
export type Campaign = { offer: string; note: string; action: string; href: string };

export const CAMPAIGN: Campaign | null = {
  offer: "3 months of AWS Kiro, free",
  note: "For startups up to Series A",
  action: "See if you qualify",
  href: "/aws-kiro-credits-program",
};

/**
 * The Solutions menu. It is loaded on every page, so it holds only names and one line each; the pages
 * themselves live in lib/industries.ts, lib/teamPages.ts, lib/quick.ts and lib/kiro.ts.
 * tests/data-integrity.test.ts checks that every industry and team page is listed here.
 */
export type SolutionLink = { label: string; href: string; blurb: string };
export type SolutionGroup = { id: "industry" | "type" | "campaigns"; head: string; items: SolutionLink[] };

export const SOLUTIONS: SolutionGroup[] = [
  {
    id: "industry",
    head: "By industry",
    items: [
      { label: "Healthcare", href: "/industries/healthcare", blurb: "Reports and patient questions" },
      { label: "Financial services", href: "/industries/financial-services", blurb: "Underwriting and document checks" },
      { label: "Legal", href: "/industries/legal", blurb: "Contract search and review" },
      { label: "Logistics", href: "/industries/logistics", blurb: "Routes, delays and updates" },
      { label: "Retail and food", href: "/industries/retail-and-food", blurb: "Support and busy-day traffic" },
      { label: "Engineering", href: "/industries/engineering", blurb: "Simulations and technical answers" },
      { label: "SaaS and sales", href: "/industries/saas-and-sales", blurb: "Copilots and call coaching" },
    ],
  },
  {
    id: "type",
    head: "By type",
    items: [
      { label: "Startups", href: "/solutions/startups", blurb: "Ship your first AI feature" },
      { label: "SMBs", href: "/solutions/smbs", blurb: "Take repeat work off your team" },
    ],
  },
  {
    id: "campaigns",
    head: "Campaigns",
    items: [
      { label: "AWS Kiro", href: "/aws-kiro-credits-program", blurb: "Three months of credits, free" },
      { label: "AWS Quick", href: "/aws-quick", blurb: "The AI assistant for work" },
    ],
  },
];

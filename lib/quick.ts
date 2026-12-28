import type { FAQ } from "./data";

/**
 * The AWS Quick page (/aws-quick). The facts come from AWS's own pages and its re:Invent 2026 announcements, and
 * from the one-page summary of them. Prices, Regions and preview dates change: check them against
 * aws.amazon.com/quick/pricing and the Quick user guide, then move CHECKED on.
 */

export const QUICK_PATH = "/aws-quick";
export const CHECKED = "25 December 2026";

export const quickDescription =
  "AWS Quick is the AI assistant for work. See what it does, what was new at re:Invent 2026 and what it costs. Signiance sets it up with your team.";

/* ------------------------------------------------------------------ how it fits together */
export const GOES_IN = ["Slack, Teams and Outlook", "Salesforce and Jira", "Snowflake and your databases", "Files and local folders", "Anything with an MCP server"];
export const PARTS = [
  { name: "Spaces", what: "Shared files and context for people and agents" },
  { name: "Agents", what: "Assistants with their own skills, tone and tools" },
  { name: "Research", what: "Reports from your data and the web, with sources" },
  { name: "Quick Sight", what: "Dashboards, charts and forecasts" },
  { name: "Automate", what: "Workflows that watch for a change, then act" },
];
export const COMES_OUT = ["Docs, decks and spreadsheets", "Research reports", "Live dashboards", "Apps, without code", "Actions in your other tools"];

/* ------------------------------------------------------------------ re:Invent 2026 */
/** Name, what it does, and when and where it can be used. */
export const REINVENT = [
  { title: "Quick Docs", body: "Documents that people and agents write together. Each change shows who made it and where the facts came from.", when: "Preview by request. Not in Mumbai yet" },
  { title: "Sheets and Slides", body: "The same idea for spreadsheets and decks, with more than 500 spreadsheet functions.", when: "Preview planned for January 2027" },
  { title: "Follow-ups, ready", body: "Quick spots a change that affects your work and prepares the next step. It sends nothing until you approve.", when: "Preview by request, in every Quick Region" },
  { title: "Built with Kiro", body: "Plan the software you need in Quick, then hand it to Kiro to build, without explaining it twice.", when: "Preview by request, in N. Virginia and Frankfurt", link: { href: "/aws-kiro-credits-program", label: "Get free Kiro credits" } },
  { title: "Made for your industry", body: "Ready agents and connectors for seven fields, among them finance, legal, life sciences and telecoms.", when: "Preview open to everyone, Mumbai included" },
  { title: "Voice", body: "Ask what you missed, or hand over a task, while you walk between meetings.", when: "In preview" },
];

/* ------------------------------------------------------------------ prices, in US dollars */
export type PlanId = "essentials" | "professional" | "enterprise" | "plus" | "max";
export type Plan = {
  id: PlanId | "free";
  name: string;
  /** Per person each month: billed yearly where the two differ. */
  price: number;
  /** Per person each month when billed monthly, where that costs more. */
  monthly?: number;
  /** Per account each month. */
  fee: number;
  /** The most people the plan takes. */
  people?: number;
  /** Agent hours for each person each month. AWS does not publish them for the plans without an AWS account. */
  hours?: number;
  /** Storage for each person, shared by everyone, in GB. */
  storage: number;
  who: string;
};
export const ACCOUNT_FEE = 250;
export const PLANS: Plan[] = [
  { id: "essentials", name: "Essentials", price: 3, fee: ACCOUNT_FEE, hours: 1, storage: 1, who: "Everyone gets chat, research and simple workflows. Until 31 January 2027, each person has 3 hours." },
  { id: "professional", name: "Professional", price: 20, fee: ACCOUNT_FEE, hours: 8, storage: 25, who: "For people who use Quick through the day." },
  { id: "enterprise", name: "Enterprise", price: 40, fee: ACCOUNT_FEE, hours: 18, storage: 50, who: "For people who build the dashboards and automations." },
  { id: "free", name: "Free", price: 0, fee: 0, people: 1, storage: 1, who: "For one person." },
  { id: "plus", name: "Plus", price: 20, monthly: 25, fee: 0, people: 300, storage: 10, who: "For teams that want to share, with no AWS account." },
  { id: "max", name: "Max", price: 100, monthly: 125, fee: 0, people: 300, storage: 50, who: "Everything in Plus, with five times the use." },
];

/** What a plan costs each month for so many people, in whole dollars. */
export function monthlyCost(plan: Plan, people: number) {
  const seats = plan.price * people;
  return { seats, fee: plan.fee, total: seats + plan.fee };
}

/* ------------------------------------------------------------------ where its agents run */
export const REGIONS = [
  { area: "Asia Pacific", places: ["Mumbai", "Singapore", "Sydney", "Tokyo"] },
  { area: "Europe", places: ["Frankfurt", "Ireland", "London", "Paris", "Spain"] },
  { area: "Americas", places: ["N. Virginia", "Oregon", "São Paulo", "GovCloud (US-West)"] },
];

export const quickFaqs: FAQ[] = [
  {
    question: "Is this the same as Amazon Quick or QuickSight?",
    answer: "AWS Quick is the current name for Amazon Quick, which grew out of Amazon QuickSight. The QuickSight dashboards are still there, as the part called Quick Sight.",
  },
  {
    question: "Do we need an AWS account?",
    answer:
      "Not for Free, Plus or Max: people sign up with an email. You do for Essentials, Professional and Enterprise, which add single sign-on, a choice of Region and admin controls.",
  },
  {
    question: "Can we try it first?",
    answer:
      "Yes. AWS waives the Enterprise plan and its account fee for 30 days, for up to 25 people. After that it bills you for Enterprise, so decide before the 30 days are up. New Plus sign-ups get 30 days too.",
  },
  {
    question: "What is an agent hour?",
    answer: "The time Quick spends working on what you asked, counted by the second. Reading its answers doesn't count. Harder jobs, and several steps at once, use hours faster.",
  },
  {
    question: "Does AWS train its models on our data?",
    answer: "No. AWS says it doesn't use your data to train models on any Quick plan, free or paid. Quick also keeps to the permissions people already have.",
  },
  {
    question: "What if we run out of hours or storage?",
    answer: "Extra agent time is $3 an hour and extra storage is $5 per GB each month. On the plans with an AWS account, an admin can set a limit for each person, so the bill has a ceiling.",
  },
];

export const QUICK_LEGAL =
  "AWS Quick is built and run by AWS. AWS, Amazon Quick, Kiro and related marks are trademarks of Amazon.com, Inc. or its affiliates. AWS sets the prices, plans and preview dates on this page and can change them.";

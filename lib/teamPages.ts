import type { FAQ } from "./data";

/**
 * The pages for a type of company: /solutions/startups and /solutions/smbs. Everything here restates how we
 * already say we work (the FAQ, the engagement models, the services, the security page) or a published AWS
 * offer. AWS changes its offers: when you update one, check it at aws.amazon.com/startups/credits and
 * aws.amazon.com/smart-business, then move CREDITS_CHECKED on. Do not add a client, a figure or a promise.
 */

export const CREDITS_CHECKED = "28 December 2026";
export const AWS_LEGAL =
  "AWS, Amazon Quick, Kiro and related marks are trademarks of Amazon.com, Inc. or its affiliates. AWS decides who gets its credits, how much, and when an offer ends.";

type Build = { title: string; body: string; practice: string };

/* ------------------------------------------------------------------ startups */

export const startupDescription =
  "A senior team that ships your first AI feature, sorts out your AWS setup and helps you apply for AWS credits. For startups from first idea to fast growth.";

/** The stage picker. The first is chosen when the page opens. */
export const STAGES = [
  {
    id: "idea",
    pick: "We have an idea",
    title: "A first version people can use",
    body: "One feature, working on your real data. Small enough to finish, real enough to show an investor or a first customer.",
    gets: ["One feature, built properly", "An AWS account set up safely", "Spending alerts from day one"],
    money: "Kiro credits first, then Activate Founders",
    practice: "ai-poc-mvp-development",
  },
  {
    id: "live",
    pick: "Our product is live",
    title: "AI inside your product",
    body: "A helper your users reach without leaving the screen, tested so a bad answer gets caught before they see it.",
    gets: ["A copilot in your product's own tone", "Tests every release has to pass", "Releases anyone on the team can run"],
    money: "Activate Portfolio, if a listed investor backs you",
    practice: "copilots-conversational-ai",
  },
  {
    id: "growing",
    pick: "We're growing fast",
    title: "A setup that keeps up",
    body: "We find what will break next, fix the worst of it first, and bring the AWS bill back under control.",
    gets: ["Your AWS bill explained and trimmed", "Capacity that follows your traffic", "Alerts, and someone on call if you want it"],
    money: "Activate Portfolio, or AWS funding for a move",
    practice: "cloud-architecture-devops",
  },
] as const;

export const TROUBLES: Build[] = [
  { title: "The AWS bill keeps climbing", body: "We show where the money goes, switch off what nobody uses, and set alerts so the next bill is no surprise.", practice: "cloud-architecture-devops" },
  { title: "It was built in a rush", body: "We rebuild the weak parts as code, one at a time, while the product stays up.", practice: "cloud-architecture-devops" },
  { title: "Your team does robot work", body: "An agent takes on the copying, sorting and chasing, and asks a person when it isn't sure.", practice: "agentic-ai-development" },
  { title: "You need AI, but where?", body: "One week with your team to find the one job worth doing first, and what it should save.", practice: "ai-poc-mvp-development" },
];

export const CREDITS = [
  {
    title: "Kiro credits",
    amount: "3 months",
    of: "of the AWS coding tool",
    points: ["For startups up to Series A", "Only if you have no active Activate credits"],
    href: "/aws-kiro-credits-program",
    action: "See if you qualify",
  },
  {
    title: "Activate Founders",
    amount: "$1,000",
    of: "in AWS credits, up to $5,000 for some",
    points: ["For startups paying their own way", "You don't need an investor"],
  },
  {
    title: "Activate Portfolio",
    amount: "$200,000",
    of: "in AWS credits, at most",
    points: ["For startups before Series B", "Your investor or accelerator must be on AWS's list"],
  },
] as { title: string; amount: string; of: string; points: string[]; href?: string; action?: string }[];

/** What a large company asks before it buys from a small one, and what a system we build lets you say. */
export const BUYER_ASKS = [
  { ask: "Where does our data live?", answer: "In your own AWS account, encrypted when it's stored and when it moves." },
  { ask: "Who can see it?", answer: "Only the people who need it. Access is checked before the system goes live." },
  { ask: "What if the AI gets it wrong?", answer: "It passes tests before each release, has limits on what it can do, and leaves the risky steps to a person." },
  { ask: "Who fixes it when it breaks?", answer: "Your team, with the runbook we leave you. Or us, on call." },
  { ask: "Will our data train someone's AI?", answer: "We never train shared models on your data." },
];

export const STARTUP_CASES = ["proving-an-underwriting-model-before-funding-the-build", "a-copilot-that-drafts-the-answer-before-support-has-to", "cutting-deploy-time-from-hours-to-minutes"];

export const startupFaqs: FAQ[] = [
  { question: "We haven't raised money yet. Can you still help?", answer: "Yes. Start with the one-week scoping sprint, which has a fixed fee. AWS also has credits for startups that pay their own way." },
  { question: "Can you promise us the full $200,000?", answer: "No, and nobody can. AWS decides who gets credits and how much. We tell you which tier fits, and help you put the application together. AWS says it answers in 5 to 10 business days." },
  { question: "Which credits should we claim first?", answer: "Kiro. It's only open to startups with no active Activate credits, so claiming Activate first can shut you out of it." },
  { question: "Will we depend on you afterwards?", answer: "No. The code, models and runbooks are yours, with no licence to pay us. If you'd rather we run it, you can switch either way later." },
  { question: "What if the scoping week says it won't work?", answer: "You keep the findings, and we tell you plainly. That's cheaper than finding out after the build." },
  { question: "How soon can you start?", answer: "There's usually a call free within a few days, and scoping starts the week after. Most clients see a working first version inside a month of that call." },
];

/* ------------------------------------------------------------------ small and medium businesses */

export const smbDescription =
  "AI that takes on the work your team repeats every week, and a cloud setup that doesn't need an IT department. You approve what goes out.";

/** The hours calculator. The hours are only where the sliders start. */
export const JOBS = [
  { id: "leads", name: "Replying to enquiries", hours: 5, does: "Drafts a reply with the right details and free times, even for a message that lands at night.", quick: false },
  { id: "orders", name: "Copying orders between systems", hours: 4, does: "Reads the email or form and fills in the system. It asks a person when it isn't sure.", quick: false },
  { id: "invoices", name: "Chasing late invoices", hours: 3, does: "Spots what's overdue and writes the reminder. You press send.", quick: false },
  { id: "quotes", name: "Writing quotes", hours: 3, does: "Turns your notes into a quote in your own format, ready for you to check.", quick: false },
  { id: "report", name: "Making the weekly report", hours: 2, does: "Pulls the numbers together each week and says what changed.", quick: true },
  { id: "answers", name: "Answering staff questions", hours: 2, does: "Finds the answer in your own documents and shows where it came from.", quick: true },
] as const;

export const JOB_MOST = 20;
/** A year is fifty-two weeks, and a working week is forty hours. */
export const yearly = (perWeek: number) => ({ hours: perWeek * 52, weeks: Math.round((perWeek * 52) / 40) });

export const TWO_WAYS = [
  {
    title: "Ready-made: AWS Quick",
    body: "An AI assistant from AWS that connects to the apps you have.",
    points: ["Best for reports, answers and everyday tasks", "A business can try it for 30 days, with up to 25 people", "We connect your tools and set who can see what"],
    href: "/aws-quick",
    action: "See Quick and its prices",
  },
  {
    title: "Made for you",
    body: "One job, built around the way your business does it.",
    points: ["Best when the job crosses several systems", "Starts with one week of scoping, for a fixed fee", "The code is yours, and we can run it for you"],
    href: "/services/agentic-ai-development",
    action: "See what we build",
  },
];

export const CLOUD: { title: string; body: string }[] = [
  { title: "A bill you can predict", body: "Alerts before costs climb, and a regular look at what you pay for and don't use." },
  { title: "Backups that work", body: "Your files and systems are copied automatically, and we test that they come back." },
  { title: "Locked down", body: "Data is encrypted, and each person gets only the access their job needs." },
  { title: "A move without the drama", body: "We plan it, test it first, and switch over when it suits your business." },
];

export const IN_CHARGE = ["It drafts and prepares. A person approves what goes out", "It sees only what you connect it to", "It works in the tools your team already uses", "We never train shared models on your data", "You can switch any part of it off"];

export const NEXT = [
  { title: "A 30-minute call", body: "Tell us which job eats the most time. We say if AI is the right answer." },
  { title: "One week of scoping", body: "We sit with the people who do the job and time it as it is today." },
  { title: "A first version", body: "It runs on your real work, with your team checking everything it does." },
  { title: "Your team takes over", body: "We train them. Or we keep it running for you, on a monthly plan." },
];

export const SMB_CASES = ["a-conversational-ai-agent-built-to-scale", "turning-sales-calls-into-actionable-coaching", "making-a-contract-library-searchable-in-plain-english"];

export const smbFaqs: FAQ[] = [
  { question: "Do we need an IT team?", answer: "No. We set it up, train your people and leave a plain guide. If you'd rather not look after it, we can run it on a monthly plan." },
  { question: "What does it cost?", answer: "It starts with one week of scoping for a fixed fee, which comes off the price if you go on to build. You get the full price before any building starts. AWS Quick has its own monthly price for each person." },
  { question: "Do we have to change our tools?", answer: "Usually not. We build on what you already use, and tell you early if something won't fit." },
  { question: "Is there any help with the cost?", answer: "New AWS accounts can get up to $200 in credits. AWS also funds part of some first projects and moves to the cloud. We'll say on the call if yours is likely to qualify." },
  { question: "Will it send things without us?", answer: "Not unless you decide it should. It starts by drafting, and a person approves. You can let it do more once you trust it." },
  { question: "What if AI isn't the answer?", answer: "We'll say so. Sometimes a simple form or a setting in a tool you already pay for does the job." },
];

import type { FAQ } from "./data";

/** The Kiro credits page (/aws-kiro-credits-program): its address, its form and its words. The facts come from
    the page this one replaces on the old site; the address is the same, so links to it keep working. */

export const KIRO_PATH = "/aws-kiro-credits-program";

/** The claim form the old page already used. Its answers, and the email with booking slots, keep going where
    they went. The origin is also allowed in next.config.js. */
export const KIRO_FORM = "https://form.prospectconnect.ai/form/6b15a14fed1c7bc99aeaee79";

export const kiroDescription =
  "Startups up to Series A can claim three months of AWS Kiro credits. Signiance checks you qualify, sets up AWS and helps your team ship its first feature.";

/** From a signal to production. */
export const PATH_TO_LIVE = [
  { title: "Something comes in", body: "A Slack message, a GitHub issue or a comment on a pull request." },
  { title: "Kiro picks it up", body: "On a mention, a schedule, a webhook or a failed test run." },
  { title: "It sizes the work", body: "Small jobs get built now. Big ones get a written plan for a person to read." },
  { title: "It builds in a sandbox", body: "Every change starts clean and comes back with proof that it works." },
  { title: "It gets reviewed", body: "By tests and review agents first, then by one of your people." },
  { title: "It goes live your way", body: "Through your own pipeline and checks. Errors come back to Kiro as new work." },
];

/** Name, what it covers, and the part that settles it. */
export const FITS = [
  { title: "Your choice of model", body: "Claude, GPT and open-weight models such as DeepSeek and Qwen.", settled: "Auto picks one for each task" },
  { title: "Your tools", body: "Works with MCP, AGENTS.md, Skills, ACP and Open VSX extensions.", settled: "Nothing to rebuild" },
  { title: "Your rules", body: "Single sign-on, policy as code and IP indemnity, with some models excluded.", settled: "Built and run by AWS" },
];

export const WHO_QUALIFIES = [
  "You're a startup, from early stage up to Series A",
  "You have an email on your company's own domain",
  "Your AWS account uses a matching email",
  "Your company hasn't claimed these credits before",
  "You have no active AWS Activate credits",
];

export const NEXT_STEPS = [
  { title: "Send the form", body: "Tell us about your team and what you want to build." },
  { title: "Pick a call time", body: "We email you the slots. On the call we confirm you qualify." },
  { title: "Get set up", body: "Credits on your AWS account, sign-in ready for your team." },
  { title: "Ship your first feature", body: "With one of our engineers beside you." },
];

export const kiroFaqs: FAQ[] = [
  {
    question: "What is Kiro?",
    answer:
      "An AI engineering tool built and run by AWS. You set the goal, and its agents plan, build, review and check the work. It runs in an editor, the command line, the web and on your phone, and Kiro Crew gives a team one shared place to work with agents.",
  },
  {
    question: "How is it different from other AI coding tools?",
    answer:
      "Most tools go straight to code. Kiro writes the requirements and the design first, breaks the work into tasks, runs the tests and reviews its own output. What you get is closer to ready for production.",
  },
  {
    question: "Who can claim the credits?",
    answer:
      "Startups from early stage to Series A, with a business email on their own domain and an AWS account that uses a matching email. Credits can be claimed once per company, by signing in through AWS IAM Identity Center. Startups with active AWS Activate credits can't use this offer, but they can spend those credits on Kiro.",
  },
  {
    question: "We're not on AWS yet. Can we apply?",
    answer: "Yes. We set up your AWS account and your team's sign-in, then get you started on Kiro.",
  },
  {
    question: "What happens when the credits run out?",
    answer: "Your account moves to normal Kiro Pro+ billing on its own. We remind you before that happens, so you can decide.",
  },
  {
    question: "What does Signiance do here?",
    answer:
      "We're an AWS Advanced Tier Partner. We help you claim the credits, set up AWS if you need it, and get your team working in Kiro on a real project.",
  },
];

export const KIRO_LEGAL =
  "This offer is provided by Signiance Technologies. Kiro is built and run by AWS. Kiro, AWS and related marks are trademarks of Amazon.com, Inc. or its affiliates. Credits depend on eligibility and approval, and terms and conditions apply.";

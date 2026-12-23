/**
 * The industry pages (/industries and /industries/[slug]).
 *
 * Every page rests on engagements in lib/data.ts, named by `cases`: the figures and the before-and-after
 * come from there. `builds` are things we offer to build, not claims of past work, and `rules` restate how
 * we already say we work (the FAQ, the services, the security page). Do not add a certification, a client
 * or a figure here that is not true elsewhere on the site.
 */
export type Industry = {
  slug: string;
  name: string;
  /** The page's headline. */
  title: string;
  lead: string;
  metaTitle: string;
  /** Case study slugs, the strongest first. */
  cases: string[];
  builds: { title: string; body: string; practice: string }[];
  rules: { title: string; body: string }[];
  ask: string;
};

export const industries: Industry[] = [
  {
    slug: "logistics",
    name: "Logistics",
    title: "Routes that replan themselves",
    lead: "Agents that watch live operations, catch a disruption and put the fix in front of a dispatcher.",
    metaTitle: "AI for logistics and delivery",
    cases: ["an-agent-that-replans-routes-when-a-delivery-falls-through"],
    builds: [
      { title: "Route replanning", body: "Spots a late window or a missing driver, re-sequences the routes it touches and asks a dispatcher to approve.", practice: "agentic-ai-development" },
      { title: "Exception handling", body: "Reads delivery updates and emails, works out what went wrong and opens the right task.", practice: "agentic-ai-development" },
      { title: "Customer updates", body: "Drafts the message when a delivery slips, so the customer hears it from you first.", practice: "copilots-conversational-ai" },
    ],
    rules: [
      { title: "A dispatcher approves", body: "The agent proposes the change. A person signs it off before a route goes live." },
      { title: "It works from live status", body: "Built on the delivery data you already have, as it arrives." },
      { title: "It keeps going when a model is slow", body: "Timeouts, a fallback and alerts are part of the build, not a later phase." },
    ],
    ask: "Which disruption costs you most?",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    title: "AI your clinicians can check",
    lead: "Reports and records turned into something a clinician can read, verify and act on, inside the tools they already use.",
    metaTitle: "AI for healthcare teams",
    cases: ["making-pathology-reports-easier-to-understand"],
    builds: [
      { title: "Report summaries", body: "Reads each incoming report, pulls out the findings that matter and sets them in one consistent layout.", practice: "gen-ai-rag-solutions" },
      { title: "Answers from your protocols", body: "Staff ask in plain words and get the passage from your own guidance that answers it.", practice: "gen-ai-rag-solutions" },
      { title: "Routine patient questions", body: "Drafts the reply to common questions, with your staff approving each one before it goes.", practice: "copilots-conversational-ai" },
    ],
    rules: [
      { title: "A clinician decides", body: "The system extracts and highlights. A person confirms before anything is used." },
      { title: "Your data stays yours", body: "We work inside your infrastructure and access controls, and never train shared models on your data." },
      { title: "No new software to learn", body: "It arrives in the tools the team already has open." },
    ],
    ask: "Which report takes longest?",
  },
  {
    slug: "financial-services",
    name: "Financial services",
    title: "Prove it before you fund it",
    lead: "Underwriting, document checks and policy questions, tested on your own data first, so the budget decision rests on a result.",
    metaTitle: "AI for lending and financial services",
    cases: ["proving-an-underwriting-model-before-funding-the-build"],
    builds: [
      { title: "Underwriting assist", body: "Reads an application and its documents, then suggests a decision with the reasons behind it.", practice: "ai-poc-mvp-development" },
      { title: "Document checks", body: "Compares statements and forms, and flags what doesn't match for a person to review.", practice: "agentic-ai-development" },
      { title: "Policy answers", body: "Answers from your own lending policy, with the clause each answer came from.", practice: "gen-ai-rag-solutions" },
    ],
    rules: [
      { title: "Reasons, not just a score", body: "Every suggestion shows what it was based on, so a reviewer can agree or overrule it." },
      { title: "An audit trail", body: "What the system saw, said and did is logged where your risk team can read it." },
      { title: "An honest read-out", body: "You hear where the model falls short before you pay for production." },
    ],
    ask: "Which decision needs proof?",
  },
  {
    slug: "legal",
    name: "Legal",
    title: "Every answer cites its clause",
    lead: "Contracts and precedents you can question in plain English, with a link back to the exact source.",
    metaTitle: "AI for legal teams and law firms",
    cases: ["making-a-contract-library-searchable-in-plain-english"],
    builds: [
      { title: "Contract search", body: "Ask your library a question and get the clauses that answer it, each with its document.", practice: "gen-ai-rag-solutions" },
      { title: "Clause comparison", body: "Sets a clause beside your standard wording and shows what differs.", practice: "gen-ai-rag-solutions" },
      { title: "First-pass review", body: "Reads an incoming contract against your playbook and lists the points to raise.", practice: "agentic-ai-development" },
    ],
    rules: [
      { title: "A citation every time", body: "Your associates check the source clause instead of trusting a summary." },
      { title: "Confidential from day one", body: "We sign the NDA or DPA you require and work inside your own access controls." },
      { title: "Tested on your questions", body: "Measured against what your practice group really asks, not a generic benchmark." },
    ],
    ask: "Which question takes longest?",
  },
  {
    slug: "retail-and-food",
    name: "Retail and food",
    title: "Ready for your busiest day",
    lead: "Support agents that stand up to real traffic, and releases you can ship on a Friday.",
    metaTitle: "AI and cloud for retail and food brands",
    cases: ["a-conversational-ai-agent-built-to-scale", "cutting-deploy-time-from-hours-to-minutes"],
    builds: [
      { title: "Customer support agent", body: "Handles live conversations on web and mobile, and passes to a person when it should.", practice: "copilots-conversational-ai" },
      { title: "Faster, safer releases", body: "One automated pipeline that anyone on the team can run, with rollback built in.", practice: "cloud-architecture-devops" },
      { title: "Product and order answers", body: "Answers from your own catalogue and policies, so replies match what you sell.", practice: "gen-ai-rag-solutions" },
    ],
    rules: [
      { title: "It scales with traffic", body: "Capacity follows demand instead of a fixed demo environment." },
      { title: "Real sign-in", body: "Proper authentication in front of every conversation, ready for a security review." },
      { title: "Bad releases undo themselves", body: "A failed health check rolls back before an engineer has to notice." },
    ],
    ask: "What breaks when traffic peaks?",
  },
  {
    slug: "engineering",
    name: "Engineering",
    title: "Simulations without the queue",
    lead: "Cloud capacity that grows with the job list, and answers from the documents your engineers already wrote.",
    metaTitle: "Cloud HPC and AI for engineering",
    cases: ["scaling-engineering-simulations-with-cloud-hpc"],
    builds: [
      { title: "Elastic simulation", body: "CPU and GPU capacity on AWS that starts when a job is queued and stops when it ends.", practice: "cloud-architecture-devops" },
      { title: "Technical answers", body: "Ask your specifications and past reports a question and see the page it came from.", practice: "gen-ai-rag-solutions" },
      { title: "Report drafting", body: "Turns run results into a first draft in your format, for an engineer to check.", practice: "ai-poc-mvp-development" },
    ],
    rules: [
      { title: "Capacity follows the work", body: "Jobs run on demand instead of waiting for a slot on a fixed rack." },
      { title: "Costs are watched", body: "Spend is reviewed as part of the build, and idle capacity is switched off." },
      { title: "Everything is written as code", body: "Environments are rebuilt from a repository, not from one person's memory." },
    ],
    ask: "How long is your simulation queue?",
  },
  {
    slug: "saas-and-sales",
    name: "SaaS and sales",
    title: "AI inside your product",
    lead: "Copilots your users reach without leaving the screen, and agents that review the calls your managers can't.",
    metaTitle: "AI copilots for SaaS and sales teams",
    cases: ["a-copilot-that-drafts-the-answer-before-support-has-to", "turning-sales-calls-into-actionable-coaching"],
    builds: [
      { title: "In-product copilot", body: "Drafts the answer where the user already is, in your product's own tone.", practice: "copilots-conversational-ai" },
      { title: "Call coaching", body: "Scores every call against your playbook and points to the moment that mattered.", practice: "agentic-ai-development" },
      { title: "Feature prototype", body: "A working version on your real data, so you can decide before you commit a roadmap.", practice: "ai-poc-mvp-development" },
    ],
    rules: [
      { title: "It sounds like you", body: "Drafts follow your tone and the answers your team already gives." },
      { title: "Your team reviews", body: "People edit a draft instead of writing from scratch, and nothing sends itself." },
      { title: "You can see what it does", body: "Which drafts get edited, what a conversation costs and where quality slips." },
    ],
    ask: "What does support repeat all day?",
  },
];

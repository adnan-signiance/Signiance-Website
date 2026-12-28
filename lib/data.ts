export const brand = "Signiance";

/** The company's social profiles: one list, used by the header, the footer and the structured data. */
export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/signiance-aws-cloud-devops",
  x: "https://x.com/signiancetech",
  youtube: "https://www.youtube.com/@signiance",
  facebook: "https://www.facebook.com/profile.php?id=61556190298011",
  instagram: "https://www.instagram.com/signiancetechnologies/",
} as const;

/** Single source of truth for the public contact address. */
export const contactEmail = "connect@signiance.com";

/**
 * Booking configuration.
 *
 * `durationMinutes` is what the site's copy quotes, so it must match the length
 * of the Calendly event `url` points at — otherwise the page promises one
 * thing and the booking form delivers another.
 *
 * The default is 30 to match the event currently configured. Pointing
 * NEXT_PUBLIC_BOOKING_URL at a different event and setting
 * NEXT_PUBLIC_BOOKING_MINUTES to its length updates the link and every piece of
 * copy together.
 */
export const booking = {
  url: process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/brijeshakbari/discovery-meeting",
  durationMinutes: Number(process.env.NEXT_PUBLIC_BOOKING_MINUTES ?? 30),
} as const;

/** "30 minutes with the people who'd do the work." — kept consistent sitewide. */
export const bookingPromise = `${booking.durationMinutes} minutes with the people who'd do the work.`;

export const headline =
  "The team you hire when the AI pilot has to become real work";

// Backs up the H1 (the pilot that works but is still a pilot) with what we do about it.
export const subhead =
  "We take AI from demo to production in weeks, with the evals, monitoring, cost controls and guardrails that keep it running under real users. Then we hand it over, or we run it for you.";

// The home page's meta description, also used for the site's structured data. Written for a
// search snippet, so it is not the hero subhead.
export const siteDescription =
  "Your AI pilot works but won't ship. We take AI from demo to production in weeks with evals, monitoring, cost controls and guardrails, then hand it over or run it for you.";

// Where the AI production readiness check lives (app/readiness). The places that offer it (the hero's
// second button, the card in the booking section, the end of every blog post) all link here.
export const READINESS_HREF = "/readiness";

// Whether the 30%-in-30-days guarantee has been approved for use. While false, the home page's
// guarantee band shows the fixed-fee scoping fallback instead, /guarantee returns a 404 and
// is left out of the sitemap.
export const GUARANTEE_APPROVED = true;

export const accent = "var(--color-accent)";

export type TechStackItem = { name: string; logo: string };

export type Service = {
  id: string;
  slug: string;
  no: string;
  short: string;
  navLabel: string;
  title: string;
  /** Title on the home page's service card, where it differs from `title`. */
  homeTitle?: string;
  body: string;
  long: string;
  bestFor: string;
  deliverables: string[];
  whatIsIt: string;
  capabilities: { title: string; body: string }[];
  /** What can go wrong and what stops it: shown as its own section where a practice has one. */
  risks?: { title: string; attack: string; fix: string }[];
  whoItsFor: string[];
  techStack: TechStackItem[];
  techStackDetail: TechStackItem[];
  image: string;
  bg: string;
};

const AWS: TechStackItem = { name: "AWS", logo: "/media/tech-logos/amazonaws.svg" };
const TERRAFORM: TechStackItem = { name: "Terraform", logo: "/media/tech-logos/terraform.svg" };
const KUBERNETES: TechStackItem = { name: "Kubernetes", logo: "/media/tech-logos/kubernetes.svg" };
const DOCKER: TechStackItem = { name: "Docker", logo: "/media/tech-logos/docker.svg" };
const GITHUB: TechStackItem = { name: "GitHub", logo: "/media/tech-logos/github.svg" };
const OPENAI: TechStackItem = { name: "OpenAI", logo: "/media/tech-logos/openai.svg" };
const ANTHROPIC: TechStackItem = { name: "Anthropic", logo: "/media/tech-logos/anthropic.svg" };
const LANGCHAIN: TechStackItem = { name: "LangChain", logo: "/media/tech-logos/langchain.svg" };
const PYTHON: TechStackItem = { name: "Python", logo: "/media/tech-logos/python.svg" };

// Detail-page-only tools: a fuller stack list shown with name + logo
// (rather than the compact, logo-only set on the services listing page).
const GITHUB_ACTIONS: TechStackItem = { name: "GitHub Actions", logo: "/media/tech-logos/githubactions.svg" };
const GRAFANA: TechStackItem = { name: "Grafana", logo: "/media/tech-logos/grafana.svg" };
const PROMETHEUS: TechStackItem = { name: "Prometheus", logo: "/media/tech-logos/prometheus.svg" };
const ANSIBLE: TechStackItem = { name: "Ansible", logo: "/media/tech-logos/ansible.svg" };
const HELM: TechStackItem = { name: "Helm", logo: "/media/tech-logos/helm.svg" };
const HUGGINGFACE: TechStackItem = { name: "Hugging Face", logo: "/media/tech-logos/huggingface.svg" };
const REDIS: TechStackItem = { name: "Redis", logo: "/media/tech-logos/redis.svg" };
const FASTAPI: TechStackItem = { name: "FastAPI", logo: "/media/tech-logos/fastapi.svg" };
const SLACK: TechStackItem = { name: "Slack", logo: "/media/tech-logos/slack.svg" };
const QDRANT: TechStackItem = { name: "Qdrant", logo: "/media/tech-logos/qdrant.svg" };
const POSTGRESQL: TechStackItem = { name: "PostgreSQL", logo: "/media/tech-logos/postgresql.svg" };
const ELASTICSEARCH: TechStackItem = { name: "Elasticsearch", logo: "/media/tech-logos/elasticsearch.svg" };
const JUPYTER: TechStackItem = { name: "Jupyter", logo: "/media/tech-logos/jupyter.svg" };
const NEXTJS: TechStackItem = { name: "Next.js", logo: "/media/tech-logos/nextdotjs.svg" };
const VERCEL: TechStackItem = { name: "Vercel", logo: "/media/tech-logos/vercel.svg" };
const AUTH0: TechStackItem = { name: "Auth0", logo: "/media/tech-logos/auth0.svg" };
const HUBSPOT: TechStackItem = { name: "HubSpot", logo: "/media/tech-logos/hubspot.svg" };
const MIXPANEL: TechStackItem = { name: "Mixpanel", logo: "/media/tech-logos/mixpanel.svg" };

export const services: Service[] = [
  {
    id: "s2",
    slug: "agentic-ai-development",
    no: "01",
    short: "Agentic AI",
    navLabel: "Agentic AI Development",
    title: "Agentic AI Development",
    body: "Agents that plan, take actions and hand off to humans at the right moment, with guardrails and audit trails built in from day one.",
    long: "Agents that plan, take actions in your systems and hand off to a human at the right moment, with guardrails, evals and audit trails your team can trust in production.",
    bestFor: "Choose this if the work is multi-step and has to take actions in your systems, not just answer questions about them.",
    deliverables: ["Agent orchestration", "Tool & memory integration", "Guardrails, evals & audit trails"],
    whatIsIt:
      "Agentic AI systems don't just answer. They plan, take actions, call tools, and coordinate with each other to get a multi-step job done end to end, with a human able to step in at the right checkpoints.",
    capabilities: [
      { title: "Agent orchestration", body: "Multiple agents coordinating on a single workflow, each responsible for a clear part of the job." },
      { title: "Tool & memory integration", body: "Agents that call your real systems and APIs, and remember context across a session instead of starting cold." },
      { title: "Guardrails, evals & audit trails", body: "Boundaries on what an agent can do autonomously, an evaluation suite your risk team can sign off, and an audit trail of every action it takes." },
    ],
    whoItsFor: [
      "Workflows with too many steps and exceptions for a single model call.",
      "Ops and revenue teams drowning in repetitive multi-step tasks.",
      "Teams who tried a single-prompt chatbot and hit its ceiling.",
    ],
    techStack: [OPENAI, ANTHROPIC, LANGCHAIN, PYTHON],
    techStackDetail: [OPENAI, ANTHROPIC, LANGCHAIN, PYTHON, HUGGINGFACE, REDIS, FASTAPI, SLACK],
    image: "/media/svc-agentic.webp",
    bg: "var(--color-tint)",
  },
  {
    id: "s3",
    slug: "gen-ai-rag-solutions",
    no: "02",
    short: "Gen AI & RAG",
    navLabel: "Gen AI & RAG Solutions",
    title: "Gen AI & RAG Solutions",
    body: "Production LLM apps that answer from your own data: retrieval pipelines, grounding, evaluations and cost controls that hold up at scale.",
    long: "AI that answers from your own documents and data, with a source behind every answer and evaluations that flag when quality drops, before your users notice.",
    bestFor: "Choose this if the job is answering from your own knowledge, with a source someone can check.",
    deliverables: ["Retrieval pipeline", "Grounding & citations", "Evaluation & cost dashboard"],
    whatIsIt:
      "Retrieval-augmented generation grounds an LLM's answers in your actual documents and data, instead of letting it guess, so what it tells a user is something you can trace back to a source.",
    capabilities: [
      { title: "Retrieval pipeline", body: "Your documents and data indexed and retrievable, so the model answers from what's actually true for you." },
      { title: "Grounding & citations", body: "Every answer traceable back to a source, not a confident-sounding guess." },
      { title: "Evaluation & cost dashboard", body: "Ongoing measurement of accuracy, hallucination rate and cost per answer, not a one-time demo check." },
    ],
    whoItsFor: [
      "Teams whose answers need to cite something real, every time.",
      "Support and knowledge teams sitting on documents nobody can search well.",
      "Products that need to answer questions grounded in proprietary data.",
    ],
    techStack: [OPENAI, PYTHON, GITHUB, ANTHROPIC],
    techStackDetail: [OPENAI, ANTHROPIC, PYTHON, QDRANT, POSTGRESQL, ELASTICSEARCH, JUPYTER, HUGGINGFACE],
    image: "/media/svc-rag.webp",
    bg: "var(--color-white)",
  },
  {
    id: "s4",
    slug: "ai-poc-mvp-development",
    no: "03",
    short: "AI POC / MVP",
    navLabel: "AI MVP Development",
    title: "AI POC & MVP Development",
    body: "A working version on your real data in weeks, built to become production, not thrown away after the demo.",
    long: "A working version on your real data in weeks. Built on production foundations from day one, so a successful POC becomes your product instead of a pilot that never ships.",
    bestFor: "Choose this if you still need to prove it works, or you have a pilot that's been \"almost ready\" for months.",
    deliverables: ["POC on real data", "Feasibility read-out with numbers", "Written path to production"],
    whatIsIt:
      "A proof of concept answers one question: does this actually work on our data, before anyone commits a production budget. We build it to convert into the real thing, not to be thrown away.",
    capabilities: [
      { title: "POC on real data", body: "Built against your actual data from day one, not a synthetic demo dataset." },
      { title: "Feasibility read-out with numbers", body: "A clear, honest answer on what worked, what didn't and what it would take to go further, in numbers." },
      { title: "Written path to production", body: "Architected and written down, so a green light doesn't mean starting over." },
    ],
    whoItsFor: [
      "A budget owner who needs to see it work before they'll fund it.",
      "Teams that have been burned by demos that never went anywhere.",
      "Founders validating an AI feature before it's on the roadmap.",
    ],
    techStack: [OPENAI, ANTHROPIC, AWS, PYTHON],
    techStackDetail: [OPENAI, ANTHROPIC, AWS, PYTHON, NEXTJS, VERCEL, FASTAPI, GITHUB],
    image: "/media/svc-mvp.webp",
    bg: "var(--color-tint)",
  },
  {
    id: "s5",
    slug: "copilots-conversational-ai",
    no: "04",
    short: "Copilots",
    navLabel: "AI Copilots",
    title: "Copilots & Conversational AI",
    body: "Assistants embedded in your product, tuned to your workflows and tone, monitored so you know when they get it wrong.",
    long: "Assistants built into your product, tuned to your workflows and tone, and monitored so you know when they get something wrong and what it's costing you per conversation.",
    bestFor: "Choose this if the assistant belongs inside your product, right where your users already work.",
    deliverables: ["Conversation design", "Product integration & auth", "Quality & usage analytics"],
    whatIsIt:
      "A copilot lives inside your product, answering, drafting, or acting on a user's behalf, tuned to your workflows and tone instead of feeling like a bolted-on chatbot.",
    capabilities: [
      { title: "Conversation design", body: "Scripted for your actual workflows and edge cases, not a generic FAQ bot." },
      { title: "Product integration & auth", body: "Embedded directly in your product with proper authentication, not a separate tool users have to switch to." },
      { title: "Quality & usage analytics", body: "Visibility into what users ask, where the copilot falls short and what each conversation costs, so it keeps improving." },
    ],
    whoItsFor: [
      "Products where support tickets are really the same five questions.",
      "Teams wanting an assistant embedded in-product, not a separate chatbot widget.",
      "Companies whose users ask for help mid-workflow, not in a separate tab.",
    ],
    techStack: [OPENAI, LANGCHAIN, PYTHON, GITHUB],
    techStackDetail: [OPENAI, LANGCHAIN, PYTHON, AUTH0, HUBSPOT, MIXPANEL, SLACK, GITHUB],
    image: "/media/svc-copilot.webp",
    bg: "var(--color-white)",
  },
  {
    id: "s1",
    slug: "cloud-architecture-devops",
    no: "05",
    short: "Cloud & DevOps",
    navLabel: "Cloud & DevOps",
    title: "Cloud Architecture & DevOps",
    homeTitle: "Cloud & DevOps Foundation",
    body: "The infrastructure AI runs on: CI/CD, infrastructure as code, observability and cost engineering on AWS. Five years of running production is why our AI stays up.",
    long: "The production foundation every AI system above runs on. Scalable AWS architecture, CI/CD and infrastructure as code, from a team that has kept production systems running for five years.",
    bestFor: "Choose this if deploys, reliability or cloud cost are slowing you down, and need fixing before AI can pay off.",
    deliverables: ["Architecture review", "CI/CD & IaC", "Cost optimisation & on-call runbook"],
    whatIsIt:
      "Cloud Architecture & DevOps is the foundation everything else runs on: resilient infrastructure, automated pipelines, and the on-call discipline that keeps a release from turning into a war room.",
    capabilities: [
      { title: "Architecture review", body: "An audit of your current infrastructure against real failure modes, not a generic checklist." },
      { title: "CI/CD & IaC", body: "Automated pipelines and infrastructure as code, so every environment is reproducible and every release is repeatable." },
      { title: "Cost optimisation & on-call runbook", body: "Spend tuned to what you actually run, plus documented, tested procedures your team can run without waiting on us." },
    ],
    whoItsFor: [
      "Teams whose deploys still depend on one person being online.",
      "Engineering leads who inherited infrastructure nobody fully documented.",
      "Startups scaling past the point ad-hoc scripts can keep up.",
    ],
    techStack: [AWS, TERRAFORM, KUBERNETES, DOCKER, GITHUB],
    techStackDetail: [AWS, TERRAFORM, KUBERNETES, DOCKER, GITHUB, GITHUB_ACTIONS, GRAFANA, PROMETHEUS, ANSIBLE, HELM],
    image: "/media/svc-cloud.webp",
    bg: "var(--color-white)",
  },
  {
    id: "s6",
    slug: "ai-security",
    no: "06",
    short: "AI Security",
    navLabel: "AI Security",
    title: "AI Security",
    body: "We attack your AI the way an outsider would, then close the gaps: prompt injection, leaked data, and agents with more access than they need.",
    long: "We attack your AI the way an outsider would, then close the gaps we find: prompt injection, leaked data, and agents with more access than they need. You get the fixes, not just a report.",
    bestFor: "Choose this if your AI reads customer data or acts in your systems, and nobody has tried to break it yet.",
    deliverables: ["Attack testing", "Guardrails & access limits", "Checks on every release"],
    whatIsIt:
      "AI can be talked into things ordinary software can't. We find out what yours can be talked into, fix it with your team, and keep testing as it changes.",
    capabilities: [
      { title: "Attack testing", body: "We map what your AI can see and do, then try to misuse it. You get each problem we proved, how serious it is, and how to fix it." },
      { title: "Guardrails & access limits", body: "Checks on what goes in and what comes out, and the least access each tool needs. Risky actions wait for a person." },
      { title: "Checks on every release", body: "The attacks become tests in your pipeline, with a record of what the AI did that your customers' security teams can read." },
    ],
    risks: [
      { title: "Prompt injection", attack: "A hidden line in an email or web page tells your AI to ignore its rules.", fix: "We check what goes in, and limit the damage if a trick gets through." },
      { title: "Leaked data", attack: "Someone asks the right question and sees another customer's records.", fix: "Answers draw only on what that person is allowed to see." },
      { title: "Too much access", attack: "An agent that should only read orders can also refund them.", fix: "Each tool gets the least access it needs, with approval for risky steps." },
      { title: "Unsafe answers", attack: "Your app runs or shows whatever the model wrote, harmful code included.", fix: "Every answer is checked before your app uses it." },
      { title: "Poisoned sources", attack: "Someone slips in a false document and your AI starts quoting it.", fix: "We control who can add sources, and answers show where they came from." },
      { title: "Runaway cost", attack: "A script sends thousands of long questions, and you pay for them.", fix: "Limits per user, a spending cap, and an alert before the bill grows." },
    ],
    whoItsFor: [
      "Teams about to put an AI feature in front of customers.",
      "Companies whose agents can change records, send messages or move money.",
      "Founders whose next big customer has sent a security questionnaire about AI.",
    ],
    techStack: [OPENAI, ANTHROPIC, AWS, PYTHON, GITHUB],
    techStackDetail: [OPENAI, ANTHROPIC, LANGCHAIN, AWS, PYTHON, AUTH0, GITHUB_ACTIONS, GRAFANA],
    image: "/media/svc-agentic.webp",
    bg: "var(--color-white)",
  },
];

export type EngagementModel = {
  name: string;
  badge: string;
  badgeFg: string;
  badgeBg: string;
  duration: string;
  body: string;
  includes: string[];
  cta: string;
  bg: string;
};

export const models: EngagementModel[] = [
  {
    name: "Scoping sprint",
    badge: "Start here",
    badgeFg: "var(--color-white)",
    badgeBg: "linear-gradient(90deg, var(--color-text-soft) 0%, var(--color-neutral-light) 100%)",
    duration: "One week, fixed fee",
    body: "One workflow, measured. You get a baseline, a build plan and a clear decision, credited against the build if you continue.",
    includes: [
      "Workflow audit with your ops team",
      "Measured baseline on real data",
      "Build plan and effort estimate",
      "Go / no-go recommendation",
    ],
    cta: "Book a scoping call",
    bg: "var(--color-white)",
  },
  {
    name: "Delivery engagement",
    badge: "Most chosen",
    badgeFg: "var(--color-white)",
    badgeBg: "linear-gradient(90deg, var(--color-accent-strong) 0%, var(--color-accent) 50%, var(--color-accent-mid) 100%)",
    duration: "4–9 weeks per outcome",
    body: "We build the scoped workflow into production with your team alongside us. Milestones you approve, not hours you audit.",
    includes: [
      "Senior pod of 3–4, no juniors",
      "Weekly demo on a shared board",
      "Evals and guardrails included",
      "Code and runbook handed to you",
    ],
    cta: "Discuss an engagement",
    bg: "var(--color-tint)",
  },
  {
    name: "Retained partner",
    badge: "For portfolios",
    badgeFg: "var(--color-white)",
    badgeBg: "linear-gradient(90deg, var(--color-accent-mid) 0%, var(--color-accent-lighter) 100%)",
    duration: "Rolling, 30 days' notice",
    body: "A standing pod across several workflows, with quarterly outcome reviews and on-call cover for what we've shipped.",
    includes: [
      "Multi-workflow roadmap",
      "Quarterly outcome review",
      "On-call for production issues",
      "Advisory for your internal hires",
    ],
    cta: "Talk about a retainer",
    bg: "var(--color-white)",
  },
];

export const metrics = [
  // Derived from caseStudyEntries, not asserted independently: the nine
  // engagementLength values are 3,4,4,5,5,6,6,7,8 weeks, so the median is 5.
  //
  // This previously read "3 wks", which was wrong twice over — the median was
  // never 3, and the one three-week engagement (c8) was a POC that reached
  // board approval rather than production. It also contradicted the delivery
  // model's own "4-9 weeks per outcome". tests/data-integrity.test.ts now
  // recomputes the median and fails if this number drifts from the case studies.
  { value: "5 wks", label: "Median time from scope to production" },
  { value: "30%", label: "Average reduction in running cost" },
  { value: "50", label: "Workflows shipped and handed over" },
  { value: "20+", label: "Startups and teams we've shipped for" },
];

export const steps = [
  {
    n: "1",
    week: "WEEK 01",
    title: "Scope one workflow",
    body: "We sit with the people doing the work, measure the baseline, and write down what better looks like in numbers.",
    lands: ["A written baseline", "One workflow, scoped", "A fixed fee, credited to the build"],
  },
  {
    n: "2",
    week: "WEEK 02",
    title: "Build the thin slice",
    body: "A working version on your real data, behind a flag, with your reviewers in the loop from day one.",
    lands: ["A working version on your real data", "Behind a flag", "Your reviewers in the loop"],
  },
  {
    n: "3",
    week: "WEEK 03",
    title: "Ship it for real",
    body: "Live traffic, evals, guardrails and dashboards, plus training so your team understands exactly how it runs.",
    lands: ["Live traffic", "Evals, guardrails and dashboards", "Your team trained on how it runs"],
  },
  {
    n: "4",
    week: "AFTER",
    title: "Hand over or we run it",
    body: "Take the code, runbook and evals and run it yourselves. Or let us operate it: monitoring, eval regression, model upgrades, cost tuning and on-call. Your call, and you can switch anytime.",
    lands: ["The code, runbook and evals are yours", "Or we run it, on call", "Switch anytime"],
  },
];

export const footerColumns = [
  {
    head: "Services",
    items: services.map((sv) => ({ label: sv.navLabel, href: `/services/${sv.slug}` })),
  },
  {
    head: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "For startups", href: "/solutions/startups" },
      { label: "For SMBs", href: "/solutions/smbs" },
      { label: "How We Work", href: "/how-we-work" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "AI readiness check", href: "/readiness" },
      { label: "AWS Quick", href: "/aws-quick" },
      { label: "Free Kiro credits", href: "/aws-kiro-credits-program" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    head: "Contact",
    items: [
      { label: "Contact us", href: "/contact" },
      { label: "Book a call", href: "/contact#book" },
      { label: "Email us", href: `mailto:${contactEmail}` },
    ],
  },
];

export type Testimonial = {
  initials: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
  logo?: string;
  quoteBefore: string;
  quoteHighlight: string;
  quoteAfter: string;
};

export const testimonials: Testimonial[] = [
  {
    initials: "BH",
    name: "Bo Haaber",
    role: "CEO",
    company: "THEMAGIC5 INC.",
    photo: "/media/testimonial-bo-haaber.webp",
    logo: "/media/client-themagic5.webp",
    quoteBefore:
      "We have been working with Signiance Technologies LLP, and they have always been",
    quoteHighlight: "responsive and very good at solving issues",
    quoteAfter: ". They are also very good at proposing new initiatives while maintaining best practices.",
  },
  {
    initials: "BR",
    name: "Bhuvanesh Rajput",
    role: "Founder & Principal Consultant",
    company: "RevDau",
    photo: "/media/testimonial-bhuvanesh-rajput.webp",
    logo: "/media/logo-revdau.webp",
    quoteBefore: "Team has all the attributes required to make any cloud project successful –",
    quoteHighlight: "Technical Expertise, Project Management, Proactiveness",
    quoteAfter: ", and Tactical and Strategic way of looking at the deliverables.",
  },
  {
    initials: "BN",
    name: "Bryn Nicholls",
    role: "COO",
    company: "1300 Group",
    photo: "/media/testimonial-bryn-nicholls.webp",
    logo: "/media/logo-1300.webp",
    quoteBefore: "Consistently relying on their services, I find their",
    quoteHighlight: "ability to collaborate effectively",
    quoteAfter: " noteworthy. They adeptly complete tasks within the designated timelines, meeting all requirements with efficiency.",
  },
  {
    initials: "SG",
    name: "Sandip Gupta",
    role: "CEO & Co-Founder",
    company: "Balihans",
    photo: "/media/testimonial-sandip-gupta.webp",
    quoteBefore:
      "We were building a SaaS product. Brijesh and team helped us scale our cloud infra. We were happy to see",
    quoteHighlight: "quick responses on the requirements",
    quoteAfter: ", Brijesh took additional steps to explain each challenges and help us reach scalability of our product.",
  },
  {
    initials: "VP",
    name: "Vishal Patel",
    role: "CEO",
    company: "Drlogy Technologies Pvt. Ltd.",
    quoteBefore: "From the initial consultation to the implementation phase, Signiance Technologies demonstrated",
    quoteHighlight: "unparalleled expertise in AWS services",
    quoteAfter:
      ". Their team of professionals not only possesses in-depth knowledge but also a rare ability to communicate complex concepts in a way that is easy to understand for someone without a technical background.",
  },
  {
    initials: "ML",
    name: "Moises Lizárraga",
    role: "CTO",
    company: "Seagage Inc.",
    photo: "/media/testimonial-moises.webp",
    logo: "/media/client-seagage.webp",
    quoteBefore: "Signiance has been providing us with support and is very flexible and",
    quoteHighlight: "easy to work with",
    quoteAfter: ". They are willing to work at odd hours in the morning or at night when needed.",
  },
  {
    initials: "JA",
    name: "John Atkins",
    role: "CEO",
    company: "JAC",
    photo: "/media/testimonial-john-atkins.webp",
    logo: "/media/logo-jac.svg",
    quoteBefore: "Their service is rapid, informed, and incredibly personalized. I highly recommend their services due to their",
    quoteHighlight: "quick response, extensive expertise, and tailored approach",
    quoteAfter: ", ensuring a top-notch experience.",
  },
];

export type CaseStudyEntry = {
  id: string;
  slug: string;
  no: string;
  category: string;
  industry: string;
  tag: string;
  title: string;
  teaser: string;
  client: string;
  engagementLength: string;
  challenge: string;
  challengePoints: string[];
  approach: string;
  solutionPoints: { title: string; body: string }[];
  result: string;
  benefits: { title: string; body: string }[];
  techStack: string[];
  statValue: string | null;
  statLabel: string | null;
  image: string;
  dark: boolean;
  /** Position (1 to 4) on the homepage grid, when this study is shown there. */
  homeSlot?: number;
  /** The study promoted at the top of /case-studies. */
  featured?: boolean;
};

export const caseStudyEntries: CaseStudyEntry[] = [
  {
    id: "c1",
    slug: "making-pathology-reports-easier-to-understand",
    no: "01",
    category: "Gen AI & RAG",
    industry: "Healthcare",
    tag: "01 · HEALTHCARE",
    title: "Making pathology reports easier to understand",
    teaser: "AI-powered analysis that turns complex pathology reports into clearer, structured insights.",
    client: "Healthcare · Clinical operations",
    engagementLength: "4 weeks, single workflow",
    challenge:
      "Pathology reports arrived as dense, inconsistent narrative text, so reviewing one for the next clinical decision often took longer than the diagnosis itself.",
    challengePoints: [
      "Reports arrived as dense, inconsistent narrative text with no standard structure.",
      "Reviewing one report for the next clinical decision often took longer than making the diagnosis itself.",
      "Any fix had to slot into the clinicians' existing tools: no new software to learn.",
    ],
    approach:
      "We built an AI layer that reads each report, extracts the clinically relevant findings, and restructures them into a consistent, scannable format the review team already recognized.",
    solutionPoints: [
      { title: "Extraction pipeline", body: "An AI layer reads each incoming report and extracts the clinically relevant findings." },
      { title: "Consistent structure", body: "Findings are restructured into a scannable format the review team already recognized." },
      { title: "Fits existing tools", body: "Delivered inside the clinicians' current workflow, with no new software to learn." },
    ],
    result:
      "Report review dropped from a first read to a confirmed summary 80% faster, with no change to the clinicians' existing tools.",
    benefits: [
      { title: "80% faster review", body: "Report review dropped from a first read to a confirmed summary 80% faster." },
      { title: "No workflow disruption", body: "Shipped with no change to the clinicians' existing tools." },
      { title: "Consistent output", body: "Every report now follows the same scannable structure, regardless of how it arrived." },
    ],
    techStack: ["Retrieval-augmented generation", "LLM evaluation harness", "Secure document pipeline"],
    statValue: "80%",
    statLabel: "faster report review",
    image: "/media/case-healthcare.webp",
    dark: false,
    homeSlot: 1,
  },
  {
    id: "c2",
    slug: "turning-sales-calls-into-actionable-coaching",
    no: "02",
    category: "Agentic AI",
    industry: "Sales",
    tag: "02 · SALES · AI",
    title: "Turning sales calls into actionable coaching",
    teaser: "An AI sales agent that scores rep performance, identifies what went wrong, and recommends ways to improve.",
    client: "Sales · Revenue operations",
    engagementLength: "6 weeks, one team",
    challenge:
      "Managers could only sit in on a handful of calls a week, so most coaching happened days later, from memory, on the calls someone happened to catch.",
    challengePoints: [
      "Managers could only sit in on a handful of calls a week.",
      "Most coaching happened days later, from memory, on whichever calls someone happened to catch.",
      "Reps got feedback at the next weekly review, long after the call that needed it.",
    ],
    approach:
      "We shipped an agent that listens to every call, scores it against the team's own playbook, and surfaces what went wrong with a timestamped clip, same day, not next review.",
    solutionPoints: [
      { title: "Listens to every call", body: "An agent processes 100% of calls, not a manager-sampled handful." },
      { title: "Scores against your playbook", body: "Each call is scored against the team's own playbook, not a generic rubric." },
      { title: "Same-day, timestamped feedback", body: "Surfaces what went wrong with a timestamped clip, ready the same day." },
    ],
    result:
      "10K+ calls analyzed and counting, with coaching notes ready before the rep's next call instead of during a weekly review.",
    benefits: [
      { title: "10K+ calls analyzed", body: "And counting: every call, not a sample." },
      { title: "Same-day coaching", body: "Notes ready before the rep's next call, not during a weekly review." },
      { title: "Consistent scoring", body: "Every call measured against the same playbook, not manager memory." },
    ],
    techStack: ["Multi-agent orchestration", "Call transcription & diarization", "Playbook-based scoring model"],
    statValue: "10K+",
    statLabel: "calls analyzed",
    image: "/media/case-sales.webp",
    dark: true,
    homeSlot: 2,
  },
  {
    id: "c3",
    slug: "a-conversational-ai-agent-built-to-scale",
    no: "03",
    category: "Copilots",
    industry: "Food",
    tag: "03 · FOOD · AI",
    title: "A conversational AI agent built to scale",
    teaser: "Secure, production-ready AI deployed across web and mobile, with authentication, scaling, and observability built in.",
    client: "Food & Beverage · Customer support",
    engagementLength: "8 weeks, web + mobile",
    challenge:
      "Their support agent worked in a demo, but had none of the authentication, scaling or monitoring a security review, or a real launch, would require.",
    challengePoints: [
      "The support agent worked in a demo, but wasn't built for production.",
      "No authentication, scaling, or monitoring: the basics a security review would require.",
      "Needed to go live across both web and mobile without a rebuild from scratch.",
    ],
    approach:
      "We rebuilt the agent on production infrastructure: proper auth, autoscaling under load, and full observability into every conversation it has.",
    solutionPoints: [
      { title: "Production authentication", body: "Proper auth in front of every conversation, not a demo shortcut." },
      { title: "Autoscaling under load", body: "Rebuilt to scale with real traffic instead of a fixed demo environment." },
      { title: "Full observability", body: "Every conversation is monitored end to end, not just logged after the fact." },
    ],
    result:
      "The agent now handles live customer conversations across web and mobile in production, with a security review already signed off.",
    benefits: [
      { title: "Security review signed off", body: "Passed the review a demo-grade agent couldn't have." },
      { title: "Live on web and mobile", body: "Handles real customer conversations across both surfaces." },
      { title: "Production-grade from day one", body: "Built to stay up under real load, not just demo traffic." },
    ],
    techStack: ["Conversational agent framework", "Auth & session management", "Autoscaling infrastructure", "Conversation observability"],
    statValue: "8 wks",
    statLabel: "to live on web and mobile",
    image: "/media/case-food.webp",
    dark: false,
    homeSlot: 3,
  },
  {
    id: "c4",
    slug: "scaling-engineering-simulations-with-cloud-hpc",
    no: "04",
    category: "Cloud & DevOps",
    industry: "Engineering",
    tag: "04 · ENGINEERING · CLOUD",
    title: "Scaling engineering simulations with cloud HPC",
    teaser: "A high-performance AWS environment built for CPU-intensive CFD and GPU-accelerated DEM simulations.",
    client: "Engineering · Industrial simulation",
    engagementLength: "5 weeks, infra rebuild",
    challenge:
      "Their simulation queue was bottlenecked on fixed on-prem hardware: CFD and DEM runs that should take hours were taking days waiting for a slot.",
    challengePoints: [
      "Simulation queue was bottlenecked on fixed on-prem hardware.",
      "CFD and DEM runs that should take hours were taking days waiting for a slot.",
      "Capacity was fixed to the rack, not to the actual workload.",
    ],
    approach:
      "We designed a high-performance AWS environment purpose-built for CPU-intensive CFD and GPU-accelerated DEM workloads, elastic to the queue instead of a fixed rack.",
    solutionPoints: [
      { title: "CPU-optimized CFD environment", body: "Purpose-built AWS environment for CPU-intensive CFD workloads." },
      { title: "GPU-accelerated DEM", body: "Elastic GPU capacity for DEM simulations, provisioned on demand." },
      { title: "Elastic to the queue", body: "Capacity scales to the workload instead of the workload waiting on a fixed rack." },
    ],
    result:
      "Engineers now queue simulations on demand instead of waiting for hardware, with capacity that scales to the workload rather than the other way around.",
    benefits: [
      { title: "Hours, not days", body: "Simulations that waited days for a slot now run on demand." },
      { title: "Elastic capacity", body: "Scales to the workload instead of the workload scaling to fixed hardware." },
      { title: "No more queue bottleneck", body: "Engineers queue simulations on demand instead of waiting for hardware." },
    ],
    techStack: ["AWS HPC infrastructure", "CPU-optimized compute (CFD)", "GPU-accelerated compute (DEM)", "Elastic job scheduling"],
    statValue: "5 wks",
    statLabel: "to an elastic cloud HPC environment",
    image: "/media/case-engineering.webp",
    dark: false,
    homeSlot: 4,
    featured: true,
  },
  {
    id: "c5",
    slug: "cutting-deploy-time-from-hours-to-minutes",
    no: "05",
    category: "Cloud & DevOps",
    industry: "Retail",
    tag: "05 · RETAIL · CLOUD",
    title: "Cutting deploy time from hours to minutes",
    teaser: "A legacy release process rebuilt around CI/CD and infrastructure as code, so shipping stopped depending on one engineer's calendar.",
    client: "Retail · E-commerce platform",
    engagementLength: "4 weeks, infra rebuild",
    challenge:
      "Every release meant one senior engineer manually running a checklist late at night, and a bad deploy could take hours to detect and roll back.",
    challengePoints: [
      "Deploys ran through a manual checklist only one engineer fully understood.",
      "A bad release could take hours to detect and roll back.",
      "Nobody wanted to ship on a Friday, so releases piled up.",
    ],
    approach:
      "We replaced the manual checklist with a CI/CD pipeline and infrastructure as code, plus automated rollback triggered by the same health checks the team already trusted.",
    solutionPoints: [
      { title: "CI/CD pipeline", body: "Every merge to main runs the same automated build, test, and deploy sequence, no manual checklist." },
      { title: "Infrastructure as code", body: "Environments are reproducible from a repo, not a runbook in someone's head." },
      { title: "Automated rollback", body: "A failed health check reverts the release automatically, before an engineer has to notice." },
    ],
    result:
      "Deploys dropped from a multi-hour, one-person process to a 12-minute pipeline anyone on the team can trigger.",
    benefits: [
      { title: "12-minute deploys", body: "Down from a multi-hour manual process." },
      { title: "No more single point of failure", body: "Any engineer on the team can ship a release." },
      { title: "Automatic rollback", body: "Bad releases revert themselves before they reach most users." },
    ],
    techStack: ["AWS", "Terraform / IaC", "CI/CD pipelines", "Automated health checks"],
    statValue: "12 min",
    statLabel: "median deploy time",
    image: "/media/work-blue.webp",
    dark: false,
  },
  {
    id: "c6",
    slug: "an-agent-that-replans-routes-when-a-delivery-falls-through",
    no: "06",
    category: "Agentic AI",
    industry: "Logistics",
    tag: "06 · LOGISTICS · AI",
    title: "An agent that replans routes when a delivery falls through",
    teaser: "A multi-agent system that reassigns and replans delivery routes in real time, instead of a dispatcher doing it by hand.",
    client: "Logistics · Last-mile delivery",
    engagementLength: "7 weeks, one region",
    challenge:
      "When a driver called in or a delivery window slipped, a dispatcher had to manually re-sequence a dozen other routes by hand, under time pressure.",
    challengePoints: [
      "One disruption meant manually re-sequencing a dozen other routes.",
      "Dispatchers made the call under time pressure, with incomplete visibility.",
      "The same disruption pattern repeated daily, with no system learning from it.",
    ],
    approach:
      "We built a multi-agent system that monitors live delivery status, detects a disruption, and re-plans affected routes automatically, with a dispatcher approving before anything changes.",
    solutionPoints: [
      { title: "Live disruption detection", body: "Agents watch delivery status in real time and flag a disruption the moment it happens." },
      { title: "Automatic re-planning", body: "Affected routes are re-sequenced by the agent, not rebuilt by hand under pressure." },
      { title: "Human approval checkpoint", body: "A dispatcher signs off before a changed route goes live." },
    ],
    result:
      "Disruptions that used to cost 20+ minutes of manual re-planning now resolve in under two minutes, with a dispatcher only approving, not building, the fix.",
    benefits: [
      { title: "20+ min saved per disruption", body: "Re-planning that took a dispatcher 20+ minutes now takes under two." },
      { title: "Fewer missed windows", body: "Faster replanning means fewer delivery windows blown by a single disruption." },
      { title: "Dispatcher stays in control", body: "Every change is approved by a human before it ships." },
    ],
    techStack: ["Multi-agent orchestration", "Real-time routing engine", "Guardrail & eval tooling"],
    statValue: "2 min",
    statLabel: "to replan a disrupted route",
    image: "/media/work-red.webp",
    dark: true,
  },
  {
    id: "c7",
    slug: "making-a-contract-library-searchable-in-plain-english",
    no: "07",
    category: "Gen AI & RAG",
    industry: "Legal",
    tag: "07 · LEGAL · GEN AI",
    title: "Making a contract library searchable in plain English",
    teaser: "A retrieval pipeline that lets associates ask a contract library a question and get a cited answer, instead of searching by keyword.",
    client: "Legal · Corporate contracts",
    engagementLength: "5 weeks, single practice group",
    challenge:
      "Associates searched thousands of contracts by keyword and still had to open a dozen documents to confirm one clause was standard.",
    challengePoints: [
      "Keyword search returned dozens of documents for one question.",
      "Confirming a clause was standard meant opening and comparing several contracts by hand.",
      "Nothing traced an answer back to the exact clause it came from.",
    ],
    approach:
      "We indexed the firm's contract library into a retrieval pipeline that answers a plain-English question with the relevant clauses and a citation back to the source document.",
    solutionPoints: [
      { title: "Retrieval pipeline", body: "The full contract library indexed and retrievable by meaning, not just keyword." },
      { title: "Grounded, cited answers", body: "Every answer points back to the exact clause and document it came from." },
      { title: "Evaluation dashboard", body: "Ongoing measurement against a set of questions the practice group actually asks." },
    ],
    result:
      "A question that took an associate 20-30 minutes of manual search now gets a cited answer in under a minute.",
    benefits: [
      { title: "Minutes, not half an hour", body: "Clause lookups that took 20-30 minutes now resolve in under a minute." },
      { title: "Every answer cited", body: "Associates can verify the source clause instead of trusting a summary." },
      { title: "Scales with the library", body: "Adding new contracts doesn't add new manual search time." },
    ],
    techStack: ["Retrieval-augmented generation", "Vector databases", "LLM evaluation harness"],
    statValue: "<1 min",
    statLabel: "to answer a clause lookup",
    image: "/media/work-yellow.webp",
    dark: false,
  },
  {
    id: "c8",
    slug: "proving-an-underwriting-model-before-funding-the-build",
    no: "08",
    category: "AI POC / MVP",
    industry: "Fintech",
    tag: "08 · FINTECH · POC",
    title: "Proving an underwriting model before funding the build",
    teaser: "A scoped proof of concept on real loan data, answering whether an AI underwriting assist could work before the board funded a production build.",
    client: "Fintech · Consumer lending",
    engagementLength: "3 weeks, single workflow",
    challenge:
      "The team believed an AI-assisted underwriting model could speed up approvals, but couldn't get budget without proof it worked on their actual, messy loan data.",
    challengePoints: [
      "Leadership wouldn't fund a build without evidence it worked on real data.",
      "Prior AI demos elsewhere in the business had been thrown away after the pilot.",
      "The team had weeks, not quarters, to make the case.",
    ],
    approach:
      "We built a scoped proof of concept directly against the lender's historical loan data, then gave a direct read-out on accuracy, edge cases, and what production would take.",
    solutionPoints: [
      { title: "Scoped POC on real data", body: "Built and tested against the lender's actual historical loan applications." },
      { title: "Feasibility read-out", body: "A direct answer on where the model performed and where it didn't." },
      { title: "Path to production", body: "Architected so a green light meant extending the POC, not rebuilding it." },
    ],
    result:
      "The board approved production funding off a working proof of concept in three weeks, and the POC's architecture became the first production build.",
    benefits: [
      { title: "Funded off a working proof", body: "Board sign-off came from a real result, not a slide deck." },
      { title: "No thrown-away work", body: "The POC's code became the start of the production system." },
      { title: "Clear-eyed on limits", body: "The read-out was honest about where the model needed guardrails." },
    ],
    techStack: ["Rapid prototyping", "LLM APIs", "Production-readiness review"],
    statValue: "3 wks",
    statLabel: "from idea to board-approved POC",
    image: "/media/case-fintech.webp",
    dark: false,
  },
  {
    id: "c9",
    slug: "a-copilot-that-drafts-the-answer-before-support-has-to",
    no: "09",
    category: "Copilots",
    industry: "SaaS",
    tag: "09 · SAAS · COPILOT",
    title: "A copilot that drafts the answer before support has to",
    teaser: "An in-product copilot that drafts a reply to the same five questions support was answering all day, tuned to the product's own tone.",
    client: "SaaS · HR software",
    engagementLength: "6 weeks, web app",
    challenge:
      "Support tickets were overwhelmingly the same five questions, but every reply was still typed out by hand in a tone that varied by agent.",
    challengePoints: [
      "The same five questions made up most of the support queue.",
      "Every reply was still typed by hand, in a tone that varied by agent.",
      "Users asked mid-workflow, not in a separate help tab.",
    ],
    approach:
      "We embedded a copilot directly in the product that drafts a reply in the team's tone, pulling from the same answers support already gives, with an agent reviewing before it sends.",
    solutionPoints: [
      { title: "Conversation design", body: "Scripted around the actual five questions, not a generic FAQ bot." },
      { title: "In-product integration", body: "Lives inside the app where the user already is, not a separate widget." },
      { title: "Usage analytics", body: "Visibility into which drafts agents edit, so the copilot keeps improving." },
    ],
    result:
      "First-response time on the top five ticket types dropped by more than half, with agents editing instead of writing from scratch.",
    benefits: [
      { title: "50%+ faster first response", body: "On the ticket types that made up most of the queue." },
      { title: "Consistent tone", body: "Every drafted reply matches the same voice, regardless of which agent sends it." },
      { title: "Agents review, not write", body: "Agents edit a drafted answer instead of typing one from scratch." },
    ],
    techStack: ["Conversational agent frameworks", "Product integrations", "Usage analytics"],
    statValue: "50%+",
    statLabel: "faster first response",
    image: "/media/case-health.webp",
    dark: false,
  },
];

export const caseStudyFilters = ["All", "Cloud & DevOps", "Agentic AI", "Gen AI & RAG", "AI POC / MVP", "Copilots"];

// `stripHeight` is the height the hero's roll of logos draws each file at. Every file has its own
// empty margin round the mark, so one height for all would show some marks twice the size of others.
// These were set from each file's measured ink (the visible mark), to give every logo about the same
// optical size: a mark of 28px for a wide wordmark, up to 38px for a square one.
// `height` is the rendered CSS height. `intrinsicWidth`/`intrinsicHeight` are the
// file's own pixel size (the viewBox for the SVG), used to give each <img> a
// width/height attribute pair so the browser reserves the logo's box before it loads.
export const clients = [
  { src: "/media/client-abbi.webp", alt: "Abbi.ai", height: 48, stripHeight: 55, invert: false, intrinsicWidth: 186, intrinsicHeight: 88 },
  { src: "/media/client-dfw.webp", alt: "DFW Logics", height: 56, stripHeight: 48, invert: false, intrinsicWidth: 186, intrinsicHeight: 88 },
  { src: "/media/client-english3.webp", alt: "English3", height: 52, stripHeight: 52, invert: false, intrinsicWidth: 186, intrinsicHeight: 88 },
  { src: "/media/client-seagage.webp", alt: "Seagage", height: 48, stripHeight: 51, invert: false, intrinsicWidth: 186, intrinsicHeight: 88 },
  { src: "/media/client-themagic5.webp", alt: "TheMagic5", height: 42, stripHeight: 59, invert: false, intrinsicWidth: 186, intrinsicHeight: 88 },
  { src: "/media/client-v5.webp", alt: "V5", height: 56, stripHeight: 50, invert: true, intrinsicWidth: 133, intrinsicHeight: 66 },
  { src: "/media/logo-revdau.webp", alt: "RevDau", height: 46, stripHeight: 41, invert: false, intrinsicWidth: 837, intrinsicHeight: 212 },
  { src: "/media/logo-1300.webp", alt: "1300 Group", height: 48, stripHeight: 33, invert: false, intrinsicWidth: 256, intrinsicHeight: 94 },
  { src: "/media/logo-jac.svg", alt: "JAC", height: 44, stripHeight: 38, invert: false, intrinsicWidth: 254, intrinsicHeight: 172 },
];

// The About page shows the same set as a grid. Nine divides evenly into three
// columns, so the grid fills without a ragged last row.
export const aboutClients = clients;

export type TeamMember = {
  name: string;
  role: string;
  photo?: string;
};

export const team: TeamMember[] = [
  { name: "Brijesh", role: "Founder & CEO" },
  { name: "Adnan", role: "AI Engineer" },
  { name: "Arsalan", role: "AI Engineer" },
  { name: "Shabareesh", role: "AI Engineer" },
  { name: "Avnish", role: "AI Engineer" },
  { name: "Prerna", role: "Sales" },
  { name: "Shlok", role: "Digital Marketing Specialist" },
];

export type FAQ = {
  question: string;
  answer: string;
  /** Optional follow-through, for answers that have a page behind them. */
  link?: { href: string; label: string };
};

export const faqs: FAQ[] = [
  {
    question: "How is an engagement priced?",
    answer:
      "You start with a one-week, fixed-fee scoping sprint on a single workflow. If you continue, that fee is credited against the build, so you're never paying twice to find out what we'd build.",
  },
  {
    question: "Who owns the code and IP once we ship?",
    answer:
      "You do. 100% of the code, models, and runbooks we hand over are yours, with no ongoing license or lock-in to us.",
  },
  {
    question: "What happens if the scoping sprint says it's not feasible?",
    answer:
      "You keep the read-out either way. If the numbers don't support building it, we'll tell you that directly instead of talking you into a build.",
  },
  {
    question: "Can you run the system after launch?",
    answer:
      "Yes. Many clients take the code and runbook and run it themselves. Others have us operate it on a monthly plan covering monitoring, eval regression, model upgrades, cost optimisation and on-call. You can start either way and switch later.",
  },
  {
    question: "Our AI is already live but unreliable. Can you help?",
    answer:
      "That's where we're most useful. We start with a scoping sprint on the system you already have, find what's breaking it, and fix the highest-impact issues first.",
  },
  {
    question: "How do you handle our data and security?",
    answer:
      "We work inside your existing infrastructure and access controls wherever possible, sign whatever NDA or DPA your legal team requires, and never train shared models on your data.",
    // The Security page is a genuine sales asset and was previously orphaned —
    // nothing on the site linked to it.
    link: { href: "/security", label: "Read our security posture" },
  },
  {
    question: "Why you rather than hiring in-house, or a larger firm?",
    answer:
      "An in-house AI team is the right answer eventually, and we help you hire it. But it's a 6 to 9 month build before anything ships. A larger firm will staff you a pyramid and bill the learning curve. We are a senior pod that ships one workflow in weeks, which is the fastest way to find out whether it's worth building a team around.",
  },
  {
    question: "Can AWS help fund the first project?",
    answer:
      "Often, yes. We are an AWS Advanced Tier Services Partner and a Well-Architected Partner, which gives us access to AWS funding programmes that can offset part of a proof of concept or migration for eligible workloads. We will tell you in the scoping call whether your project is likely to qualify.",
  },
  {
    question: "Do you work with our existing cloud and tooling?",
    answer:
      "Usually, yes. Most engagements build on the AWS, CI/CD, and data stack you already run rather than asking you to switch. We'll flag it upfront if something doesn't fit.",
  },
  {
    question: "How fast can we actually start?",
    answer:
      "A scoping call is usually available within a few days, and the scoping sprint itself starts the week after that. Most clients see a working thin slice inside a month of that first call.",
  },
];

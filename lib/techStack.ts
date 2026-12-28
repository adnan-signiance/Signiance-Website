/**
 * The tools we build with, as the layers of one stack, top to bottom. These are the same tools the service
 * pages list (lib/data.ts). `id` is the symbol's name in public/media/tech-logos/sprite.svg, which holds every
 * logo in that folder.
 */
export type TechLayer = { name: string; tools: { id: string; name: string }[] };

const t = (id: string, name: string) => ({ id, name });

export const TECH_STACK: TechLayer[] = [
  {
    name: "Your app",
    tools: [t("nextdotjs", "Next.js"), t("vercel", "Vercel"), t("auth0", "Auth0"), t("slack", "Slack"), t("hubspot", "HubSpot"), t("mixpanel", "Mixpanel")],
  },
  {
    name: "Models and agents",
    tools: [
      t("openai", "OpenAI"),
      t("anthropic", "Anthropic"),
      t("langchain", "LangChain"),
      t("huggingface", "Hugging Face"),
      t("python", "Python"),
      t("fastapi", "FastAPI"),
    ],
  },
  {
    name: "Data and search",
    tools: [t("postgresql", "PostgreSQL"), t("qdrant", "Qdrant"), t("redis", "Redis"), t("elasticsearch", "Elasticsearch"), t("jupyter", "Jupyter")],
  },
  {
    name: "Releases and monitoring",
    tools: [t("github", "GitHub"), t("githubactions", "GitHub Actions"), t("grafana", "Grafana"), t("prometheus", "Prometheus")],
  },
  {
    name: "Cloud",
    tools: [t("amazonaws", "AWS"), t("kubernetes", "Kubernetes"), t("docker", "Docker"), t("terraform", "Terraform"), t("helm", "Helm"), t("ansible", "Ansible")],
  },
];

/** The layer that stands open when the section arrives. */
export const TECH_OPEN = 1;

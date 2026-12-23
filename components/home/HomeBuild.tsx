import Link from "next/link";
import Section from "./Section";
import { OnCallArt, SERVICE_ART } from "../iso/art";
import { services } from "@/lib/data";

/** What each practice does for the reader, said plainly under its name. */
const PLAIN: Record<string, string> = {
  "agentic-ai-development": "Hand routine work to AI agents",
  "gen-ai-rag-solutions": "Get answers from your own files",
  "ai-poc-mvp-development": "Test your idea in weeks",
  "copilots-conversational-ai": "Put an assistant in your product",
  "cloud-architecture-devops": "Build on a cloud that holds up",
};
const GROUND = ["", " iso--dark", "", " iso--volt", "", " iso--ink"];

/** The five practices and the run plan: a picture, the name, and what it does for you. */
export default function HomeBuild() {
  const cells = [
    ...services.map((s) => ({ key: s.id, href: `/services/${s.slug}`, title: s.title, plain: PLAIN[s.slug], body: s.body, Art: SERVICE_ART[s.slug] })),
    {
      key: "run",
      href: "/how-we-work",
      title: "Managed Operations",
      plain: "Keep it all running",
      body: "Monitoring, eval regression, model upgrades, cost tuning and on-call, on a monthly plan. Or take the code and runbook and run it yourselves.",
      Art: OnCallArt,
    },
  ];

  return (
    <Section id="services" className="hv-build" labelledBy="hv-build-h">
      <div className="hv-build-head">
        <h2 id="hv-build-h" className="hv-h2" data-r>
          What we build
        </h2>
        <Link href="/services" className="hv-link hv-link--line" data-r>
          All services
        </Link>
      </div>
      <div className="hv-cells">
        {cells.map(({ key, href, title, plain, body, Art }, i) => (
          <article key={key} className={`hv-cell hv-cell--${i}`} data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <div className="hv-cell-art">{Art ? <Art className={GROUND[i]?.trim()} /> : null}</div>
            <div className="hv-cell-text">
              <h3 className="hv-h3">
                <Link href={href} className="hv-cell-link">
                  {title}
                </Link>
              </h3>
              {plain && <p className="hv-cell-plain">{plain}</p>}
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

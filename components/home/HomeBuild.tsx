import Link from "next/link";
import Section from "./Section";
import { AgentTrace, CitedAnswer, DraftReply, OnCall, Pipeline, ReadOut } from "./Fragments";
import { services } from "@/lib/data";

const FRAGMENTS: Record<string, () => React.ReactElement> = {
  "agentic-ai-development": AgentTrace,
  "gen-ai-rag-solutions": CitedAnswer,
  "ai-poc-mvp-development": ReadOut,
  "copilots-conversational-ai": DraftReply,
  "cloud-architecture-devops": Pipeline,
};

/**
 * The five practices and the run plan, each cell holding an example screen of the system it ships. The
 * fragments alternate top and bottom across the rows, so they form a checkerboard.
 */
export default function HomeBuild() {
  const cells = [
    ...services.map((s) => ({ key: s.id, href: `/services/${s.slug}`, title: s.homeTitle ?? s.title, body: s.body, Frag: FRAGMENTS[s.slug] })),
    {
      key: "run",
      href: "/how-we-work",
      title: "Running it for you",
      body: "Monitoring, eval regression, model upgrades, cost tuning and on-call, on a monthly plan. Or take the code and runbook and run it yourselves.",
      Frag: OnCall,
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
        {cells.map(({ key, href, title, body, Frag }, i) => {
          const flip = (i < 3 ? i % 2 === 1 : i % 2 === 0) ? " hv-cell--flip" : "";
          return (
            <article key={key} className={`hv-cell${flip}`} data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <div className="hv-cell-text">
                <h3 className="hv-h3">
                  <Link href={href} className="hv-cell-link">
                    {title}
                  </Link>
                </h3>
                <p>{body}</p>
              </div>
              <div className="hv-cell-frag">{Frag ? <Frag /> : null}</div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

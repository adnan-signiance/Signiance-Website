import Link from "next/link";
import Section from "./Section";
import { SERVICE_ART } from "../iso/art";
import { services } from "@/lib/data";

/** Each practice's tile, in the order of `services`: its one line, its place and colour in the bento
 *  (home-iso.css), and the figure's ground to match. */
const TILES: Record<string, { line: string; look: string; ground: string }> = {
  "agentic-ai-development": { line: "Agents that finish the work for you.", look: "hv-cell--wide hv-cell--brand", ground: "iso--dark" },
  "gen-ai-rag-solutions": { line: "Answers from your own files.", look: "hv-cell--pale", ground: "" },
  "ai-poc-mvp-development": { line: "Your idea, working in weeks.", look: "hv-cell--mid", ground: "iso--dark" },
  "copilots-conversational-ai": { line: "An assistant inside your product.", look: "hv-cell--volt", ground: "iso--volt" },
  "cloud-architecture-devops": { line: "A cloud built to stay up.", look: "", ground: "" },
  "ai-security": { line: "We break your AI before attackers do.", look: "hv-cell--wide hv-cell--ink", ground: "iso--ink" },
};

/** The practices: a picture, the name, and one line on what it does for you. The whole tile is the link. */
export default function HomeBuild() {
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
        {services.map((s, i) => {
          const tile = TILES[s.slug];
          const Art = SERVICE_ART[s.slug];
          return (
            <article key={s.id} className={`hv-cell ${tile?.look ?? ""}`.trim()} data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <div className="hv-cell-art">{Art ? <Art className={tile?.ground} /> : null}</div>
              <div className="hv-cell-text">
                <h3 className="hv-h3">
                  <Link href={`/services/${s.slug}`} className="hv-cell-link">
                    {s.navLabel}
                  </Link>
                </h3>
                <p>{tile?.line ?? s.short}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

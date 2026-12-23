import Image from "next/image";
import Section from "./Section";
import { clients, metrics } from "@/lib/data";

/** One run of the marks. The strip holds it twice; the second is for the loop only, so it is silent. */
function Marks({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="hv-proof-run" aria-hidden={copy || undefined}>
      {clients.map((c) => (
        <li key={c.alt}>
          <Image
            src={c.src}
            alt={copy ? "" : c.alt}
            width={c.intrinsicWidth}
            height={c.intrinsicHeight}
            loading="eager"
            className={`hv-logo${c.src.includes("revdau") ? " hv-logo--flat" : c.src.includes("1300") ? " hv-logo--grey" : ""}`}
            style={{ "--lh": c.stripHeight / 50 } as React.CSSProperties}
          />
        </li>
      ))}
    </ul>
  );
}

/** The teams behind the work: a Pine block with the heading, and their marks, each in its own Volt outline, passing behind it. */
export default function HomeProof() {
  const count = metrics.find((m) => /startups|teams/i.test(m.label))?.value ?? "20+";
  return (
    <Section board className="hv-proof" labelledBy="hv-proof-h">
      <div className="hv-proof-head" data-r>
        <h2 id="hv-proof-h" className="hv-h2">
          Teams we&apos;ve shipped for
        </h2>
        <p className="hv-proof-note">Some of our {count} startups and teams</p>
      </div>
      <div className="hv-proof-strip">
        <div className="hv-proof-track">
          <Marks />
          <Marks copy />
        </div>
      </div>
    </Section>
  );
}

import Image from "next/image";
import Section from "./Section";
import { clients, metrics } from "@/lib/data";

/** The teams behind the work, as large marks on tiles, with the AWS tier beside them. */
export default function HomeProof() {
  const teams = metrics.find((m) => /startups|teams/i.test(m.label))?.value ?? "20+";
  return (
    <Section board className="hv-proof" labelledBy="hv-proof-h">
      <div className="hv-proof-head" data-r>
        <h2 id="hv-proof-h" className="hv-h2">
          Teams we&apos;ve shipped for
        </h2>
        <p className="hv-proof-note">Some of the {teams} startups and teams we&apos;ve shipped for, and the AWS tier we hold.</p>
      </div>
      {clients.map((c, i) => (
        <div key={c.alt} className="hv-proof-tile" data-r style={{ "--d": `${(i % 5) * 60}ms` } as React.CSSProperties}>
          <Image
            src={c.src}
            alt={c.alt}
            width={c.intrinsicWidth}
            height={c.intrinsicHeight}
            className={c.src.includes("revdau") ? "hv-logo hv-logo--flat" : c.src.includes("1300") ? "hv-logo hv-logo--grey" : "hv-logo"}
            style={{ "--lh": c.stripHeight / 50 } as React.CSSProperties}
          />
        </div>
      ))}
      <div className="hv-proof-tile hv-proof-tile--aws" data-r>
        <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner, Advanced Tier Services" width={1000} height={1000} className="hv-aws" />
      </div>
    </Section>
  );
}

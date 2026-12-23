import Image from "next/image";
import Link from "next/link";
import Section from "./home/Section";
import Figures from "./board/Figures";
import { BoardHero, later } from "./board/kit";
import { CratesArt } from "./iso/art";
import type { CaseStudyEntry } from "@/lib/data";

/** Case studies: nine crates for nine projects, the four figures they add up to, and one story up front. */
export default function CaseStudiesHero({ featured }: { featured?: CaseStudyEntry }) {
  return (
    <>
      <BoardHero
        title="The work behind the numbers"
        art={CratesArt}
        tone="volt"
        lead={
          <p>
            Every engagement below was measured against a number the client cared about, not a vanity metric.
          </p>
        }
      >
        <Link href="#featured" className="btn-hero-primary hv-press">
          See all engagements
        </Link>
      </BoardHero>

      <Figures />

      {featured ? (
        <Section className="bd-featured-row" labelledBy="bd-featured-h">
          <Link href={`/case-studies/${featured.slug}`} className="bd-featured">
            <span className="bd-featured-photo" data-r>
              <Image src={featured.image} alt="" fill sizes="(max-width: 1023px) 100vw, 740px" className="bd-photo" />
            </span>
            <span className="bd-featured-text bd-t--pine" data-r style={later(1)}>
              <span>
                <h2 id="bd-featured-h" className="hv-h2">
                  {featured.title}
                </h2>
                <span className="hv-lead">{featured.teaser}</span>
              </span>
              <span>
                {featured.statValue ? (
                  <span className="bd-case-stat">
                    <strong>{featured.statValue}</strong> {featured.statLabel}
                  </span>
                ) : null}
                <span>
                  <span className="hv-btn hv-btn--paper">Read the full story</span>
                </span>
              </span>
            </span>
          </Link>
        </Section>
      ) : null}
    </>
  );
}

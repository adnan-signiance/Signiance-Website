import Link from "next/link";
import CornerDots from "./CornerDots";
import CaseStudies from "./CaseStudies";
import { getCaseStudies, pickHome } from "@/lib/content/caseStudies";
import { RevealHeading } from "./Reveal";
import Icon from "./Icon";
import { NavArrowRight } from "iconoir-react";

export default async function CaseStudiesSection() {
  const entries = pickHome(await getCaseStudies());

  return (
    <section
      className="home-section home-cases"
      style={{
        position: "relative",
        borderBottom: "1px solid var(--color-line)",
        padding: "var(--section-pt) var(--pad-x) var(--section-pb)",
      }}
    >
      <div className="section-head">
        <div className="section-head-main">
          <RevealHeading
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "var(--fs-h2)",
              lineHeight: 1.04,
              letterSpacing: "var(--tracking-tight)",
              margin: 0,
              textWrap: "balance",
            }}
          >
            Built. Shipped. Proven.
          </RevealHeading>
        </div>
        <Link href="/case-studies" className="btn-primary cs-cta-head">
          <span className="btn-primary-arrow-in">
            <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
          </span>
          <span className="btn-primary-label">See all case studies</span>
          <span className="btn-primary-arrow-out">
            <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
          </span>
        </Link>
      </div>

      <div style={{ marginTop: "clamp(24px, 3.4vw, 40px)" }}>
        <CaseStudies entries={entries} />
      </div>

      {/* On a phone the button moves from beside the title to the end of the cards, where
          "see more" belongs. Two copies, one hidden at each size, so neither layout has
          to reorder the other. */}
      <div className="cs-cta-foot">
        <Link href="/case-studies" className="btn-primary">
          <span className="btn-primary-arrow-in">
            <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
          </span>
          <span className="btn-primary-label">See all case studies</span>
          <span className="btn-primary-arrow-out">
            <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
          </span>
        </Link>
      </div>

      <CornerDots />
    </section>
  );
}

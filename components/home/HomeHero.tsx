import Section from "./Section";
import { READINESS_HREF, subhead } from "@/lib/data";
import CtaArrow from "../CtaArrow";
import { LineArt } from "../iso/art";

/**
 * The first screen: the headline, one sentence and the two actions, centred on the page's ground,
 * and under them the line that takes a pilot to production.
 */
export default function HomeHero() {
  return (
    <Section board className="hv-hero" labelledBy="hv-h1">
      <div className="hv-hero-copy">
        <h1 id="hv-h1" className="hv-hero-h1">
          <span className="hv-line">
            <span style={{ "--i": 0 } as React.CSSProperties}>Your AI pilot works.</span>
          </span>
          <span className="hv-line">
            <span style={{ "--i": 1 } as React.CSSProperties}>It&apos;s still a pilot.</span>
          </span>
        </h1>
        <p className="hv-hero-lead hv-load" style={{ "--d": "380ms" } as React.CSSProperties}>
          {subhead}
        </p>
        <div className="hv-hero-actions hv-load" style={{ "--d": "480ms" } as React.CSSProperties}>
          <a href="#contact" className="btn-hero-primary hv-press">
            <CtaArrow>Book a scoping call</CtaArrow>
          </a>
          <a href={READINESS_HREF} className="btn-hero-outline btn-hero-soft hv-press">
            <CtaArrow>Check your AI production readiness</CtaArrow>
          </a>
        </div>
      </div>
      <div className="hv-hero-line" aria-hidden="true">
        <div className="hv-hero-pan">
          <LineArt />
        </div>
      </div>
    </Section>
  );
}

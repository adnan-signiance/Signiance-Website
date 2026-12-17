import Image from "next/image";
import Section from "./Section";
import { READINESS_HREF, subhead } from "@/lib/data";

const arrow = (
  <span className="hv-hero-arr" aria-hidden="true">
    →
  </span>
);

/**
 * The first screen, with the same words, sizes and actions as the /preview hero: the copy at the bottom
 * left on the page's white ground, the figure standing on the section's bottom line at the right.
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
          <a href="#contact" className="hv-hero-btn">
            Book a scoping call {arrow}
          </a>
          <a href={READINESS_HREF} className="hv-hero-link">
            Check your AI production readiness {arrow}
          </a>
        </div>
      </div>

      <div className="hv-hero-figure">
        <Image
          src="/home/hero-visor.webp"
          alt="A figure in a dark helmet whose visor shows lines of code and system readouts"
          width={512}
          height={768}
          priority
          unoptimized /* already a 40KB WebP at its full 512px; resizing only made it softer */
        />
      </div>
    </Section>
  );
}

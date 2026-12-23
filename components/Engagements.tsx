import Link from "next/link";
import CornerDots from "./CornerDots";
import { Reveal, RevealGroup, RevealHeading, RevealItem } from "./Reveal";
import { models } from "@/lib/data";
import Icon from "./Icon";
import { Check, Clock, NavArrowRight } from "iconoir-react";

export default function Engagements() {
  return (
    <section
      id="engage"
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
            Three ways to work with us
          </RevealHeading>
        </div>
        <Reveal as="p" className="section-head-note" delay={0.15}>
          Start small, scale only if the outcome lands.
          <br />
          No annual lock-in, no bench time on your invoice.
        </Reveal>
      </div>

      <div style={{ position: "relative", margin: "24px var(--bleed) 0", padding: "0 var(--pad-x)" }}>
        <RevealGroup className="grid-engagements" stagger={0.12}>
          {models.map((m, i) => (
            <RevealItem key={m.name} className="engagement-col">
              {i > 0 && (
                <>
                  <span
                    className="engagement-col-dot engagement-col-dot-start"
                    style={{
                      position: "absolute",
                      left: -7.5,
                      top: -7.5,
                      width: 15,
                      height: 15,
                      background: "var(--color-white)",
                      display: "grid",
                      placeItems: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <span className="plus-mark" />
                  </span>
                  <span
                    className="engagement-col-dot engagement-col-dot-end"
                    style={{
                      position: "absolute",
                      left: -7.5,
                      bottom: -7.5,
                      width: 15,
                      height: 15,
                      background: "var(--color-white)",
                      display: "grid",
                      placeItems: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <span className="plus-mark" />
                  </span>
                </>
              )}
              <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: "var(--fs-h3)",
                    letterSpacing: "var(--tracking-snug)",
                    margin: 0,
                  }}
                >
                  {m.name}
                </h3>
                <span style={{ fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--color-accent)", whiteSpace: "nowrap" }}>{m.badge}</span>
              </div>
              <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center", gap: 8, fontSize: "var(--fs-base)", fontWeight: 500, color: "var(--color-ink)" }}>
                <Icon as={Clock} size={16} style={{ color: "var(--color-accent)" }} />
                <span style={{ whiteSpace: "nowrap" }}>{m.duration}</span>
              </div>
              <p style={{ flex: "0 0 auto", margin: 0, fontSize: "var(--fs-base)", lineHeight: 1.6, color: "var(--color-text)" }}>{m.body}</p>
              <div
                style={{
                  flex: "0 0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                  paddingTop: 14,
                  borderTop: "1px solid var(--color-line)",
                }}
              >
                {m.includes.map((i) => (
                  <div key={i} style={{ flex: "0 0 auto", display: "flex", gap: 9, alignItems: "flex-start", fontSize: "var(--fs-base)", lineHeight: 1.5, color: "var(--color-ink-soft)" }}>
                    <Icon as={Check} size={16} style={{ flex: "0 0 auto", marginTop: 3, color: "var(--color-accent)" }} />
                    <span>{i}</span>
                  </div>
                ))}
              </div>
              {/* Root-relative, not a bare `#contact`: the booking section lives
                  on the homepage, and this block now renders on /how-we-work
                  where that anchor has no target. */}
              <Link href="/#contact" className="btn-primary" style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                <span className="btn-primary-arrow-in">
                  <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
                </span>
                <span className="btn-primary-label">{m.cta}</span>
                <span className="btn-primary-arrow-out">
                  <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-tint)" }} />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <CornerDots />
    </section>
  );
}

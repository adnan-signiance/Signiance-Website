"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "demo" | "production";

/**
 * The hero's live thing: the kind of production board Signiance hands over with a system, filled in for
 * one example support agent. In Demo each row shows one of the five ways a pilot stalls; in Production
 * the same row shows the fix. The figures are an illustration, and the board says so in its title: they
 * are not a client's results. It flips to Production once, shortly after load, unless the visitor has
 * already touched it or asked for reduced motion; after that the switch is theirs.
 *
 * Without script the board renders in its Demo state with both buttons visible; the rows read as the
 * list of failure modes, which is still true content.
 */
const ROWS: {
  key: string;
  demo: string;
  prod: string;
  demoTag: string;
  prodTag: string;
  spark?: true;
}[] = [
  { key: "Evals on real data", demo: "Checked by eye on a few test prompts", prod: "Real cases run on every change", demoTag: "Gamble", prodTag: "Gated" },
  { key: "Traces", demo: "Bad answers go unseen", prod: "Every answer traced", demoTag: "Blind", prodTag: "Live" },
  { key: "Cost per answer", demo: "Unknown, and rising", prod: "Tracked, with a budget alert", demoTag: "No owner", prodTag: "Owned", spark: true },
  { key: "Guardrails", demo: "None", prod: "PII redaction, limits, handoff", demoTag: "Open", prodTag: "On" },
  { key: "Security review", demo: "Questionnaire unanswered", prod: "Answered and signed off", demoTag: "Blocked", prodTag: "Passed" },
  { key: "On call", demo: "Nobody", prod: "Signiance, or your own team", demoTag: "None", prodTag: "Covered" },
];

export default function LiveBoard() {
  const [mode, setMode] = useState<Mode>("demo");
  const touched = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(
      () => {
        if (!touched.current) setMode("production");
      },
      reduce ? 0 : 1900,
    );
    return () => window.clearTimeout(id);
  }, []);

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  const prod = mode === "production";

  return (
    <div className="hv-lb" data-ui data-mode={mode}>
      <div className="hv-lb-head">
        <div>
          <p className="hv-lb-name">Example: a support agent</p>
          <p className="hv-lb-sub">The production board we hand over</p>
        </div>
        <div className="hv-lb-switch" role="group" aria-label="Show the example as">
          <button type="button" aria-pressed={!prod} onClick={() => choose("demo")}>
            Demo
          </button>
          <button type="button" aria-pressed={prod} onClick={() => choose("production")}>
            Production
          </button>
        </div>
      </div>

      <ul className="hv-lb-rows" aria-live="polite">
        {ROWS.map((r, i) => (
          <li key={r.key} className="hv-lb-row" style={{ "--i": i } as React.CSSProperties}>
            <span className="hv-lb-k">{r.key}</span>
            <span className="hv-lb-v">
              <span className="hv-lb-swap hv-lb-swap--demo" aria-hidden={prod}>
                {r.spark ? <Spark rising /> : null}
                {r.demo}
              </span>
              <span className="hv-lb-swap hv-lb-swap--prod" aria-hidden={!prod}>
                {r.spark ? <Spark /> : null}
                {r.prod}
              </span>
            </span>
            <span className="hv-lb-tag">
              <span className="hv-lb-swap hv-lb-swap--demo" aria-hidden={prod}>
                {r.demoTag}
              </span>
              <span className="hv-lb-swap hv-lb-swap--prod" aria-hidden={!prod}>
                {r.prodTag}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <p className="hv-lb-foot">
        <span>Ready for real users</span>
        <span className="hv-lb-verdict">
          <span className="hv-lb-swap hv-lb-swap--demo" aria-hidden={prod}>
            No
          </span>
          <span className="hv-lb-swap hv-lb-swap--prod" aria-hidden={!prod}>
            Yes
          </span>
        </span>
      </p>
    </div>
  );
}

/** Cost per answer over a month: climbing with no owner, or held under a budget. A shape, not data. */
function Spark({ rising = false }: { rising?: boolean }) {
  const d = rising
    ? "M1 17 L9 16 L17 15 L25 15 L33 12 L41 11 L49 8 L57 6 L63 2"
    : "M1 6 L9 7 L17 9 L25 10 L33 11 L41 11 L49 12 L57 11 L63 12";
  return (
    <svg className="hv-lb-spark" viewBox="0 0 64 19" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

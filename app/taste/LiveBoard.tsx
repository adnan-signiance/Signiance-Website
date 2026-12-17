"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "demo" | "production";

/**
 * The hero's live thing: the production board Signiance hands over with a system, for one sample
 * support agent. In Demo each row shows one of the five ways a pilot stalls; in Production the same
 * row shows the fix. It flips to Production once, shortly after load, unless the visitor has already
 * touched it or asked for reduced motion; after that the switch is theirs.
 */
const ROWS: {
  key: string;
  demo: string;
  prod: string;
  demoTag: string;
  prodTag: string;
  spark?: true;
}[] = [
  { key: "Evals on real data", demo: "Checked by eye on 40 test prompts", prod: "1,184 of 1,200 real cases pass", demoTag: "Gamble", prodTag: "Gated" },
  { key: "Traces", demo: "Bad answers go unseen", prod: "Every answer traced and searchable", demoTag: "Blind", prodTag: "Live" },
  { key: "Cost per answer", demo: "$0.042 and rising", prod: "$0.029, budget alert set", demoTag: "No owner", prodTag: "Owned", spark: true },
  { key: "Guardrails", demo: "None", prod: "PII redaction, action limits, handoff", demoTag: "Open", prodTag: "On" },
  { key: "Security review", demo: "Questionnaire unanswered", prod: "Signed off", demoTag: "Blocked", prodTag: "Passed" },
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
    <div className="tx-lb" data-ui data-mode={mode}>
      <div className="tx-lb-head">
        <div>
          <p className="tx-lb-name">Support agent</p>
          <p className="tx-lb-sub">The board we hand over</p>
        </div>
        <div className="tx-lb-switch" role="group" aria-label="Show the system as">
          <button type="button" aria-pressed={!prod} onClick={() => choose("demo")}>
            Demo
          </button>
          <button type="button" aria-pressed={prod} onClick={() => choose("production")}>
            Production
          </button>
        </div>
      </div>

      <ul className="tx-lb-rows" aria-live="polite">
        {ROWS.map((r, i) => (
          <li key={r.key} className="tx-lb-row" style={{ "--i": i } as React.CSSProperties}>
            <span className="tx-lb-k">{r.key}</span>
            <span className="tx-lb-v">
              <span className="tx-lb-swap tx-lb-swap--demo" aria-hidden={prod}>
                {r.spark ? <Spark rising /> : null}
                {r.demo}
              </span>
              <span className="tx-lb-swap tx-lb-swap--prod" aria-hidden={!prod}>
                {r.spark ? <Spark /> : null}
                {r.prod}
              </span>
            </span>
            <span className="tx-lb-tag">
              <span className="tx-lb-swap tx-lb-swap--demo" aria-hidden={prod}>
                {r.demoTag}
              </span>
              <span className="tx-lb-swap tx-lb-swap--prod" aria-hidden={!prod}>
                {r.prodTag}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <p className="tx-lb-foot">
        <span>Ready for real users</span>
        <span className="tx-lb-verdict">
          <span className="tx-lb-swap tx-lb-swap--demo" aria-hidden={prod}>
            No
          </span>
          <span className="tx-lb-swap tx-lb-swap--prod" aria-hidden={!prod}>
            Yes
          </span>
        </span>
      </p>
    </div>
  );
}

/** Thirty days of cost per answer: climbing with no owner, or held under a budget. */
function Spark({ rising = false }: { rising?: boolean }) {
  const d = rising
    ? "M1 17 L9 16 L17 15 L25 15 L33 12 L41 11 L49 8 L57 6 L63 2"
    : "M1 6 L9 7 L17 9 L25 10 L33 11 L41 11 L49 12 L57 11 L63 12";
  return (
    <svg className="tx-lb-spark" viewBox="0 0 64 19" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

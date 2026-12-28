"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "iconoir-react";
import Icon from "../Icon";

/**
 * One feature on its way through Kiro, in four stages. It plays through once when it comes into view, and
 * stops for good the moment the visitor picks a stage. The panel is an example, and says so. Without script
 * the four stages still read in full; the panel shows the first.
 */
const STAGES = [
  { title: "You say what you want", body: "In your own words, the way you'd tell a teammate." },
  { title: "Kiro writes the plan", body: "What it should do, how it will work, and the list of tasks." },
  { title: "Agents build and test it", body: "Task by task. A failing test can't be skipped." },
  { title: "You review and ship", body: "The work arrives with its proof. A person signs it off." },
];

const FILES = [
  ["requirements.md", "12 user stories"],
  ["design.md", "Data model and APIs"],
  ["tasks.md", "9 tasks, in order"],
];
const WORK = [
  ["Plan task 8, the metering service", true],
  ["Write billing/meter.ts", true],
  ["Run tests over hundreds of cases", true],
  ["Review for anything it broke", false],
] as const;

export default function KiroRun() {
  const [at, setAt] = useState(0);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setInterval(() => setAt((n) => Math.min(n + 1, STAGES.length - 1)), 2600);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [touched]);

  const choose = (i: number) => {
    setTouched(true);
    setAt(i);
  };

  return (
    <div className="kr" ref={ref}>
      <ol className="kr-stages">
        {STAGES.map((s, i) => (
          <li key={s.title}>
            <button type="button" className="kr-stage" aria-pressed={i === at} aria-controls="kr-screen" onClick={() => choose(i)}>
              <span className="kr-stage-t">{s.title}</span>
              <span>{s.body}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="kr-field bd-t--pine">
        <div className="hv-ui kr-screen" id="kr-screen" data-ui aria-live={touched ? "polite" : "off"}>
          <p className="kr-goal">
            <span className="hv-ui-dim">Example</span>
            <span className="hv-ui-title">Add usage-based billing to our SaaS app</span>
          </p>
          <div className="kr-views">
            <div className="kr-view" data-on={at === 0 || undefined}>
              <p className="kr-say">Add usage-based billing to our SaaS app. Charge by API calls, and show each customer what they have used.</p>
              <p className="hv-ui-btn hv-ui-btn--solid kr-end">Start</p>
            </div>
            <div className="kr-view" data-on={at === 1 || undefined}>
              <ul className="hv-ui-steps">
                {FILES.map(([name, what]) => (
                  <li key={name}>
                    <Icon as={Check} size={16} className="hv-ui-check" />
                    <span className="hv-ui-title">{name}</span>
                    <span className="hv-ui-dim">{what}</span>
                  </li>
                ))}
              </ul>
              <p className="kr-say">As a customer, I want to see my usage so the bill is never a surprise.</p>
            </div>
            <div className="kr-view" data-on={at === 2 || undefined}>
              <ul className="hv-ui-steps">
                {WORK.map(([what, done]) => (
                  <li key={what} className={done ? undefined : "hv-ui-wait"}>
                    {done ? <Icon as={Check} size={16} className="hv-ui-check" /> : <span className="hv-ui-dot" />}
                    <span>{what}</span>
                    <span className="hv-ui-dim">{done ? "Done" : "Running"}</span>
                  </li>
                ))}
              </ul>
              <div className="kr-bar" aria-hidden="true">
                <span />
              </div>
              <p className="hv-ui-num">7 of 9 tasks done</p>
            </div>
            <div className="kr-view" data-on={at === 3 || undefined}>
              <p className="kr-ready">Pull request ready</p>
              <ul className="hv-ui-steps">
                {["All 9 tasks done", "Every test passed", "Nothing else broke"].map((t) => (
                  <li key={t}>
                    <Icon as={Check} size={16} className="hv-ui-check" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="hv-ui-actions">
                <span className="hv-ui-btn hv-ui-btn--solid">Approve</span>
                <span className="hv-ui-btn">Ask for changes</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

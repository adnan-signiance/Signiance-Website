"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Section from "./Section";
import { QuestionArt } from "../iso/art";
import { faqs } from "@/lib/data";

/**
 * Questions on the left, one answer on the right; the answer follows the question the reader points at,
 * clicks or tabs to. Each answer sits in the markup straight after its question, so on a phone (one
 * column) it opens beneath it, and on a wide screen the grid stacks every answer in the right-hand
 * column and shows the selected one. The FAQ structured data is set by the page.
 */
export default function HomeFaq() {
  const [active, setActive] = useState(0);
  const base = useId();

  return (
    <Section id="faq" className="hv-faq" labelledBy="hv-faq-h">
      <div className="hv-faq-grid" style={{ "--n": faqs.length } as React.CSSProperties}>
        <h2 id="hv-faq-h" className="hv-h2 hv-faq-h" data-r>
          Questions
        </h2>
        {faqs.map((f, i) => {
          const on = i === active;
          return (
            <div key={f.question} className={`hv-faq-item${on ? " is-on" : ""}`}>
              <h3 className="hv-faq-qh" style={{ "--r": i + 2 } as React.CSSProperties}>
                <button
                  type="button"
                  className="hv-faq-q"
                  id={`${base}-q${i}`}
                  aria-expanded={on}
                  aria-controls={`${base}-a${i}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="hv-faq-dot" aria-hidden="true" />
                  <span>{f.question}</span>
                </button>
              </h3>
              <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} className="hv-faq-a" hidden={!on}>
                <p>{f.answer}</p>
                {f.link ? (
                  <Link href={f.link.href} className="hv-link hv-link--line">
                    {f.link.label}
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}
        <div className="hv-faq-art">
          <QuestionArt />
        </div>
      </div>
    </Section>
  );
}

import Link from "next/link";
import Section from "./Section";
import { steps } from "@/lib/data";

const WHEN = ["The first week", "The second week", "The third week", "Then, for as long as it runs"];

/**
 * The engagement as its own progress bar: three one-week stages and the long run after them, each
 * segment as wide as the time it takes.
 */
export default function HomeHow() {
  return (
    <Section id="how" className="hv-how" labelledBy="hv-how-h">
      <div className="hv-how-head">
        <h2 id="hv-how-h" className="hv-hbig" data-r>
          One workflow at a time
        </h2>
        <Link href="/how-we-work" className="hv-link hv-link--line" data-r>
          How we work, in detail
        </Link>
      </div>
      <ol className="hv-stages" data-ui>
        {steps.map((s, i) => (
          <li
            key={s.n}
            className={`hv-stage hv-stage--${i}`}
            data-r
            style={{ "--grow": i < 3 ? 1 : 2.3, "--d": `${i * 110}ms` } as React.CSSProperties}
          >
            <div className="hv-stage-fill">
              <span className="hv-stage-dur">{WHEN[i]}</span>
            </div>
            <div className="hv-stage-note">
              <h3 className="hv-h3">{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

import Link from "next/link";
import Section from "./Section";
import { getCaseStudies } from "@/lib/content/caseStudies";

const GROW = [5, 3, 4, 3, 5, 4, 4, 3, 5];
const TONE = ["accent", "deep", "pale", "deep", "mid", "deep", "paper", "deep", "accent"];

/**
 * The work, as an uneven wall of tiles on the dark field: each study shows the one number it moved, at
 * the size of a headline, with its title and terms beneath. Rows have different heights and widths, so
 * no edge lines up from one row to the next.
 */
export default async function HomeWork() {
  const studies = (await getCaseStudies()).slice(0, 9);
  const rows: (typeof studies)[] = [];
  for (let i = 0; i < studies.length; i += 3) rows.push(studies.slice(i, i + 3));

  return (
    <Section id="work" className="hv-work" labelledBy="hv-work-h">
      <div className="hv-work-head">
        <h2 id="hv-work-h" className="hv-hbig" data-r>
          Shipped
        </h2>
        <Link href="/case-studies" className="hv-link hv-link--line" data-r>
          All case studies
        </Link>
      </div>
      <div className="hv-wall">
        {rows.map((row, ri) => (
          <div key={ri} className={`hv-wall-row hv-wall-row--${ri % 3}`}>
            {row.map((c, ci) => {
              const i = ri * 3 + ci;
              return (
                <Link
                  key={c.id}
                  href={`/case-studies/${c.slug}`}
                  className={`hv-wk hv-wk--${TONE[i % TONE.length]}`}
                  data-r
                  style={{ "--gr": GROW[i % GROW.length], "--d": `${ci * 80}ms` } as React.CSSProperties}
                >
                  <span className="hv-wk-fig">
                    <span className="hv-wk-figv">{c.statValue ?? c.category}</span>
                    {c.statLabel ? <span className="hv-wk-figl">{c.statLabel}</span> : null}
                  </span>
                  <span className="hv-wk-cap">
                    <span className="hv-wk-title">{c.title}</span>
                    <span className="hv-wk-meta">
                      {c.industry}, {c.engagementLength}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </Section>
  );
}

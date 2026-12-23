import type { ReactNode } from "react";
import Section from "./home/Section";
import { BoardHero, type Art, type Tone } from "./board/kit";

export type LegalSection = {
  heading: string;
  body: (string | { list: string[] })[];
};

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * A policy page: what it covers and when it was last updated, then the clauses in one column with their
 * index beside them. `children` sit between the two, for a page with something to show first.
 */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
  art,
  tone,
  children,
}: {
  /** Kept so existing pages need no change; the title already says what the page is. */
  eyebrow?: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  art?: Art;
  tone?: Tone;
  children?: ReactNode;
}) {
  return (
    <>
      <BoardHero title={title} art={art} tone={tone} meta={`Last updated ${updated}`} lead={<p>{intro}</p>} />
      {children}
      <Section className="bd-sec">
        <div className="bd-legal">
          <nav className="bd-legal-nav bd-t--soft" aria-label="On this page">
            <ul>
              {sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${idOf(s.heading)}`}>{s.heading}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="bd-legal-text">
            {sections.map((s) => (
              <section key={s.heading} id={idOf(s.heading)}>
                <h2>{s.heading}</h2>
                {s.body.map((block, i) =>
                  typeof block === "string" ? (
                    <p key={i}>{block}</p>
                  ) : (
                    <ul key={i}>
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                )}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

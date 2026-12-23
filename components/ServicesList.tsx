import Section from "./home/Section";
import { SERVICE_ART } from "./iso/art";
import { Action, Checks, Drawing, isDark, PRACTICE_TONE } from "./board/kit";
import { services } from "@/lib/data";

/**
 * The five practices, one full-width tile each on its own ground. On a computer each tile holds its place
 * while the next slides over it, so the page reads as a deck of five; on a phone they simply follow.
 */
export default function ServicesList() {
  return (
    <Section className="bd-stack" labelledBy="bd-stack-h">
      <h2 id="bd-stack-h" className="sr-only">
        Our five practices
      </h2>
      {services.map((sv) => {
        const tone = PRACTICE_TONE[sv.slug] ?? "soft";
        const Art = SERVICE_ART[sv.slug];
        return (
          <article key={sv.id} id={sv.id} className={`bd-prac bd-t--${tone}`} data-dark={isDark(tone) || undefined}>
            <div className="bd-prac-text">
              <h3 className="hv-h2">{sv.title}</h3>
              <p className="hv-lead">{sv.long}</p>
              <Checks items={sv.deliverables} />
              <p className="bd-prac-for">{sv.bestFor}</p>
              <ul className="bd-logos-row" aria-label="Built with">
                {sv.techStack.map((t) => (
                  <li key={t.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.logo} alt={t.name} title={t.name} width={26} height={26} loading="lazy" />
                  </li>
                ))}
              </ul>
              <Action href={`/services/${sv.slug}`} tone={tone}>
                {`See ${sv.short} in detail`}
              </Action>
            </div>
            {Art ? <Drawing art={Art} tone={tone} /> : null}
          </article>
        );
      })}
    </Section>
  );
}

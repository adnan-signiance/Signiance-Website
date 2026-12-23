import { Action, BoardSection, Checks, later, type Tone } from "./board/kit";
import { models } from "@/lib/data";

const TONE: Tone[] = ["soft", "pine", "pale"];

/** The three ways to engage; the one most clients take is the Pine one. */
export default function Engagements() {
  return (
    <BoardSection id="engage" title="Three ways to work with us" note={<p>Start small, scale only if the outcome lands. No annual lock-in.</p>}>
      <div className="bd-row">
        {models.map((m, i) => (
          <article key={m.name} className={`bd-tile bd-model bd-t--${TONE[i % 3]} bd-c4`} data-r style={later(i)}>
            <div className="bd-tile-text">
              <h3 className="hv-h3">{m.name}</h3>
              <p className="bd-model-when">{m.duration}</p>
              <p>{m.body}</p>
              <Checks items={m.includes} />
            </div>
            <div>
              <Action href="/contact#book" tone={TONE[i % 3]}>
                {m.cta}
              </Action>
            </div>
          </article>
        ))}
      </div>
    </BoardSection>
  );
}

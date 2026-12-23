import HowWeWorkDoc from "./HowWeWorkDocs";
import HowWeWorkSlides from "./HowWeWorkSlides";
import { HandoverArt, ScopeArt, ShipArt, SliceArt } from "./iso/art";
import { BoardSection, Checks, Drawing, later, type Art, type Tone } from "./board/kit";
import { steps } from "@/lib/data";

const ART: Art[] = [ScopeArt, SliceArt, ShipArt, HandoverArt];
const TONE: Tone[] = ["pale", "mid", "pine", "ink"];
const WHEN = ["The first week", "The second week", "The third week", "After launch"];

/**
 * `variant="page"` (the /how-we-work page) sets the four steps out in full, one row of the board each: the
 * drawing, what happens and what lands, and the document you are handed that week. The section variant is
 * the older pinned deck.
 */
export default function HowWeWork({ variant = "section" }: { variant?: "section" | "page" }) {
  return variant === "page" ? <HowWeWorkSteps /> : <HowWeWorkSlides />;
}

function HowWeWorkSteps() {
  return (
    <BoardSection id="work" title="Three weeks to live traffic" note={<p>One workflow at a time. Each week ends with something you can hold us to.</p>}>
      {steps.map((st, i) => (
        <article key={st.n} className="bd-week">
          <div className={`bd-week-art bd-t--${TONE[i]}`} data-r>
            <span>{WHEN[i]}</span>
            <Drawing art={ART[i]} tone={TONE[i]} />
          </div>
          <div className="bd-week-text" data-r style={later(1)}>
            <div>
              <h3 className="hv-h3">{st.title}</h3>
              <p>{st.body}</p>
            </div>
            <Checks items={st.lands} />
          </div>
          {/* The document that lands that week. Decorative: the list beside it says the same. */}
          <div className="bd-week-doc" aria-hidden="true" data-r style={later(2)}>
            <HowWeWorkDoc index={i} />
          </div>
        </article>
      ))}
    </BoardSection>
  );
}

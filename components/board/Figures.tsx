import Section from "../home/Section";
import { FiftyArt, SavingArt, TwentyArt, WeeksArt } from "../iso/art";
import { metrics } from "@/lib/data";
import { Drawing, later, type Art, type Tone } from "./kit";

const ART: Art[] = [WeeksArt, SavingArt, FiftyArt, TwentyArt];
const TONE: Tone[] = ["pine", "ink", "mid", "pale"];

/** The four figures in one row: each drawn to count, with its number and line beneath. */
export default function Figures() {
  return (
    <Section board className="bd-figs" labelledBy="bd-figs-h">
      <h2 id="bd-figs-h" className="sr-only">
        What it adds up to
      </h2>
      {metrics.map((m, i) => (
        <div key={m.label} className={`bd-fig bd-t--${TONE[i % 4]}`} data-r style={later(i)}>
          <Drawing art={ART[i % 4]} tone={TONE[i % 4]} />
          <p className="bd-fig-n">{m.value}</p>
          <p>{m.label}</p>
        </div>
      ))}
    </Section>
  );
}

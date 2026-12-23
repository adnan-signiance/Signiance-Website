import Section from "./Section";
import { FiftyArt, SavingArt, TwentyArt, WeeksArt } from "../iso/art";
import { metrics } from "@/lib/data";

/** Each number drawn to count: five steps, thirty hundredths gone, fifty blocks, twenty and one more. */
const ART = [WeeksArt, SavingArt, FiftyArt, TwentyArt];
const GROUND = ["iso--dark", "iso--ink", "iso--dark", ""];
const TONE = ["hv-st--accent", "hv-st--ink", "hv-st--mid", "hv-st--pale"];

/**
 * The four measured numbers, on stepped tiles that refuse to line up. The heading comes first in the
 * reading order and is placed in the notch above the smaller tiles by the grid.
 */
export default function HomeNumbers() {
  return (
    <Section className="hv-stats" labelledBy="hv-stats-h">
      <div className="hv-stats-grid">
        <h2 id="hv-stats-h" className="hv-h2 hv-stats-h" data-r>
          What it adds up to
        </h2>
        {metrics.map((m, i) => {
          const Art = ART[i];
          return (
            <div key={m.label} className={`hv-st hv-st--${i} ${TONE[i]}`} data-r style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              {Art ? <Art className={GROUND[i]} /> : null}
              <div className="hv-st-text">
                <p className="hv-st-fig">{m.value}</p>
                <p className="hv-st-cap">{m.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

import Image from "next/image";
import Section from "./Section";
import Icon from "../Icon";
import { Plus } from "iconoir-react";

/** The five ways an AI pilot stalls, each with what we do about it. */
const FAILURES = [
  {
    title: "It breaks on real data.",
    body: "Worked perfectly on the test set. Falls apart on the messy inputs real users send.",
    fix: "We build the evaluation set from your real traffic and run it before every release.",
  },
  {
    title: "Every change is a gamble.",
    body: "No evals, no regression tests. Nobody knows if the new prompt made things better or worse.",
    fix: "A regression suite gates every prompt and model change, so better or worse is a number.",
  },
  {
    title: "Failures are invisible.",
    body: "When it gives a bad answer, nobody can see why, or even that it happened.",
    fix: "Every answer is traced and monitored, with alerts that reach a person who owns them.",
  },
  {
    title: "The inference bill keeps climbing.",
    body: "Model costs grew faster than usage, and nobody owns the line item.",
    fix: "Cost per answer goes on a dashboard with a budget, and the spend is tuned to what you actually run.",
  },
  {
    title: "Security review stopped it cold.",
    body: "An enterprise customer sent a questionnaire your team can't answer yet.",
    fix: "Auth, audit trails and guardrails go in from day one, and we help you answer the questionnaire.",
  },
];

export default function HomeStuck() {
  return (
    <Section id="gap" className="hv-gap" labelledBy="hv-gap-h">
      <div className="hv-gap-main">
        <h2 id="hv-gap-h" className="hv-giant" data-r>
          Stuck
        </h2>
        <p className="hv-gap-lead" data-r>
          Most AI never makes it past the demo. These are the five reasons we see most, and what we do about each.
        </p>
        <div className="hv-bars">
          {FAILURES.map((f, i) => (
            <details key={f.title} className="hv-barrow" open={i === 0} data-r style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
              <summary>
                <span>{f.title}</span>
                <span className="hv-plus" aria-hidden="true">
                  <Icon as={Plus} size={20} />
                </span>
              </summary>
              <div className="hv-barrow-body">
                <p>{f.body}</p>
                <p className="hv-fix">
                  <strong>What we do:</strong> {f.fix}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
      <div className="hv-gap-side">
        <figure className="hv-gap-photo" data-r>
          <Image
            src="/home/eugene-f-kranz-at-his-console-at.webp"
            alt="Flight director Eugene Kranz at his console in Mission Control, 1965"
            width={1600}
            height={1267}
            sizes="(max-width: 1023px) 100vw, 40vw"
          />
          <figcaption>Somebody watching the board. Mission Control, Houston, 1965.</figcaption>
        </figure>
        <p className="hv-gap-close" data-r>
          That list is what we fix.
        </p>
      </div>
    </Section>
  );
}

import Section from "./home/Section";
import { SERVICE_ART } from "./iso/art";
import { BoardClose, BoardHero, BoardSection, CaseTile, Checks, later, practiceOf, PRACTICE_TONE, Tile, type Tone } from "./board/kit";
import { hasCasePhoto } from "@/lib/caseMedia";
import { bookingPromise, type CaseStudyEntry } from "@/lib/data";

const BUILT: Tone[] = ["pale", "mid", "pine", "ink"];

/** One case study: the picture and the number first, then the challenge, what was built and what it changed. */
export default function CaseStudyDetail({ entry, related }: { entry: CaseStudyEntry; related: CaseStudyEntry[] }) {
  const slug = practiceOf(entry.category);
  const photo = hasCasePhoto(entry.image);
  const facts = [
    { dt: "Client", dd: entry.client },
    { dt: "Engagement", dd: entry.engagementLength },
    { dt: "Service", dd: entry.category },
  ];
  const n = entry.solutionPoints.length;

  return (
    <>
      <BoardHero
        long
        title={entry.title}
        photo={photo ? entry.image : undefined}
        art={SERVICE_ART[slug]}
        tone={PRACTICE_TONE[slug]}
        meta={entry.industry}
        lead={<p>{entry.teaser}</p>}
      />

      <Section board className="bd-facts-row">
        <dl className="bd-facts-dl">
          {entry.statValue ? (
            <div className="bd-facts-n bd-t--volt" data-r>
              <dt>{entry.statLabel}</dt>
              <dd>{entry.statValue}</dd>
            </div>
          ) : null}
          {facts.map((f, i) => (
            <div key={f.dt} className="bd-t--soft" data-r style={later(i + 1)}>
              <dt>{f.dt}</dt>
              <dd>{f.dd}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="bd-sec" labelledBy="bd-challenge">
        <div className="bd-story">
          <div data-r>
            <h2 id="bd-challenge" className="hv-h2">
              The challenge
            </h2>
            <p className="hv-lead">{entry.challenge}</p>
          </div>
          <div className="bd-tile bd-t--soft" data-r style={later(1)}>
            <h3 className="hv-h3">What was in the way</h3>
            <Checks items={entry.challengePoints} className="bd-checks--plain" />
          </div>
        </div>
      </Section>

      <BoardSection id="bd-built" title="What we built" note={<p>{entry.approach}</p>}>
        <div className="bd-row">
          {entry.solutionPoints.map((sp, i) => (
            <Tile
              key={sp.title}
              title={sp.title}
              body={sp.body}
              tone={BUILT[i % 4]}
              i={i % 3}
              className={n % 3 === 0 ? "bd-c4 bd-built" : n === 4 ? "bd-c3 bd-built" : "bd-c6 bd-built"}
            />
          ))}
        </div>
        <h3 className="sr-only">Built with</h3>
        <ul className="bd-tags" data-r>
          {entry.techStack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </BoardSection>

      <BoardSection id="bd-results" title="What it changed" tone="ink" note={<p>{entry.result}</p>}>
        <ul className="bd-why">
          {entry.benefits.map((b, i) => (
            <li key={b.title} data-r style={later(i % 2)}>
              <h3 className="hv-h3">{b.title}</h3>
              <p>{b.body}</p>
            </li>
          ))}
        </ul>
      </BoardSection>

      {related.length > 0 ? (
        <BoardSection id="bd-more" title="More case studies">
          <div className="bd-cases" data-count={related.length}>
            {related.map((c, i) => (
              <CaseTile key={c.id} entry={c} i={i} />
            ))}
          </div>
        </BoardSection>
      ) : null}

      <BoardClose title="Want outcomes like this for your workflow?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </>
  );
}

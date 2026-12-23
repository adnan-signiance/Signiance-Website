import { BoardSection, CaseTile } from "./board/kit";
import { hasCasePhoto } from "@/lib/caseMedia";
import { getCaseStudies, pickHome } from "@/lib/content/caseStudies";

/** Proof beside the check: engagements with a photograph and a headline figure, from the same place as every other page. */
export default async function ReadinessProof() {
  const studies = pickHome(await getCaseStudies(), 12)
    .filter((c) => hasCasePhoto(c.image) && c.statValue && c.statLabel)
    .slice(0, 3);
  if (studies.length === 0) return null;

  return (
    <BoardSection id="rc-proof" title="What closing the gaps looks like" note={<p>Real engagements, each measured against a number the client cared about.</p>}>
      <div className="bd-cases" data-count={studies.length}>
        {studies.map((c, i) => (
          <CaseTile key={c.slug} entry={c} i={i} />
        ))}
      </div>
    </BoardSection>
  );
}

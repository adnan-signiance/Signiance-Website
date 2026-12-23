import { CratesArt, EvalsArt, LampArt } from "./iso/art";
import { BoardSection, Tile, type Art, type Tone } from "./board/kit";

/** What is left behind once the weeks above are over. */
const handover: { title: string; body: string; tone: Tone; art: Art }[] = [
  { title: "The code", body: "In your repositories, with the commit history intact. Not a black box we keep the keys to.", tone: "pine", art: CratesArt },
  { title: "The runbook and the eval suite", body: "So your team can operate it and prove it still works after we step back.", tone: "mid", art: EvalsArt },
  { title: "A support window after handover", body: "We stay available; we don't stay necessary.", tone: "volt", art: LampArt },
];

export default function WorkHandover() {
  return (
    <BoardSection id="own" title="What you own at the end" className="bd-t--soft">
      <div className="bd-row bd-steps3">
        {handover.map((h, i) => (
          <Tile key={h.title} title={h.title} body={h.body} tone={h.tone} art={h.art} i={i} className="bd-c4" />
        ))}
      </div>
    </BoardSection>
  );
}

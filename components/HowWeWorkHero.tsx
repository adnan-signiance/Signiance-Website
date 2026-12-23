import { SliceArt } from "./iso/art";
import { Action, BoardHero, Checks } from "./board/kit";

/** How we work: the method's name, and one slab taken out of the block, end to end. */
export default function HowWeWorkHero() {
  return (
    <BoardHero
      title="The Thin Slice Method"
      art={SliceArt}
      tone="ink"
      lead={
        <>
          <p>
            Ship one workflow before you commit to a roadmap: measured against a number you pick, scoped in a week, built
            by the people who scoped it.
          </p>
          <Checks items={["Fixed-fee scoping, credited to the build", "Senior-only pods, no bench time", "You own the code and runbook"]} />
        </>
      }
    >
      <Action href="/contact#book">Book a scoping call</Action>
    </BoardHero>
  );
}

import { ShipArt } from "./iso/art";
import { Action, BoardHero, Checks } from "./board/kit";

/** Services: the promise, and the parcel that makes it through every check. */
export default function ServicesHero() {
  return (
    <BoardHero
      title="AI that runs in production"
      art={ShipArt}
      tone="pine"
      lead={
        <>
          <p>
            Five practices, one goal: agents, RAG, MVPs, copilots and the cloud underneath them. Scoped in a week, built
            by the people you meet on the first call.
          </p>
          <Checks items={["Fixed-fee scoping, credited to the build", "Production-ready, not demo-ready"]} />
        </>
      }
    >
      <Action href="/contact#book">Book a scoping call</Action>
    </BoardHero>
  );
}

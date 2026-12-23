import Section from "./home/Section";
import { EvalsArt } from "./iso/art";
import { Action, Drawing } from "./board/kit";
import { READINESS_HREF } from "@/lib/data";

/** The readiness check, offered at the end of a blog post: the softer step, ahead of the booking. */
export default function ReadinessBand() {
  return (
    <Section board labelledBy="rb-title">
      <div className="bd-offer bd-t--volt" data-r>
        <div>
          <h2 id="rb-title" className="hv-h2">
            Is your AI ready for production?
          </h2>
          <p className="hv-lead">Ten questions, five minutes, free. Score your system and see what to fix first.</p>
          <Action href={READINESS_HREF}>Take the readiness check</Action>
        </div>
        <Drawing art={EvalsArt} tone="volt" />
      </div>
    </Section>
  );
}

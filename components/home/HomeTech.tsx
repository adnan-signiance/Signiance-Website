import Section from "./Section";
import TechLayers from "./TechLayers";
import { StackArt } from "../iso/stack";

/** The tools we build with: the stack drawn as one, which opens at the layer you choose. */
export default function HomeTech() {
  return (
    <Section id="technologies" className="hv-tech" labelledBy="hv-tech-h">
      <div className="tk-head">
        <h2 id="hv-tech-h" className="hv-h2" data-r>
          The tech stack we build on
        </h2>
        <p className="hv-lead" data-r>
          Most projects build on the cloud and data tools you already run, so your team rarely has to switch.
        </p>
      </div>
      <TechLayers art={<StackArt />} />
    </Section>
  );
}

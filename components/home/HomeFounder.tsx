import Image from "next/image";
import Section from "./Section";

/** The founder's note: why the company exists, in his words, beside his photograph. */
export default function HomeFounder() {
  return (
    <Section board id="founder" className="hv-founder" labelledBy="hv-founder-h">
      <figure className="hv-founder-photo" data-r>
        <Image src="/media/founder-brijesh.webp" alt="Brijesh, founder and CEO of Signiance" width={840} height={916} sizes="(max-width: 699px) 100vw, 34vw" />
      </figure>
      <div className="hv-founder-note" data-r>
        <h2 id="hv-founder-h" className="hv-h2">
          At the table, not the boardroom
        </h2>
        <blockquote className="hv-founder-quote">
          <p>
            I started Signiance after watching too many AI pilots die in a slide deck instead of shipping. We don&apos;t hand you a roadmap and
            disappear for a quarter. We sit with your team, scope one real workflow, and build it. That&apos;s still how I run every engagement
            today, at the table with the people doing the work.
          </p>
        </blockquote>
        <p className="hv-sign">
          <strong>Brijesh</strong> Founder and CEO, Signiance
        </p>
      </div>
    </Section>
  );
}

import Image from "next/image";
import Section from "./Section";

/** Why Signiance: twelve years of running production, and the people who do it. */
export default function HomeOnCall() {
  return (
    <Section id="why" className="hv-about" labelledBy="hv-about-h">
      <div className="hv-about-top">
        <h2 id="hv-about-h" className="hv-h2" data-r>
          Twelve years on call
        </h2>
        <p className="hv-lead" data-r>
          Most AI shops have never run production. We have spent over a decade keeping cloud systems up, and we bring the same discipline to AI:
          evals instead of vibes, dashboards instead of guesswork, an owner when something breaks.
        </p>
      </div>
      <div className="hv-about-tiles">
        <figure className="hv-about-photo" data-r>
          <Image
            src="/home/activity-in-the-mission-control-center-during.webp"
            alt="Flight controllers at their consoles in Mission Control during Apollo 14, 1971"
            width={1600}
            height={1075}
            sizes="(max-width: 1023px) 100vw, 66vw"
          />
          <p className="hv-about-over">
            AI prototype shops build impressive demos and move on. Large consultancies arrive in six months with a staffing pyramid. We are a senior
            pod that ships one workflow in weeks.
          </p>
          <figcaption className="hv-cap">Mission Control during Apollo 14, 1971.</figcaption>
        </figure>
        <div className="hv-about-side">
          <div className="hv-about-badge" data-r>
            <Image src="/media/aws-well-architected-partner.webp" alt="AWS Well-Architected Partner Program" width={1000} height={1000} />
          </div>
          <dl className="hv-facts" data-r>
            <div>
              <dt>Running production</dt>
              <dd>12 years</dd>
            </div>
            <div>
              <dt>AWS partner</dt>
              <dd>Advanced Tier Services</dd>
            </div>
            <div>
              <dt>Also</dt>
              <dd>Well-Architected Partner</dd>
            </div>
            <div>
              <dt>Every pod</dt>
              <dd>3–4 senior engineers</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Section from "./Section";
import { CoinsArt } from "../iso/art";
import { GUARANTEE_APPROVED } from "@/lib/data";

const GUARANTEE = GUARANTEE_APPROVED
  ? {
      title: "30% off your inference bill in 30 days",
      body: "Measured against your current baseline. If we don't hit it, you don't pay.",
      cta: "See how the guarantee works",
      href: "/guarantee",
    }
  : {
      title: "Fixed-fee scoping, credited to the build",
      body: "If the numbers say don't build it, we'll tell you.",
      cta: "Book a scoping call",
      href: "#contact",
    };

/** The guarantee as one row of the board: the action tile, flanked by a photograph and a field of colour. */
export default function HomeGuarantee() {
  return (
    <Section board id="guarantee" className="hv-cta" labelledBy="hv-cta-h">
      <figure className="hv-cta-flank hv-cta-flank--photo" data-r>
        <Image
          src="/home/ict-1301-gothenburg-1962.webp"
          alt="An operator at the console of an ICT 1301 computer, Gothenburg, 1962"
          width={1600}
          height={866}
          sizes="(max-width: 699px) 50vw, 20vw"
        />
      </figure>
      <div className="hv-cta-main" data-r>
        <h2 id="hv-cta-h" className="hv-h2">
          {GUARANTEE.title}
        </h2>
        <div className="hv-cta-terms">
          <p className="hv-statement">{GUARANTEE.body}</p>
          <Link href={GUARANTEE.href} className="hv-btn hv-btn--paper hv-press">
            {GUARANTEE.cta}
          </Link>
        </div>
      </div>
      <div className="hv-cta-flank hv-cta-flank--flat" data-r aria-hidden="true">
        <CoinsArt />
      </div>
    </Section>
  );
}

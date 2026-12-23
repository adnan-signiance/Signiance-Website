"use client";

import Link from "next/link";
import { useState } from "react";
import Section from "./Section";
import CalBooking from "@/components/CalBooking";
import ContactForm from "@/components/ContactForm";
import { MeetingArt } from "@/components/iso/art";
import { booking, contactEmail, READINESS_HREF } from "@/lib/data";
import { useConsent } from "@/lib/consent";
import { PHOTO_CREDITS } from "./credits";

/**
 * The close: three ways in on the left, and on the right the booking widget itself with the written
 * enquiry beneath it. The wiring is the same as the shared Contact section: the Calendly frame loads
 * only once the visitor has accepted it (CalBooking shows a direct link and the email address until
 * then), and the first-party form is open whenever the frame is not, and folded behind a toggle when it
 * is, so conversion never depends on a third party.
 */
export default function HomeContact() {
  const consent = useConsent();
  const embedShown = consent === "accepted";
  const [writeInstead, setWriteInstead] = useState(false);
  const formVisible = !embedShown || writeInstead;

  return (
    <Section id="contact" className="hv-contact" labelledBy="hv-contact-h">
      <div className="hv-contact-side">
        <h2 id="hv-contact-h" className="hv-h2" data-r>
          Tell us the workflow that keeps breaking
        </h2>
        <p className="hv-contact-lead" data-r>
          Book a scoping call and we&apos;ll tell you, in {booking.durationMinutes} minutes, whether it is worth building and what it would take.
        </p>
        <div className="hv-ways">
          <a href="#hv-book" className="hv-way hv-way--go hv-press" data-r>
            <span className="hv-way-t">Book a scoping call</span>
            <span className="hv-way-n">{booking.durationMinutes} minutes with the people who&apos;d do the work.</span>
          </a>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent("A workflow that keeps breaking")}`}
            className="hv-way hv-way--plain hv-press"
            data-r
            style={{ "--d": "70ms" } as React.CSSProperties}
          >
            <span className="hv-way-t">{contactEmail}</span>
            <span className="hv-way-n">Prefer to write? We reply within a business day.</span>
          </a>
          <Link href={READINESS_HREF} className="hv-way hv-press" data-r style={{ "--d": "140ms" } as React.CSSProperties}>
            <span className="hv-way-t">Not ready for a call?</span>
            <span className="hv-way-n">Take the readiness check: reliability, evals, observability, cost and security, scored in 5 minutes.</span>
          </Link>
        </div>
        <div className="hv-contact-art iso-hover">
          <MeetingArt className="iso--dark" />
        </div>
      </div>

      <div className="hv-contact-main" id="hv-book" data-r>
        <div className="hv-book">
          <CalBooking />
        </div>

        {embedShown ? (
          <button
            type="button"
            className="hv-write-toggle hv-press"
            aria-expanded={writeInstead}
            aria-controls="contact-write-instead"
            onClick={() => setWriteInstead((v) => !v)}
          >
            {writeInstead ? "Hide the form" : "Prefer to write instead?"}
          </button>
        ) : (
          <h3 className="hv-write-h">Or tell us in writing</h3>
        )}

        <div id="contact-write-instead" className="hv-write" hidden={!formVisible}>
          <ContactForm intent="scoping-call" source="/#contact" />
        </div>
      </div>

      <p className="hv-credits">
        Archive photographs on this page, all public domain via Wikimedia Commons:{" "}
        {PHOTO_CREDITS.map((c, i) => (
          <span key={c.href}>
            <a href={c.href} className="hv-link hv-link--line">
              {c.t}
            </a>
            , {c.by}
            {i < PHOTO_CREDITS.length - 1 ? "; " : "."}
          </span>
        ))}
      </p>
    </Section>
  );
}

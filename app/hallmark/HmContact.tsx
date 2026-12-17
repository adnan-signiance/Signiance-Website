"use client";

import { useState } from "react";
import CalBooking from "@/components/CalBooking";
import ContactForm from "@/components/ContactForm";
import { useConsent } from "@/lib/consent";

/**
 * The booking side of the close: the same wiring as the home page's Contact section (the Calendly
 * embed once consent is given, the direct link and email until then, and the first-party form
 * behind a disclosure while the calendar is on screen), set in this page's own frame.
 */
export default function HmContact() {
  const consent = useConsent();
  const embedShown = consent === "accepted";
  const [writeInstead, setWriteInstead] = useState(false);
  const formVisible = !embedShown || writeInstead;

  return (
    <div className="hm-book">
      <div className="hm-book-cal">
        <CalBooking primaryLabel="Open the booking page" />
      </div>

      {embedShown ? (
        <button
          type="button"
          className="hm-btn hm-btn--quiet hm-book-toggle"
          aria-expanded={writeInstead}
          aria-controls="contact-write-instead"
          onClick={() => setWriteInstead((v) => !v)}
        >
          {writeInstead ? "Hide the form" : "Prefer to write instead?"}
        </button>
      ) : (
        <p className="hm-book-or">Or tell us in writing.</p>
      )}

      <div id="contact-write-instead" className="hm-book-form" hidden={!formVisible}>
        <ContactForm intent="scoping-call" source="/#contact" />
      </div>
    </div>
  );
}

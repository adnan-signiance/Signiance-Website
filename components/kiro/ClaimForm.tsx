"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import { KIRO_FORM } from "@/lib/kiro";

/**
 * The claim form belongs to another company (ProspectConnect), so nothing of it loads until the visitor
 * asks: by any "Claim your credits" button on the page, all of which lead to #claim, or by the button here.
 * Without script, that button opens the form on its own page.
 */
let asked = false;
const HASH = "#claim";
const subscribe = (tell: () => void) => {
  window.addEventListener("hashchange", tell);
  return () => window.removeEventListener("hashchange", tell);
};
/** Stays true once asked, so moving to another part of the page never throws away a half-filled form. */
const wasAsked = () => (asked = asked || window.location.hash === HASH);

export default function ClaimForm({ art }: { art: ReactNode }) {
  const byLink = useSyncExternalStore(subscribe, wasAsked, () => false);
  const [byButton, setByButton] = useState(false);

  if (byLink || byButton)
    return (
      <div className="kc-frame">
        <iframe src={KIRO_FORM} title="Claim your Kiro credits" onLoad={() => track("cta_click", { location: "kiro-form-shown" })} />
      </div>
    );

  return (
    <div className="kc-ask">
      <div className="bd-art iso-hover" aria-hidden="true">
        {art}
      </div>
      <a
        href={KIRO_FORM}
        target="_blank"
        rel="noopener noreferrer"
        className="hv-btn hv-btn--paper hv-press"
        onClick={(e) => {
          e.preventDefault();
          setByButton(true);
        }}
      >
        Open the form
      </a>
      <p>It opens right here and takes about two minutes. It runs on ProspectConnect, which receives what you enter.</p>
    </div>
  );
}

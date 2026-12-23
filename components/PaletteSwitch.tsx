"use client";

import { useSyncExternalStore } from "react";
import { PALETTE_KEY } from "@/lib/palette";

const CHANGED = "palette-change";
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};
const isGreen = () => document.documentElement.dataset.palette === "green";

function choose(green: boolean) {
  if (green) document.documentElement.dataset.palette = "green";
  else delete document.documentElement.dataset.palette;
  try {
    localStorage.setItem(PALETTE_KEY, green ? "green" : "blue");
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** Bottom right on every page: the site in Signiance Blue, or in green. Colours are in app/palette-signiance.css. */
export default function PaletteSwitch() {
  const green = useSyncExternalStore(subscribe, isGreen, () => false);
  return (
    <div className="palette-switch" role="radiogroup" aria-label="Site colours">
      <label>
        <input type="radio" name="palette" checked={!green} onChange={() => choose(false)} />
        <i className="palette-blue" aria-hidden="true" />
        Blue
      </label>
      <label>
        <input type="radio" name="palette" checked={green} onChange={() => choose(true)} />
        <i className="palette-green" aria-hidden="true" />
        Green
      </label>
    </div>
  );
}

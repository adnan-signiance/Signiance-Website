"use client";

import { useSyncExternalStore } from "react";
import { PALETTES, PALETTE_KEY, type Palette } from "@/lib/palette";

const CHANGED = "palette-change";
const FIRST = PALETTES[0].id;
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};
const current = () => document.documentElement.dataset.palette ?? FIRST;

function choose(id: Palette) {
  if (id === FIRST) delete document.documentElement.dataset.palette;
  else document.documentElement.dataset.palette = id;
  try {
    localStorage.setItem(PALETTE_KEY, id);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
  window.dispatchEvent(new Event(CHANGED));
}

const Chips = ({ of }: { of: readonly string[] }) => (
  <span className="palette-chips" aria-hidden="true">
    {of.map((colour) => (
      <i key={colour} style={{ background: colour }} />
    ))}
  </span>
);

/** Bottom right on every page: which palette the site is shown in. The list is a native popover, so Escape or a
 *  click outside closes it, and it stays open while palettes are compared. They are listed in lib/palette.ts. */
export default function PaletteSwitch() {
  const chosen = useSyncExternalStore(subscribe, current, () => FIRST);
  const now = PALETTES.find((p) => p.id === chosen) ?? PALETTES[0];
  return (
    <div className="palette-switch">
      <button type="button" className="palette-now" popoverTarget="palette-list" aria-label={`Site colours: ${now.name}`}>
        <Chips of={now.chips} />
        {now.name}
      </button>
      <div id="palette-list" popover="auto" className="palette-list" role="radiogroup" aria-label="Site colours">
        {PALETTES.map(({ id, name, chips }) => (
          <label key={id}>
            <input type="radio" name="palette" checked={chosen === id} onChange={() => choose(id)} />
            <Chips of={chips} />
            {name}
          </label>
        ))}
      </div>
    </div>
  );
}

"use client";

import Switcher from "@/components/Switcher";
import { PALETTES, PALETTE_KEY } from "@/lib/palette";

/** Bottom right on every page: which palette the site is shown in. */
export default function PaletteSwitch() {
  return (
    <Switcher attribute="palette" storageKey={PALETTE_KEY} options={PALETTES} label="Site colours">
      {({ name, chips }) => (
        <>
          <span className="palette-chips" aria-hidden="true">
            {chips.map((colour) => (
              <i key={colour} style={{ background: colour }} />
            ))}
          </span>
          <span className="switcher-name">{name}</span>
        </>
      )}
    </Switcher>
  );
}

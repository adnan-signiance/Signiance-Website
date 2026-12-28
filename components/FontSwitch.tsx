"use client";

import Switcher from "@/components/Switcher";
import { FONT_PAIRS, FONTS_KEY } from "@/lib/fonts";

/** Bottom left on every page: which pair of fonts the site is set in. */
export default function FontSwitch() {
  return (
    <Switcher attribute="fonts" storageKey={FONTS_KEY} options={FONT_PAIRS} label="Site fonts" side="left">
      {({ id, display, text }) => (
        <>
          <span className="font-aa" data-fonts={id} aria-hidden="true">
            Aa
          </span>
          <span className="switcher-name font-pair" data-fonts={id}>
            <b>{display}</b>
            {text && `+ ${text}`}
          </span>
        </>
      )}
    </Switcher>
  );
}

"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Development-only control for trying colour palettes on the home page. It sets data-palette on the .hv
 * root (see app/home-palettes.css) and remembers the choice; ?palette=<id> in the address also works.
 * Renders nothing in production builds.
 */
const PALETTES = [
  { id: "", name: "Signiance blue (now)", sw: ["#eef3fd", "#1f3fbf", "#0b1a4a"] },
  { id: "graphite", name: "Graphite & electric blue", sw: ["#f1f2f4", "#2b59ff", "#0d0f13"] },
  { id: "midnight", name: "Midnight & cyan", sw: ["#eaf0f5", "#0a6fb0", "#071322"] },
  { id: "carbon", name: "Carbon & signal orange", sw: ["#f0f0ee", "#cf3f0c", "#111110"] },
  { id: "ocean", name: "Deep ocean & teal", sw: ["#e9f2f1", "#0b7268", "#05201e"] },
  { id: "mono", name: "Monochrome", sw: ["#f2f2f2", "#7a7a7a", "#0a0a0a"] },
  { id: "cobalt", name: "Glacier & cobalt", sw: ["#eef3fb", "#0047e6", "#001a5c"] },
  { id: "emerald", name: "Slate & emerald", sw: ["#edf2ef", "#0b7a4b", "#0c1a14"] },
  { id: "crimson", name: "Noir & crimson", sw: ["#f3f1f1", "#c4122f", "#120d0e"] },
  { id: "amber", name: "Navy & amber", sw: ["#edf1f6", "#b4530a", "#0b1d36"] },
  { id: "magenta", name: "Charcoal & magenta", sw: ["#f2f0f2", "#c0175d", "#141114"] },
];
const KEY = "hv-palette";
const EVENT = "hv-palette-change";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const read = () =>
  new URLSearchParams(window.location.search).get("palette") ?? window.localStorage.getItem(KEY) ?? "";

function choose(id: string) {
  window.localStorage.setItem(KEY, id);
  const url = new URL(window.location.href);
  url.searchParams.delete("palette");
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(EVENT));
}

export default function PaletteSwitcher() {
  const current = useSyncExternalStore(subscribe, read, () => "");

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hv");
    if (!root) return;
    if (current) root.dataset.palette = current;
    else delete root.dataset.palette;
  }, [current]);

  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div className="pal-switch" role="group" aria-label="Try a colour palette">
      {PALETTES.map((p) => (
        <button key={p.id || "now"} type="button" aria-pressed={current === p.id} onClick={() => choose(p.id)}>
          <span className="pal-swatch" aria-hidden="true">
            {p.sw.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
          {p.name}
        </button>
      ))}
    </div>
  );
}

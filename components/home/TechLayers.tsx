"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { TECH_OPEN, TECH_STACK } from "@/lib/techStack";

/** The layers as a list beside the drawn stack. Choosing one, in either, opens the stack at it. */
export default function TechLayers({ art }: { art: ReactNode }) {
  const [open, setOpen] = useState(TECH_OPEN);
  const wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // A mouse opens a layer by resting on it; one that is only passing through does not.
  const rest = (e: React.PointerEvent, i: number) => {
    clearTimeout(wait.current);
    if (e.pointerType === "mouse") wait.current = setTimeout(() => setOpen(i), 110);
  };
  const pick = (e: React.MouseEvent) => {
    const layer = (e.target as Element).closest<SVGGElement>(".tk-layer");
    if (layer) setOpen(Number(layer.style.getPropertyValue("--i")));
  };

  return (
    <>
      <ul className="tk-list" data-r onPointerLeave={() => clearTimeout(wait.current)}>
        {TECH_STACK.map((layer, i) => (
          <li key={layer.name}>
            <button type="button" className="tk-row" aria-pressed={open === i} onClick={() => setOpen(i)} onPointerEnter={(e) => rest(e, i)}>
              <span className="tk-name">{layer.name}</span>
              <span className="tk-tools">{layer.tools.map((x) => x.name).join(", ")}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="tk-stage" data-r data-open={open} style={{ "--open": open } as CSSProperties} onClick={pick}>
        {art}
      </div>
    </>
  );
}

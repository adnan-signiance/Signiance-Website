"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lets the pointer pick things up in the isometric drawings (components/iso), on every page. The part under
 * the pointer moves the whole way, the ones round it a little, starting later the further off they are. The
 * movement itself is a CSS transition (app/iso.css), so nothing runs between one choice and the next.
 *
 * A part is found by its resting shape, never by where it is on screen, so one that moves out from under the
 * pointer keeps its place instead of dropping and jumping back.
 *
 * In a drawing marked iso--solo (the hero's line) only the part under the pointer moves.
 *
 * It also keeps the drawings cheap: one that is off screen is paused, and each is measured so its lines can be
 * drawn at a plain width.
 */
type Part = { k: number; el: SVGGElement; shapes: SVGGeometryElement[]; x: number; y: number; size: number };

const NEIGHBOUR = 0.34;
const STEP = 22;
const MOST_WAIT = 110;

const parts = new WeakMap<SVGSVGElement, Part[]>();
function partsOf(svg: SVGSVGElement) {
  let list = parts.get(svg);
  if (!list) {
    list = [...svg.querySelectorAll<SVGGElement>(".iso-m")].map((el) => {
      const b = el.getBBox();
      const shapes = [...el.querySelectorAll<SVGGeometryElement>(".iso-o, .iso-mark, .iso-ghost")];
      return { k: 0, el, shapes, x: b.x + b.width / 2, y: b.y + b.height / 2, size: Math.max(b.width, b.height) };
    });
    parts.set(svg, list);
  }
  return list;
}

/** The drawing under the pointer. Tiles lay a link over themselves, so look beside the target as well. */
function drawingAt(target: EventTarget | null, x: number, y: number) {
  let el = target instanceof Element ? target : null;
  for (let i = 0; el && i < 6; i++, el = el.parentElement) {
    if (el === document.body || el.tagName === "MAIN") return null;
    for (const svg of el.matches("svg.iso") ? [el as SVGSVGElement] : el.querySelectorAll<SVGSVGElement>("svg.iso")) {
      const r = svg.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return svg;
    }
  }
  return null;
}

function pick(svg: SVGSVGElement, clientX: number, clientY: number) {
  const matrix = svg.getScreenCTM();
  if (!matrix) return null;
  const p = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
  const list = partsOf(svg);
  for (let i = list.length - 1; i >= 0; i--) if (list[i].shapes.some((s) => s.isPointInFill(p))) return list[i];
  if (svg.classList.contains("iso--solo")) return null;
  // In a gap between parts, the nearest one, if it is close.
  let best: Part | null = null;
  let least = Infinity;
  for (const part of list) {
    const d = Math.hypot(part.x - p.x, part.y - p.y) / part.size;
    if (d < least) [best, least] = [part, d];
  }
  return least < 0.8 ? best : null;
}

/** Measures the drawings on the page and pauses the ones out of view. Returns what undoes it. */
function tend() {
  const size = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const svg = target as SVGSVGElement;
      const box = svg.viewBox.baseVal;
      const scale = Math.min(contentRect.width / box.width, contentRect.height / box.height);
      if (!(scale > 0)) continue;
      svg.style.setProperty("--u", (1 / scale).toFixed(3));
      svg.toggleAttribute("data-u", true);
    }
  });
  const view = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute("data-away", !e.isIntersecting)),
    { rootMargin: "80px" }
  );
  document.querySelectorAll("svg.iso").forEach((svg) => {
    size.observe(svg);
    view.observe(svg);
  });
  return () => {
    size.disconnect();
    view.disconnect();
  };
}

export default function IsoPointer() {
  const pathname = usePathname();
  useEffect(tend, [pathname]);
  useEffect(() => {
    let live: SVGSVGElement | null = null;
    let on: Part | null = null;
    let frame = 0;
    let letGo = 0;
    let last: PointerEvent;

    const show = (svg: SVGSVGElement, chosen: Part | null) => {
      const from = chosen ?? on;
      const spread = svg.classList.contains("iso--solo") ? 0 : NEIGHBOUR;
      for (const part of partsOf(svg)) {
        const d = from ? Math.hypot(part.x - from.x, part.y - from.y) / from.size : 0;
        const k = !chosen ? 0 : part === chosen ? 1 : spread * Math.max(0, 1 - d / 2.6);
        part.el.toggleAttribute("data-on", part === chosen);
        if (Math.abs(k - part.k) < 0.01) continue;
        part.k = k;
        part.el.style.setProperty("--w", `${Math.round(Math.min(d * STEP, MOST_WAIT))}ms`);
        part.el.style.setProperty("--k", k.toFixed(2));
      }
      svg.toggleAttribute("data-live", chosen !== null);
      on = chosen;
    };
    const update = () => {
      frame = 0;
      const svg = drawingAt(last.target, last.clientX, last.clientY);
      if (live && live !== svg) {
        if (on) show(live, null);
        on = null;
      }
      live = svg;
      if (!svg) return;
      const chosen = pick(svg, last.clientX, last.clientY);
      if (chosen !== on) show(svg, chosen);
    };
    const move = (e: PointerEvent) => {
      last = e;
      clearTimeout(letGo);
      if (!frame) frame = requestAnimationFrame(update);
      // A finger leaves nothing behind it, so what it touched settles by itself.
      if (e.pointerType !== "mouse") letGo = window.setTimeout(leave, 1400);
    };
    const leave = () => {
      if (live && on) show(live, null);
      live = on = null;
    };
    // Lifting a finger counts as leaving too, and that one has the timer above.
    const out = (e: PointerEvent) => {
      if (e.pointerType === "mouse") leave();
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(letGo);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", move);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, []);
  return null;
}

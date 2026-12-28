import type { CSSProperties } from "react";
import { Scene } from "./scene";
import { TECH_STACK } from "@/lib/techStack";

const W = 348;
const D = 238;
const H = 24; // a slab
const PITCH = 52; // from one slab to the next, closed
export const OPEN = 240; // how far the stack parts above the open layer
const SPRITE = "/media/tech-logos/sprite.svg";

/** Where the keys stand on a slab: three to a row, and a short row spreads out to fill its width. */
const places = (count: number) => {
  const back = Math.ceil(count / 2);
  return Array.from({ length: count }, (_, i): [number, number] => {
    const front = i >= back;
    const across = front ? count - back : back;
    return [(W / across) * ((front ? i - back : i) + 0.5), D * (front ? 0.74 : 0.26)];
  });
};

/**
 * The tech stack, as a stack: one slab per layer with its tools as keys on top. Every layer is drawn in its
 * closed place; home-tech.css parts them above the open one, which it lights.
 */
export function StackArt() {
  const s = new Scene();
  const last = TECH_STACK.length - 1;
  // Room for the parted stack, so nothing resizes as it moves.
  s.line([[0, 0, last * PITCH + H + 12 + OPEN / 2], [0, 0, last * PITCH + H + 12 + OPEN / 2]], "tk-room");
  s.line([[W, D, -OPEN / 2], [W, D, -OPEN / 2]], "tk-room");
  for (let i = last; i >= 0; i--) {
    const z = (last - i) * PITCH;
    s.group(
      `tk-layer tk-layer--${i}`,
      (g) =>
        g.group("tk-drop", (l) => {
          l.box(0, 0, z, W, D, H, { round: 16 });
          // Lines up to the layer above, at the two outer corners.
          if (i > 0)
            l.group("tk-ties", (q) => {
              q.line([[6, D - 6, z + H], [6, D - 6, z + PITCH + OPEN]], "iso-dash iso-flow");
              q.line([[W - 6, 6, z + H], [W - 6, 6, z + PITCH + OPEN]], "iso-dash iso-flow");
            });
          const { tools } = TECH_STACK[i];
          places(tools.length).forEach(([x, y], n) =>
            l.group(
              "tk-key",
              (k) => k.box(x - 42, y - 42, z + H, 84, 84, 10, { hi: true, round: 12 }).mark([x, y, z + H + 10], `${SPRITE}#${tools[n].id}`, 50),
              { "--n": n } as CSSProperties
            )
          );
        }),
      { "--i": i } as CSSProperties
    );
  }
  return s.svg("iso--ink tk-art", 6);
}

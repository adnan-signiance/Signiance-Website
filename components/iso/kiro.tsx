import { Scene, type P3 } from "./scene";

/* The drawings of the Kiro credits page. The Volt part is the point, as everywhere. */

type Art = { className?: string };
const HI = { hi: true };

/** Three months: a wall calendar for each, with its credits stacked in front of it. */
export function CreditsArt({ className }: Art) {
  const s = new Scene();
  const W = 84;
  const STEP = 104;
  s.box(-16, -14, -10, STEP * 2 + W + 32, 118, 10);
  for (let m = 0; m < 3; m++) {
    const x = m * STEP;
    s.part((g) => {
      g.box(x, 0, 0, W, 14, 104);
      const f = 14;
      g.face([[x, f, 80], [x + W, f, 80], [x + W, f, 104], [x, f, 104]], "iso-c", 0);
      [24, 60].forEach((d) => g.box(x + d - 3, 3, 98, 6, 14, 14));
      [20, 40, 60].forEach((z) => g.line([[x + 8, f, z], [x + W - 8, f, z]], "iso-thin"));
      [25, 42, 59].forEach((d) => g.line([[x + d, f, 8], [x + d, f, 72]], "iso-thin"));
    });
  }
  for (let m = 0; m < 3; m++)
    for (let c = 0; c < 4; c++) s.part((g) => g.cyl(m * STEP + W / 2, 62, c * 11, 25, 9, HI), [0, 14, 0]);
  return s.svg(className);
}

/** Corrected once, kept for everyone: a card index with the newest card standing out of it. */
export function MemoryArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 190, 92, 12);
  s.box(0, 0, 12, 190, 6, 44);
  const card = (g: Scene, x: number, z: number, hi: boolean) => {
    const pts: P3[] = [[x, 12, z], [x, 82, z], [x, 82, z + 62], [x, 12, z + 62]];
    g.prism(pts, [5, 0, 0], hi ? HI : undefined);
    [z + 46, z + 34].forEach((h, i) => g.line([[x + 5, 22, h], [x + 5, i ? 52 : 70, h]], "iso-thin"));
  };
  [18, 40, 62, 84, 106, 128, 150].forEach((x, i) => {
    if (i === 4) s.part((p) => p.group("iso-lift", (g) => card(g, x, 54, true)), [0, 0, 16]);
    else s.part((g) => card(g, x, 12, false), [0, 0, 14]);
  });
  s.box(184, 6, 12, 6, 80, 30).box(0, 86, 12, 190, 6, 30);
  return s.svg(className);
}

/** What happens next: four steps up, and a flag on the last. */
export function StepsArt({ className }: Art) {
  const s = new Scene();
  for (let i = 0; i < 4; i++) {
    const h = 20 + i * 26;
    s.part((g) => {
      g.box(i * 62, 0, 0, 56, 80, h, i === 3 ? HI : undefined);
      if (i === 3) g.line([[214, 40, h], [214, 40, h + 66]]).prism([[214, 40, h + 66], [214, 40, h + 38], [256, 40, h + 52]], [0, 0.01, 0]);
    });
  }
  return s.svg(className);
}

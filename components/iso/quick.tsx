import { Scene, type P3 } from "./scene";

/* The drawings of the AWS Quick page. The Volt part is the point, as everywhere. */

type Art = { className?: string };
const HI = { hi: true };

/** One place for the work: a database, a letter and a pile of files go in, and a chart, a page and an app come out. */
export function QuickArt({ className }: Art) {
  const s = new Scene();
  const flow = (pts: P3[]) => s.line(pts, "iso-dash iso-flow");
  s.box(-14, -14, -10, 328, 268, 10);

  // What goes in, along the back.
  s.part((g) => [0, 17, 34].forEach((z) => g.cyl(30, 26, z, 25, 14)));
  s.part((g) => g.box(0, 98, 0, 60, 44, 6).line([[0, 98, 6], [30, 124, 6], [60, 98, 6]]));
  s.part((g) => {
    for (let i = 0; i < 5; i++) g.box(4 + (i % 2) * 4, 184, i * 8, 50, 46, 6);
  });
  flow([[60, 26, 0], [92, 26, 0], [92, 92, 0], [118, 92, 0]]);
  flow([[62, 120, 0], [118, 120, 0]]);
  flow([[62, 208, 0], [92, 208, 0], [92, 148, 0], [118, 148, 0]]);

  // Quick.
  s.box(112, 72, 0, 96, 96, 14);
  s.part((p) => p.group("iso-lift", (g) => {
    g.box(122, 82, 14, 76, 76, 58, HI);
    // The mark's triangle, lying on top.
    g.prism([[142, 100, 72], [182, 120, 72], [142, 140, 72]], [0, 0, 10], { round: 1.2 });
    [36, 24].forEach((z) => g.line([[134, 158, z + 14], [z === 36 ? 186 : 166, 158, z + 14]], "iso-thin"));
  }));

  // What comes out, along the front.
  flow([[208, 92, 0], [230, 92, 0], [230, 26, 0], [246, 26, 0]]);
  flow([[208, 120, 0], [246, 120, 0]]);
  flow([[208, 148, 0], [230, 148, 0], [230, 218, 0], [246, 218, 0]]);
  s.part((g) => ([[0, 26], [18, 44], [36, 66]] as const).forEach(([x, h]) => g.box(246 + x, 14, 0, 14, 24, h, x === 36 ? HI : undefined)));
  s.part((g) => {
    g.box(246, 84, 0, 54, 56, 5);
    [96, 108, 120].forEach((y, i) => g.line([[254, y, 5], [i === 2 ? 274 : 292, y, 5]]));
  });
  s.part((g) => {
    g.box(246, 214, 0, 56, 8, 46);
    g.line([[246, 222, 35], [302, 222, 35]]);
    g.face([[254, 222, 7], [274, 222, 7], [274, 222, 28], [254, 222, 28]], "iso-b iso-hi");
    [24, 14].forEach((z) => g.line([[281, 222, z], [295, 222, z]], "iso-thin"));
  });
  return s.svg(className);
}

/** An app without code: its window, and the last piece on its way into place. */
export function PiecesArt({ className }: Art) {
  const s = new Scene();
  s.box(-14, -14, -10, 218, 116, 10);
  s.box(0, 0, 0, 190, 14, 132);
  const f = 14;
  s.line([[0, f, 112], [190, f, 112]]);
  [10, 20, 30].forEach((x) => s.line([[x, f, 122], [x + 4, f, 122]]));
  s.part((g) => g.box(12, f, 66, 78, 6, 36).line([[22, f + 6, 90], [76, f + 6, 90]], "iso-thin").line([[22, f + 6, 78], [58, f + 6, 78]], "iso-thin"), [0, 14, 0]);
  s.part((g) => g.box(12, f, 14, 78, 6, 40).line([[22, f + 6, 42], [76, f + 6, 42]], "iso-thin").line([[22, f + 6, 28], [66, f + 6, 28]], "iso-thin"), [0, 14, 0]);
  s.face([[102, f, 14], [178, f, 14], [178, f, 102], [102, f, 102]], "iso-c");
  s.part((p) => p.group("iso-lift iso-lift--out", (g) => {
    g.box(102, 56, 14, 76, 8, 88, HI);
    ([[114, 26], [130, 44], [146, 60], [162, 36]] as const).forEach(([x, h]) => g.line([[x, 64, 24], [x, 64, 24 + h]]));
  }), [0, -30, 0]);
  return s.svg(className);
}

/** Your tools, joined up: a plug on its way into a block with three sockets, two of them already in use. */
export function PlugArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 74, 190, 74);
  [38, 95, 152].forEach((y) => s.face([[74, y - 17, 20], [74, y + 17, 20], [74, y + 17, 54], [74, y - 17, 54]], "iso-a"));
  const plug = (g: Scene, x: number, y: number, hi: boolean) => {
    if (hi) [y - 7, y + 4].forEach((p) => g.box(x - 16, p, 35, 16, 3, 4));
    g.box(x, y - 13, 24, 40, 26, 26, hi ? HI : undefined);
    g.box(x + 40, y - 5, 32, 60, 10, 10);
  };
  s.part((g) => plug(g, 74, 38, false), [18, 0, 0]);
  s.part((p) => p.group("iso-lift", (g) => plug(g, 116, 95, true)), [-26, 0, 0]);
  s.part((g) => plug(g, 74, 152, false), [18, 0, 0]);
  return s.svg(className);
}

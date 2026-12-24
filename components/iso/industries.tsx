import { Scene, type P3 } from "./scene";

/* One drawing per industry, and the postbox on the contact page. As everywhere, the Volt part is the point. */

type Art = { className?: string };
const HI = { hi: true };

/** A wheel standing upright, facing the reader's left. */
const wheel = (s: Scene, x: number, y: number, z: number, r: number, cls: string) =>
  s.face(Array.from({ length: 18 }, (_, i): P3 => [x + r * Math.cos((i * Math.PI) / 9), y, z + r * Math.sin((i * Math.PI) / 9)]), cls);

/** Healthcare: a rack of samples with one drawn out, and the report that comes back from it. */
export function SamplesArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 180, 52, 12);
  [24, 57, 90, 123, 156].forEach((x, i) => {
    if (i === 3) s.part((p) => p.group("iso-lift", (g) => g.cyl(x, 26, 44, 11, 74, HI)));
    else s.part((g) => g.cyl(x, 26, 12, 11, 74), [0, 0, 20]);
  });
  s.box(0, 44, 34, 180, 8, 18);
  s.part((g) => {
    g.box(24, 84, 0, 132, 96, 6);
    [100, 116, 148, 164].forEach((y) => g.line([[40, y, 6], [y === 164 ? 104 : 140, y, 6]]));
    g.face([[40, 126, 6], [140, 126, 6], [140, 138, 6], [40, 138, 6]], "iso-a iso-hi");
  }, [0, 0, 10]);
  return s.svg(className);
}

/** Financial services: the application, the stamp above it, and the money that waits on the answer. */
export function LoanArt({ className }: Art) {
  const s = new Scene();
  for (let i = 0; i < 4; i++) s.part((g) => g.box((i % 2) * 5, ((i * 2) % 3) * 3, i * 7, 116, 156, 5), [0, 18, 0]);
  s.box(0, 6, 28, 116, 156, 5);
  const z = 33;
  [24, 40, 56, 72].forEach((y) => s.line([[18, y, z], [y === 72 ? 66 : 100, y, z]]));
  s.face([[58, 96, z], [100, 96, z], [100, 138, z], [58, 138, z]], "iso-a");
  s.line([[79, 117, z], [79, 117, z + 34]], "iso-dash");
  // The stamp comes down on the page when it is pointed at.
  s.part(
    (p) => p.group("iso-press", (g) => g.box(60, 98, z + 34, 38, 38, 14, HI).cyl(79, 117, z + 48, 8, 26).cyl(79, 117, z + 74, 14, 10)),
    [0, 0, -26]
  );
  [[158, 34, 9], [158, 84, 6], [158, 134, 3]].forEach(([x, y, n]) => {
    for (let k = 0; k < n; k++) s.part((g) => g.cyl(x, y, k * 10, 20, 8), [14, 0, 0]);
  });
  return s.svg(className);
}

/** Legal: the scales, with the page on one side and the clause that answers it on the other. */
export function ScalesArt({ className }: Art) {
  const s = new Scene();
  const pan = (g: Scene, x: number, z: number) => {
    [-24, 24].forEach((d) => g.line([[x, 0, 176], [x + d, -d * 0.6, z + 6]]));
    g.cyl(x, 0, z, 36, 7);
  };
  pan(s, -96, 84);
  for (let i = 0; i < 4; i++) s.part((g) => g.box(-114, -20, 91 + i * 6, 36, 42, 4), [0, 12, 0]);
  s.cyl(0, 0, 0, 46, 12).cyl(0, 0, 12, 28, 10).box(-6, -6, 22, 12, 12, 150);
  s.box(-104, -6, 172, 208, 12, 9).cyl(0, 0, 181, 9, 12);
  pan(s, 96, 62);
  s.part((p) => p.group("iso-lift", (g) => g.box(80, -16, 69, 32, 32, 26, HI)));
  return s.svg(className);
}

/** Logistics: a van on its map, the road it was given, and the stop it has been sent to instead. */
export function RouteArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, -10, 260, 220, 10);
  [44, 88, 132, 176].forEach((y) => s.line([[0, y, 0], [260, y, 0]], "iso-thin"));
  [52, 104, 156, 208].forEach((x) => s.line([[x, 0, 0], [x, 220, 0]], "iso-thin"));
  s.line([[26, 110, 0], [104, 110, 0], [104, 44, 0], [208, 44, 0]], "iso-dash");
  s.part((g) => g.box(196, 32, 0, 24, 24, 20)).part((g) => g.box(64, 8, 0, 28, 28, 34)).part((g) => g.box(24, 168, 0, 30, 28, 24));
  s.line([[104, 110, 0], [182, 110, 0], [182, 154, 0], [228, 154, 0]]);
  // The van sets off along its road.
  s.part((g) => {
    g.box(40, 92, 9, 66, 36, 42).box(106, 92, 9, 22, 36, 28);
    g.face([[128, 97, 22], [128, 123, 22], [128, 123, 34], [128, 97, 34]], "iso-a");
    [58, 112].forEach((x) => {
      wheel(g, x, 129, 9, 9, "iso-c");
      wheel(g, x, 129, 9, 3.5, "iso-a");
    });
  }, [26, 0, 0]);
  s.cyl(228, 154, 0, 16, 4);
  s.part((p) => p.group("iso-lift", (g) => g.box(225, 151, 4, 6, 6, 36).cyl(228, 154, 40, 17, 24, HI)));
  return s.svg(className);
}

/** Retail and food: the shop, its awning out, one order at the door. */
export function ShopArt({ className }: Art) {
  const s = new Scene();
  s.box(-14, -14, -8, 214, 190, 8);
  s.box(0, 0, 0, 170, 100, 118).part((g) => g.box(8, 8, 118, 154, 84, 12), [0, 0, 16]);
  s.face([[14, 100, 0], [52, 100, 0], [52, 100, 72], [14, 100, 72]], "iso-c");
  s.face([[66, 100, 20], [156, 100, 20], [156, 100, 72], [66, 100, 72]], "iso-a");
  s.line([[111, 100, 20], [111, 100, 72]]).line([[44, 100, 34], [44, 100, 44]]);
  s.face([[170, 20, 34], [170, 80, 34], [170, 80, 84], [170, 20, 84]], "iso-a").line([[170, 50, 34], [170, 50, 84]]);
  for (let k = 0; k < 8; k++) {
    const x = k * 21.25;
    const cls = k % 2 ? "" : " iso-hi";
    s.face([[x, 100, 104], [x + 21.25, 100, 104], [x + 21.25, 136, 82], [x, 136, 82]], `iso-a${cls}`, 0);
    s.face([[x, 136, 82], [x + 21.25, 136, 82], [x + 21.25, 136, 72], [x, 136, 72]], `iso-b${cls}`, 0);
  }
  s.part((p) =>
    p.group("iso-lift", (g) => g.box(116, 130, 0, 34, 30, 26, HI).line([[133, 130, 26], [133, 160, 26], [133, 160, 0]]))
  );
  return s.svg(className);
}

/** A cog lying flat, for the simulation bench. */
const cog = (s: Scene, x: number, y: number, z: number, r: number, teeth: number, h: number, turn: number, hi = false) => {
  const pts: P3[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = turn + (i * 2 * Math.PI) / (teeth * 4);
    const d = i % 4 < 2 ? r : r * 0.82;
    pts.push([x + d * Math.cos(a), y + d * Math.sin(a), z]);
  }
  s.prism(pts, [0, 0, h], hi ? HI : {});
  s.cyl(x, y, z + h, r * 0.3, 12);
};

/** Engineering: two cogs on the bench, with the machines that run the numbers behind them. */
export function CogsArt({ className }: Art) {
  const s = new Scene();
  [0, 62, 124].forEach((x) => {
    s.part((g) => {
      g.box(x, -76, 0, 54, 50, 132);
      [24, 48, 72, 96].forEach((z) => g.line([[x + 9, -26, z], [x + 45, -26, z]]));
    });
  });
  s.box(-14, 0, 0, 220, 180, 12);
  [30, 60, 90, 120, 150].forEach((y) => s.line([[-14, y, 12], [206, y, 12]], "iso-thin"));
  [30, 74, 118, 162].forEach((x) => s.line([[x, 0, 12], [x, 180, 12]], "iso-thin"));
  s.part((g) => cog(g, 54, 62, 12, 50, 10, 22, 0));
  s.part((p) => p.group("iso-lift", (g) => cog(g, 134, 116, 12, 50, 10, 22, 0.42, true)));
  return s.svg(className);
}

/** SaaS and sales: three screens of one product, and the answer that appears in the front one. */
export function ScreensArt({ className }: Art) {
  const s = new Scene();
  s.box(-10, -10, -10, 210, 176, 10);
  const screen = (s: Scene, x: number, y: number, h: number) => {
    s.box(x, y, 0, 150, 8, h);
    const f = y + 8;
    s.line([[x, f, h - 16], [x + 150, f, h - 16]]);
    [8, 16, 24].forEach((d) => s.line([[x + d, f, h - 9], [x + d + 3, f, h - 9]]));
    return f;
  };
  s.part((g) => {
    const a = screen(g, 36, 6, 150);
    g.line([[52, a, 118], [150, a, 118]]);
  });
  s.part((g) => screen(g, 20, 62, 120));
  const f = screen(s, 4, 118, 96);
  [62, 50].forEach((z) => s.line([[18, f, z], [z === 50 ? 66 : 88, f, z]]));
  s.part(
    (p) =>
      p.group("iso-lift", (g) =>
        g.box(62, f, 14, 78, 12, 26, HI).line([[72, f + 12, 31], [128, f + 12, 31]]).line([[72, f + 12, 22], [108, f + 12, 22]])
      ),
    [0, 18, 0]
  );
  return s.svg(className);
}

/** Contact: a postbox with its flag up and a letter on its way in. */
export function PostboxArt({ className }: Art) {
  const s = new Scene();
  s.box(-6, -14, -8, 132, 92, 8);
  s.box(46, 22, 0, 18, 18, 84);
  s.box(0, 0, 84, 110, 62, 62).box(-5, -5, 146, 120, 72, 9);
  s.face([[110, 10, 96], [110, 52, 96], [110, 52, 136], [110, 10, 136]], "iso-a").line([[110, 18, 122], [110, 44, 122]]);
  s.part((p) => p.group("iso-press", (g) => g.box(22, 62, 104, 7, 4, 56).box(22, 62, 142, 34, 4, 20, HI)));
  // The letter goes to the slot.
  s.part((p) => p.group("iso-lift", (g) => {
    g.box(140, 6, 104, 62, 48, 5);
    g.line([[140, 6, 109], [171, 32, 109], [202, 6, 109]]);
  }), [-20, 0, 0]);
  return s.svg(className);
}

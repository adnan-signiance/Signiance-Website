import type { CSSProperties } from "react";
import { flat, Scene, type P3 } from "./scene";

/* Every isometric picture on the site. The part that matters in each is the Volt one. */

type Art = { className?: string };
const HI = { hi: true };
const GHOST = { ghost: true };

/** One triangle of the Signiance mark, lying flat, pointing down the line. */
const tri = (s: Scene, x: number, y: number, z: number, size: number, h: number, solid = {}) =>
  s.prism([[x - size * 0.45, y - size * 0.5, z], [x + size * 0.5, y, z], [x - size * 0.45, y + size * 0.5, z]], [0, 0, h], { round: 1.2, ...solid });

/** A conveyor along x, with the rollers showing at its near edge. */
const beltX = (s: Scene, x: number, y: number, len: number, w = 44, h = 12) => {
  s.box(x, y, 0, len, w, h);
  for (let i = 10; i < len; i += 20) s.line([[x + i, y + w, 3], [x + i, y + w, h - 3]], "iso-thin");
};
/** The same, along y. */
const beltY = (s: Scene, x: number, y: number, len: number, w = 44, h = 12) => {
  s.box(x, y, 0, w, len, h);
  for (let i = 10; i < len; i += 20) s.line([[x + w, y + i, 3], [x + w, y + i, h - 3]], "iso-thin");
};

/* ------------------------------------------------------------------ the services */

/** Agents: a gantry lifts one parcel off the line, and a button waits for a person to press it. */
export function AgentsArt({ className }: Art) {
  const s = new Scene();
  s.cyl(110, -46, 0, 30, 10).box(98, -58, 10, 24, 24, 96);
  beltX(s, 0, 0, 220, 52, 14);
  [18, 58, 166].forEach((x) => s.part((g) => g.box(x, 13, 14, 26, 26, 22)));
  s.part((p) =>
    p.group("iso-lift", (g) => g.box(97, 13, 42, 26, 26, 24, HI).box(94, 10, 66, 32, 32, 7).box(105, 21, 73, 10, 10, 33))
  );
  s.box(100, -58, 106, 20, 96, 14);
  s.box(246, 2, 0, 48, 48, 34);
  s.part((p) => p.group("iso-press", (g) => g.cyl(270, 26, 34, 15, 9, HI)), [0, 0, -5]);
  return s.svg(className);
}

/** Answers: a filing cabinet with one drawer open, and the one page that holds the answer. */
export function AnswersArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 84, 84, 168);
  [0, 56, 112].forEach((z) => {
    s.face([[84, 7, z + 7], [84, 77, z + 7], [84, 77, z + 49], [84, 7, z + 49]], "iso-c");
    s.line([[84, 32, z + 34], [84, 52, z + 34]]);
  });
  s.box(84, 7, 63, 58, 70, 36);
  [94, 104, 114, 124].forEach((x) => s.part((g) => g.face([[x, 12, 92], [x, 72, 92], [x, 72, 116], [x, 12, 116]], "iso-c")));
  for (let i = 0; i < 6; i++) s.part((g) => g.box(176 + (i % 2) * 5, 10 + ((i * 2) % 3) * 3, i * 8, 84, 104, 6), [18, 0, 0]);
  s.line([[176, 10, 48], [176, 10, 106]], "iso-dash").line([[260, 114, 48], [260, 114, 106]], "iso-dash").line([[176, 114, 48], [176, 114, 106]], "iso-dash");
  s.part((p) => p.group("iso-lift", (g) => {
    g.box(176, 10, 106, 84, 104, 5);
    [26, 42, 74, 90].forEach((y) => g.line([[190, y, 111], [y === 90 ? 226 : 246, y, 111]], "iso-line"));
    g.face([[188, 52, 111], [248, 52, 111], [248, 64, 111], [188, 64, 111]], "iso-a iso-hi");
  }));
  return s.svg(className);
}

/** Copilots: an app window on its stand, with the question and the answer standing out from the screen. */
export function AssistantArt({ className }: Art) {
  const s = new Scene();
  s.box(-16, -16, -12, 262, 116, 12);
  s.box(0, 0, 0, 230, 14, 158);
  const y = 14;
  s.line([[0, y, 134], [230, y, 134]]);
  [12, 24, 36].forEach((x) => s.line([[x, y, 146], [x + 5, y, 146]]));
  s.line([[54, y, 0], [54, y, 134]]);
  [116, 100, 84, 68].forEach((z) => s.line([[14, y, z], [z === 84 ? 34 : 42, y, z]], "iso-thin"));
  s.part((g) => {
    g.box(72, y, 84, 100, 10, 34);
    g.line([[84, 24, 106], [156, 24, 106]], "iso-thin").line([[84, 24, 96], [132, 24, 96]], "iso-thin");
  }, [0, 16, 0]);
  s.part((p) => p.group("iso-lift iso-lift--out", (g) => {
    g.box(104, y, 26, 112, 14, 42, HI);
    g.line([[118, 28, 55], [200, 28, 55]]).line([[118, 28, 43], [176, 28, 43]]);
  }), [0, 16, 0]);
  s.part((g) => {
    g.box(56, 50, 0, 122, 34, 6);
    [59, 67, 75].forEach((yy) => g.line([[64, yy, 6], [170, yy, 6]], "iso-dots"));
  }, [0, 0, 10]);
  return s.svg(className);
}

/** Test: the whole building in dashes, and the first real corner of it, standing and measured. */
export function TestArt({ className }: Art) {
  const s = new Scene();
  const H = 164;
  const W = 160;
  s.box(-14, -14, -10, W + 28, W + 60, 10);
  s.line([[0, W, 0], [0, 0, 0], [W, 0, 0]], "iso-dash").line([[0, 0, 0], [0, 0, H]], "iso-dash");
  s.box(0, 0, 0, 80, 80, 54);
  s.part((g) => g.box(80, 0, 0, 80, 80, 54)).part((g) => g.box(0, 80, 0, 80, 80, 54));
  s.part((g) => g.box(0, 0, 54, 80, 80, 54));
  s.part((p) => p.group("iso-lift", (g) => g.box(80, 80, 0, 80, 80, 54, HI)));
  s.line([[W, W, 54], [W, W, H]], "iso-dash").line([[W, 0, 54], [W, 0, H]], "iso-dash").line([[0, W, 54], [0, W, H]], "iso-dash");
  s.line([[0, 0, H], [W, 0, H], [W, W, H], [0, W, H], [0, 0, H]], "iso-dash");
  s.part((g) => {
    g.box(0, W + 16, 0, W, 16, 5);
    for (let i = 10; i < W; i += 10) g.line([[i, W + 32, 5], [i, W + (i % 40 === 0 ? 20 : 26), 5]], "iso-thin");
  }, [0, 0, 8]);
  return s.svg(className);
}

const CLOUD: [number, number][] = [
  [0, 0], [150, 0], [150, 28], [130, 28], [130, 50], [108, 50], [108, 72], [52, 72], [52, 50], [22, 50], [22, 26], [0, 26],
];
const rack = (s: Scene, x: number, y: number, h: number, on: number, size = 54) => {
  s.box(x, y, 0, size, size, h);
  for (let z = 14, i = 0; z < h - 6; z += 18, i++) {
    s.line([[x + 8, y + size, z], [x + size - 20, y + size, z]], "iso-thin");
    s.face([[x + size - 13, y + size, z - 3], [x + size - 7, y + size, z - 3], [x + size - 7, y + size, z + 3], [x + size - 13, y + size, z + 3]], `iso-b${i === on ? " iso-hi iso-blink" : ""}`);
  }
};
const cloud = (s: Scene, x: number, y: number, z: number, k = 1, d = 46) =>
  s.prism(CLOUD.map(([cx, cz]): P3 => [x + cx * k, y, z + cz * k]), [0, d, 0], HI);

/** Cloud: three racks at work under the cloud they run. */
export function CloudArt({ className }: Art) {
  const s = new Scene();
  s.box(-14, -14, -10, 226, 82, 10);
  ([[0, 92, 1], [72, 118, 3], [144, 74, 2]] as const).forEach(([x, h, on]) => s.part((g) => rack(g, x, 0, h, on), [0, 0, 12]));
  [27, 99, 171].forEach((x, i) => s.line([[x, 27, [92, 118, 74][i]], [x, 27, 146]], "iso-dash iso-flow"));
  s.part((p) => p.group("iso-float", (g) => cloud(g, 24, 4, 146)));
  return s.svg(className);
}

/** Security: an open safe with the model inside it, and the note that tried to trick it, stopped at the door. */
export function SafeArt({ className }: Art) {
  const s = new Scene();
  const ring = (r: number): P3[] => Array.from({ length: 24 }, (_, i) => [10, 152 + r * Math.cos((i * Math.PI) / 12), 76 + r * Math.sin((i * Math.PI) / 12)]);
  s.box(-14, -14, -10, 158, 240, 10);
  s.box(0, 0, 0, 130, 100, 152);
  // The keypad on its side.
  s.face([[130, 34, 84], [130, 66, 84], [130, 66, 122], [130, 34, 122]], "iso-b");
  [94, 103, 112].forEach((z) => s.line([[130, 42, z], [130, 60, z]], "iso-dots"));
  // The room inside: its wall, back and floor, cut off where the frame hides them.
  s.face([[14, 100, 14], [14, 60, 14], [14, 60, 96], [14, 100, 136]], "iso-c", 0);
  s.face([[14, 60, 14], [76, 60, 14], [116, 100, 14], [116, 100, 136], [76, 60, 96], [14, 60, 96]], "iso-b", 0);
  s.face([[14, 100, 136], [14, 60, 96], [76, 60, 96], [116, 100, 136]], "iso-b", 0);
  s.face([[14, 60, 14], [76, 60, 14], [116, 100, 14], [14, 100, 14]], "iso-a", 0);
  s.part((g) => {
    g.box(30, 62, 14, 46, 38, 10);
    g.group("iso-blink", (b) => b.box(36, 65, 24, 34, 32, 34, HI));
  }, [0, 16, 0]);
  // The door, swung open: three bolts on its edge and the wheel on its inside.
  s.part((g) => {
    g.box(0, 102, 8, 10, 100, 136);
    g.face([[10, 112, 20], [10, 192, 20], [10, 192, 132], [10, 112, 132]], "iso-c");
    g.face(ring(27), "iso-b").face(ring(9), "iso-a");
    [0, 1, 2].forEach((i) => {
      const [c, d] = [Math.cos((i * 2 * Math.PI) / 3 + Math.PI / 2), Math.sin((i * 2 * Math.PI) / 3 + Math.PI / 2)];
      g.line([[10, 152 + 9 * c, 76 + 9 * d], [10, 152 + 27 * c, 76 + 27 * d]]);
    });
  }, [-12, 0, 0]);
  s.part((g) => g.box(70, 140, 0, 56, 70, 5, GHOST).line([[82, 156, 5], [112, 156, 5]], "iso-dash").line([[82, 172, 5], [112, 172, 5]], "iso-dash").line([[82, 188, 5], [100, 188, 5]], "iso-dash"), [0, 14, 0]);
  return s.svg(className);
}

/** On call: a desk that is watched, and the lamp that lights when something breaks. */
export function OnCallArt({ className }: Art) {
  const s = new Scene();
  s.cyl(104, -34, 0, 18, 32);
  s.box(0, 0, 0, 16, 76, 50).box(196, 0, 0, 16, 76, 50).box(-6, -6, 50, 224, 90, 9);
  s.part((g) => {
    g.box(54, 16, 59, 16, 10, 12).box(14, 14, 71, 104, 9, 68);
    g.line([[24, 23, 104], [46, 23, 104], [54, 23, 124], [64, 23, 84], [72, 23, 110], [78, 23, 104], [108, 23, 104]], "iso-line iso-pulse");
  });
  s.part((g) => {
    g.box(146, 16, 59, 14, 10, 12).box(128, 14, 71, 50, 9, 48);
    [108, 98, 88].forEach((z, i) => g.line([[136, 23, z], [i === 1 ? 156 : 168, 23, z]], "iso-thin"));
  });
  s.part((g) => g.box(38, 44, 59, 70, 24, 5), [0, 0, 10]);
  s.part((g) => g.cyl(188, 56, 59, 15, 6).group("iso-blink", (b) => b.cyl(188, 56, 65, 10, 20, HI)));
  return s.svg(className);
}

export const SERVICE_ART: Partial<Record<string, (p: Art) => React.ReactElement>> = {
  "agentic-ai-development": AgentsArt,
  "gen-ai-rag-solutions": AnswersArt,
  "ai-poc-mvp-development": TestArt,
  "copilots-conversational-ai": AssistantArt,
  "cloud-architecture-devops": CloudArt,
  "ai-security": SafeArt,
};

/** The ground each practice's drawing stands on, the same wherever it appears: soft Pine unless named here. */
export const SERVICE_GROUND: Record<string, "dark" | "volt"> = {
  "gen-ai-rag-solutions": "dark",
  "copilots-conversational-ai": "volt",
  "ai-security": "dark",
};
/** A practice's drawing on its ground, filling the box it is given. */
export function ServicePlate({ slug, className = "", dark = false }: { slug: string; className?: string; dark?: boolean }) {
  const Art = SERVICE_ART[slug];
  const ground = dark ? "dark" : SERVICE_GROUND[slug];
  return Art ? (
    <span className={`iso-plate${ground ? ` iso-plate--${ground}` : ""} ${className}`.trim()}>
      <Art className={ground ? `iso--${ground}` : ""} />
    </span>
  ) : null;
}

/* ------------------------------------------------------------------ how it goes */

/** Scope: the whole plan, and the one square of it to start with. */
export function ScopeArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 150, 150, 8);
  [30, 60, 90, 120].forEach((v) => s.line([[v, 0, 8], [v, 150, 8]], "iso-thin").line([[0, v, 8], [150, v, 8]], "iso-thin"));
  s.part((p) => p.group("iso-lift", (g) => {
    g.box(60, 60, 8, 30, 30, 26, HI);
    g.line([[75, 75, 34], [75, 75, 92]]).prism([[75, 75, 92], [75, 75, 68], [111, 75, 80]], [0, 0.01, 0]);
  }), [0, 0, 24]);
  return s.svg(className);
}

/** The thin slice: one slab taken out of the block, end to end. */
export function SliceArt({ className }: Art) {
  const s = new Scene();
  for (let i = 0; i < 6; i++) {
    if (i === 3) s.part((p) => p.group("iso-lift", (g) => g.box(i * 26, 0, 44, 20, 124, 112, HI)));
    else s.part((g) => g.box(i * 26, 0, 0, 20, 124, 112), [0, 0, 22]);
  }
  return s.svg(className);
}

/** Ship: a parcel through the checks and out the other side. */
export function ShipArt({ className }: Art) {
  const s = new Scene();
  beltX(s, 0, 0, 230, 52, 14);
  s.part((g) => g.box(24, 12, 14, 28, 28, 24));
  s.box(84, -16, 0, 18, 12, 92);
  s.box(84, -16, 92, 18, 96, 16);
  s.box(84, 68, 0, 18, 12, 92);
  s.part((p) => p.group("iso-lift", (g) => {
    g.box(152, 10, 14, 34, 34, 30, HI);
    g.line([[160, 44, 28], [167, 44, 21], [179, 44, 36]]);
  }));
  return s.svg(className);
}

/** Hand over: from our side to yours, or back again. */
export function HandoverArt({ className }: Art) {
  const s = new Scene();
  s.box(0, 0, 0, 84, 84, 44).part((g) => g.box(20, 20, 44, 44, 44, 34));
  s.box(84, 28, 26, 126, 28, 10);
  [106, 140, 174].forEach((x, i) =>
    s.part((p) => p.group("iso-hop", (g) => tri(g, x, 42, 36, 22, 8, HI), { "--i": i } as CSSProperties))
  );
  s.box(210, 0, 0, 84, 84, 44);
  s.part((g) => {
    g.box(230, 20, 44, 44, 44, 78);
    [62, 80, 98].forEach((z) => g.line([[238, 64, z], [266, 64, z]], "iso-thin"));
  });
  return s.svg(className);
}

/* ------------------------------------------------------------------ the numbers, drawn to count */

/** Five weeks, five steps, a flag at the top. */
export function WeeksArt({ className }: Art) {
  const s = new Scene();
  for (let i = 0; i < 5; i++) {
    const h = 18 + i * 24;
    s.part((g) => {
      g.box(i * 50, 0, 0, 44, 74, h, i === 4 ? HI : undefined);
      if (i < 4) return;
      g.line([[222, 37, 114], [222, 37, 180]]).prism([[222, 37, 180], [222, 37, 152], [264, 37, 166]], [0, 0.01, 0]);
    });
  }
  return s.svg(className);
}

/** A block with the top thirty hundredths gone. */
export function SavingArt({ className }: Art) {
  const s = new Scene();
  s.part((g) => {
    g.box(0, 0, 0, 84, 84, 112);
    for (let z = 16; z < 112; z += 16) g.line([[2, 84, z], [81, 84, z], [84, 81, z], [84, 2, z]], "iso-thin");
  }, [0, 0, 8]);
  s.part((p) => p.group("iso-float", (g) => g.box(0, 0, 124, 84, 84, 48, GHOST)));
  return s.svg(className);
}

/** Fifty blocks: five by five, two high. One is lit. */
export function FiftyArt({ className }: Art) {
  const s = new Scene();
  for (let z = 0; z < 2; z++)
    for (let x = 0; x < 5; x++)
      for (let y = 0; y < 5; y++) {
        const block = (g: Scene) => g.box(x * 24, y * 24, z * 24, 19, 19, 19, z === 1 && x === 3 && y === 3 ? HI : undefined);
        // Only the top five by five can be lifted: the ones under them have nowhere to go.
        if (z) s.part(block);
        else block(s);
      }
  return s.svg(className);
}

/** Twenty of the mark's triangles, and the place kept for the next. */
export function TwentyArt({ className }: Art) {
  const s = new Scene();
  for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) s.part((g) => tri(g, x * 32, y * 32, 0, 26, 10, x === 4 && y === 3 ? HI : undefined));
  s.part((g) => tri(g, 160, 48, 0, 26, 10, GHOST));
  return s.svg(className);
}

/** Ten coins of a bill: seven to pay, three taken off. */
export function CoinsArt({ className }: Art) {
  const s = new Scene();
  s.box(-52, -52, -10, 104, 104, 10);
  for (let i = 0; i < 7; i++) s.part((g) => g.cyl(0, 0, i * 13, 38, 11), [18, 0, 0]);
  for (let i = 0; i < 3; i++)
    s.part((p) => p.group("iso-float", (g) => g.cyl(0, 0, 112 + i * 17, 38, 11, HI), { "--i": i } as CSSProperties), [18, 0, 0]);
  return s.svg(className);
}

/* ------------------------------------------------------------------ meeting, asking, keeping */

const laptop = (s: Scene, x: number, y: number, z: number) =>
  s.prism([[x, y, z + 3], [x + 40, y, z + 3], [x + 40, y - 8, z + 32], [x, y - 8, z + 32]], [0, 2, 0]).box(x, y, z, 40, 26, 3);

/** The call: a table, two laptops, and seats for both sides. */
export function MeetingArt({ className }: Art) {
  const s = new Scene();
  [50, 140].forEach((x) => s.part((g) => g.cyl(x, -44, 0, 20, 34), [0, -12, 0]));
  s.box(8, 8, 0, 10, 10, 50).box(172, 8, 0, 10, 10, 50).box(8, 92, 0, 10, 10, 50).box(172, 92, 0, 10, 10, 50);
  s.box(0, 0, 50, 190, 110, 9);
  [26, 116].forEach((x) => s.part((g) => laptop(g, x, 58, 59)));
  s.part((p) => p.group("iso-lift", (g) => g.prism([[82, 34, 59], [102, 24, 59], [102, 44, 59]].map(([x, y, z]): P3 => [x, y, z]), [0, 0, 12], HI)));
  s.part((g) => g.cyl(92, 86, 59, 7, 12));
  [50, 140].forEach((x) => s.part((g) => g.cyl(x, 154, 0, 20, 34), [0, 12, 0]));
  return s.svg(className);
}

/** A question mark in blocks, with its point lit. */
export function QuestionArt({ className }: Art) {
  const rows = [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."];
  const s = new Scene();
  const u = 26;
  s.box(-20, -20, -10, u * 5 + 40, u + 40, 10);
  for (let r = rows.length - 1; r >= 0; r--)
    for (let c = 0; c < 5; c++) {
      if (rows[r][c] !== "#") continue;
      const z = (rows.length - 1 - r) * u;
      if (r === 6) s.part((p) => p.group("iso-blink", (g) => g.box(c * u, 0, z, u, u, u, HI)));
      else s.part((g) => g.box(c * u, 0, z, u, u, u), [0, 16, 0]);
    }
  return s.svg(className);
}

/** Nine crates, one for each project on the page. */
export function CratesArt({ className }: Art) {
  const s = new Scene();
  const u = 62;
  s.box(-12, -12, -12, u * 3 + 24, u * 2 + 24, 12);
  const crate = (g: Scene, x: number, y: number, z: number, hi = false) => {
    const w = u - 5;
    g.box(x, y, z, w, w, w, hi ? HI : undefined);
    g.line([[x + 8, y + w, z + 8], [x + w - 8, y + w, z + w - 8]], "iso-thin").line([[x + w, y + 8, z + w - 8], [x + w, y + w - 8, z + 8]], "iso-thin");
  };
  for (let x = 0; x < 3; x++)
    for (let y = 0; y < 2; y++) {
      // A crate with another on top of it stays where it is.
      if (y === 0 && x < 2) crate(s, x * u, y * u, 0);
      else s.part((g) => crate(g, x * u, y * u, 0));
    }
  crate(s, 0, 0, u);
  s.part((g) => crate(g, u, 0, u));
  s.part((p) => p.group("iso-lift", (g) => crate(g, 0, 0, u * 2, true)));
  return s.svg(className);
}

/* ------------------------------------------------------------------ the hero: the line from pilot to production */

const STEP = 200;
const STOPS: P3[] = [0, 1, 2, 3, 4, 5, 6].map((i): P3 => [Math.floor(i / 2) * STEP, -Math.ceil(i / 2) * STEP, 12]);
const PARTS = 12;
const at = (t: number): [number, number] => {
  const f = Math.min(t * 6, 5.999);
  const i = Math.floor(f);
  const [ax, ay] = flat(STOPS[i]);
  const [bx, by] = flat(STOPS[i + 1]);
  return [ax + (bx - ax) * (f - i), ay + (by - ay) * (f - i)];
};
const [ox, oy] = flat(STOPS[0]);
/** The parts' journey, as one set of keyframes: straight runs between the stops. */
const RIDE = `@keyframes iso-ride{${STOPS.map((p, i) => {
  const [x, y] = flat(p);
  return `${((i / 6) * 100).toFixed(2)}%{transform:translate(${(x - ox).toFixed(1)}px,${(y - oy).toFixed(1)}px)}`;
}).join("")}}`;

type Stop = (g: Scene, x: number, y: number) => void;
const base = (g: Scene, x: number, y: number, h = 50, w = 92) => g.box(x - w / 2, y - w / 2, 0, w, w, h);
const evals: Stop = (g, x, y) => {
  base(g, x, y, 58);
  g.face([[x - 34, y + 46, 12], [x + 34, y + 46, 12], [x + 34, y + 46, 46], [x - 34, y + 46, 46]], "iso-a");
  [37, 29, 21].forEach((z) => g.line([[x - 8, y + 46, z], [x + 26, y + 46, z]], "iso-thin"));
  g.line([[x - 27, y + 46, 30], [x - 22, y + 46, 24], [x - 14, y + 46, 37]]);
  g.part((p) => p.box(x - 26, y - 26, 58, 52, 52, 8).line([[x - 14, y, 66], [x - 4, y + 12, 66], [x + 16, y - 12, 66]]));
};

const monitoring: Stop = (g, x, y) => {
  base(g, x, y);
  g.part((p) => p.box(x - 6, y - 10, 50, 12, 12, 14).box(x - 42, y - 8, 64, 84, 8, 56).line([[x - 34, y, 90], [x - 14, y, 90], [x - 7, y, 106], [x + 2, y, 74], [x + 9, y, 95], [x + 14, y, 90], [x + 34, y, 90]], "iso-line iso-pulse"));
};

const costs: Stop = (g, x, y) => {
  base(g, x, y);
  for (let k = 0; k < 4; k++) g.part((p) => p.cyl(x - 18, y + 12, 50 + k * 10, 18, 8), [0, 12, 0]);
  for (let k = 0; k < 2; k++) g.part((p) => p.cyl(x + 20, y - 14, 50 + k * 10, 18, 8), [12, 0, 0]);
  g.line([[x - 30, y + 46, 34], [x - 8, y + 46, 34], [x + 8, y + 46, 18], [x + 30, y + 46, 18]]);
};

const guardrails: Stop = (g, x, y) => {
  base(g, x, y);
  g.box(x - 38, y - 6, 50, 10, 12, 52).box(x + 28, y - 6, 50, 10, 12, 52);
  // The bar drops when it is pointed at.
  g.part((p) => {
    p.box(x - 42, y - 8, 78, 84, 16, 16);
    [0, 1, 2, 3].forEach((k) => {
      const a = x - 38 + k * 21;
      p.face([[a, y + 8, 78], [a + 9, y + 8, 78], [a + 16, y + 8, 94], [a + 7, y + 8, 94]], "iso-b iso-hi", 0);
    });
  }, [0, 0, -14]);
};

const onCall: Stop = (g, x, y) => {
  base(g, x, y, 40);
  g.cyl(x, y, 40, 26, 8);
  g.part((p) =>
    p.box(x - 5, y - 5, 48, 10, 10, 30).cyl(x, y, 78, 18, 5).group("iso-blink", (b) => b.cyl(x, y, 83, 13, 24, HI))
  );
};

/* The same five checks, each on its own: what the readiness check scores. */
const alone = (draw: Stop) =>
  function StopArt({ className }: Art) {
    const s = new Scene();
    draw(s, 0, 0);
    return s.svg(className);
  };
export const EvalsArt = alone(evals);
export const MonitoringArt = alone(monitoring);
export const CostsArt = alone(costs);
export const GuardrailsArt = alone(guardrails);
export const LampArt = alone(onCall);

/**
 * The hero's scene. Triangles from the mark leave the pilot under its glass dome, ride one belt through
 * evals, monitoring, cost controls and guardrails, pass the on-call lamp and go into production.
 */
export function LineArt({ className }: Art) {
  const s = new Scene();
  const LIFT: P3 = [0, 0, 22];
  const stop = (i: number, draw: Stop) =>
    s.part((p) => p.group("iso-stop", (g) => draw(g, STOPS[i][0], STOPS[i][1]), { "--i": i } as CSSProperties), LIFT);

  for (let i = 0; i < 6; i++) {
    const [x, y] = STOPS[i];
    if (i % 2 === 0) beltY(s, x - 22, y - STEP, STEP);
    else beltX(s, x, y - 22, STEP);
  }
  for (let k = 0; k < PARTS; k++) {
    const t = (k + 0.5) / PARTS;
    const [x, y] = at(t);
    s.group("iso-part", (g) => tri(g, 0, 0, 12, 24, 9, HI), {
      transform: `translate(${(x - ox).toFixed(1)}px, ${(y - oy).toFixed(1)}px)`,
      animationDelay: `${(-t * 36).toFixed(2)}s`,
    });
  }

  stop(1, evals);

  stop(3, costs);

  stop(5, onCall);

  stop(0, (g, x, y) => {
    g.cyl(x, y, 0, 50, 26).cyl(x, y, 26, 42, 4);
    g.box(x - 15, y - 15, 30, 30, 30, 28, HI);
    g.dome(x, y, 30, 40, 78);
  });

  stop(2, monitoring);

  stop(4, guardrails);

  stop(6, (g, x, y) => {
    g.box(x - 78, y - 60, 0, 156, 120, 14);
    ([[-66, 74, 1], [-8, 104, 3]] as const).forEach(([dx, h, on]) => {
      g.box(x + dx, y - 34, 14, 52, 60, h);
      for (let z = 28, i = 0; z < h + 6; z += 17, i++) {
        g.line([[x + dx + 8, y + 26, z], [x + dx + 32, y + 26, z]], "iso-thin");
        g.face([[x + dx + 39, y + 26, z - 3], [x + dx + 45, y + 26, z - 3], [x + dx + 45, y + 26, z + 3], [x + dx + 39, y + 26, z + 3]], `iso-b${i === on ? " iso-hi iso-blink" : ""}`);
      }
    });
    g.group("iso-float", (c) => cloud(c, x - 66, y - 26, 142, 0.82, 40));
  });

  const names = ["Pilot", "Evals", "Monitoring", "Cost controls", "Guardrails", "On call", "Production"];
  names.forEach((n, i) => {
    const [x, y] = STOPS[i];
    const d = i === 0 ? 74 : i === 6 ? 96 : 73;
    s.label([x + d, y + d, 0], n);
  });

  return (
    <>
      <style>{RIDE}</style>
      {s.svg(`iso--solo ${className ?? ""}`, 10)}
    </>
  );
}

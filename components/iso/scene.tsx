import type { CSSProperties, ReactNode } from "react";

/**
 * The isometric drawing kit. A scene is built from solids placed in three dimensions (x runs down to the
 * right, y down to the left, z up) and comes out as one flat SVG, painted in the order things are added, so
 * add the ones at the back first.
 *
 * Solids are built the way Hairline builds them (MIT, github.com/lucasmarkes/hairline): a rounded footprint,
 * one outline round the whole solid, no line down its corners, and a dim crease just inside the edge of its
 * top. Unlike Hairline's, they keep a colour for each way a face points. Those are set in app/iso.css, so one
 * drawing works on every ground and in both palettes.
 *
 * `part` marks something the pointer can pick up; components/IsoPointer.tsx does the picking.
 */
export type P3 = [number, number, number];
/** `round`: how far its corners are rounded, when the shape should keep more of its own. */
export type Solid = { hi?: boolean; ghost?: boolean; round?: number };

const COS = Math.cos(Math.PI / 6);
const r1 = (n: number) => Math.round(n * 10) / 10;
export const flat = ([x, y, z]: P3): [number, number] => [r1((x - y) * COS), r1((x + y) / 2 - z)];

const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const facing = (n: P3) => n[0] + n[1] + n[2];

const scale = (a: P3, k: number): P3 => [a[0] * k, a[1] * k, a[2] * k];
const size = (a: P3) => Math.hypot(...a);

/** A flat outline with its corners rounded: to `max`, or less where the edges beside a corner are short. */
const rounded = (pts: P3[], max: number, share = 0.22): P3[] =>
  pts.flatMap((p, i) => {
    const toA = sub(pts[(i + pts.length - 1) % pts.length], p);
    const toB = sub(pts[(i + 1) % pts.length], p);
    const r = Math.min(max, share * Math.min(size(toA), size(toB)));
    if (r < 0.4) return [p];
    const from = add(p, scale(toA, r / size(toA)));
    const to = add(p, scale(toB, r / size(toB)));
    const steps = r < 2.5 ? 2 : 3;
    return Array.from({ length: steps + 1 }, (_, k): P3 => {
      const t = k / steps;
      return add(add(scale(from, (1 - t) ** 2), scale(p, 2 * t * (1 - t))), scale(to, t * t));
    });
  });

/** The outline round a set of flat points, when nothing in it bends inward. */
const around = (points: [number, number][]) => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: [number, number][]) => {
    const out: [number, number][] = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(pts), ...half(pts.reverse())];
};
/** A path in steps from point to point, which is about half the length of one in whole positions. */
const trace = (pts: [number, number][], close = true) =>
  pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}l`;
    const dx = r1(x - pts[i - 1][0]);
    const dy = r1(y - pts[i - 1][1]);
    return dx || dy ? `${d}${i > 1 && dx >= 0 ? " " : ""}${dx}${dy < 0 ? "" : " "}${dy}` : d;
  }, "") + (close ? "z" : "");

/** How far a part travels when the pointer picks it up, in the scene's own directions. */
const UP: P3 = [0, 0, 14];

export class Scene {
  private els: ReactNode[] = [];
  private box4 = [Infinity, Infinity, -Infinity, -Infinity];
  /** `held`: this scene is already inside a part, so nothing in it is picked up on its own. */
  constructor(private held = false) {}

  private see(p: P3) {
    const [x, y] = flat(p);
    this.seeFlat(x, y);
    return `${x},${y}`;
  }
  private seeFlat(x: number, y: number) {
    const b = this.box4;
    b[0] = Math.min(b[0], x);
    b[1] = Math.min(b[1], y);
    b[2] = Math.max(b[2], x);
    b[3] = Math.max(b[3], y);
  }
  private path(pts: P3[], close = true) {
    pts.forEach((p) => this.see(p));
    return trace(pts.map(flat), close);
  }
  private push(el: (key: number) => ReactNode) {
    this.els.push(el(this.els.length));
    return this;
  }

  /** A flat shape drawn on a solid: a panel, a window, a light. `r` rounds its corners. */
  face(pts: P3[], cls: string, r = 3) {
    const d = this.path(pts.length > 8 ? pts : rounded(pts, r, 0.18));
    return this.push((k) => <path key={k} d={d} className={`iso-mark ${cls}`} />);
  }
  /** An open line. */
  line(pts: P3[], cls = "iso-line") {
    const points = pts.map((p) => this.see(p)).join(" ");
    return this.push((k) => <polyline key={k} points={points} className={cls} />);
  }

  /** Any flat outline pushed along `v`, which must point toward the reader (up, or down either side). */
  prism(outline: P3[], v: P3, { hi, ghost, round = 5 }: Solid = {}) {
    const base = rounded(outline, round);
    const count = base.length;
    const next = (i: number) => (i + 1) % count;
    const n = base.reduce<P3>((s, a, i) => add(s, cross(a, base[next(i)])), [0, 0, 0]);
    const side = (m: P3) => (m[2] >= m[0] && m[2] >= m[1] ? "a" : m[1] >= m[0] ? "b" : "c");
    const out = base.map((a, i) => {
      const m = cross(sub(base[next(i)], a), n);
      return scale(m, 1 / size(m));
    });
    const seen = out.map((m) => facing(m) > 0.001);

    // The sides in view, as strips: one for each run of edges that points the same way.
    const strips: { cls: string; d: string; near: number }[] = [];
    const starts = out.map((m, i) => i).filter((i) => {
      const before = (i + count - 1) % count;
      return seen[i] && !(seen[before] && side(out[before]) === side(out[i]));
    });
    for (const start of starts) {
      const cls = side(out[start]);
      const foot = [base[start]];
      for (let i = start, k = 0; k < count && seen[i] && side(out[i]) === cls; i = next(i), k++) foot.push(base[next(i)]);
      strips.push({
        cls,
        d: this.path([...foot, ...foot.map((p) => add(p, v)).reverse()]),
        near: foot.reduce((s, p) => s + facing(p), 0) / foot.length,
      });
    }
    strips.sort((p, q) => p.near - q.near);
    const cap = base.map((p) => add(p, v));
    strips.push({ cls: side(v), d: this.path(cap), near: 0 });
    const look = (cls: string) => `iso-${cls}${hi ? " iso-hi" : ""}`;
    if (ghost) return this.push((k) => <path key={k} d={strips.map((s) => s.d).join("")} className="iso-ghost" />);

    const turns = outline.map((p, i) => {
      const [a, b] = [outline[(i + 1) % outline.length], outline[(i + 2) % outline.length]];
      return Math.sign(facing(cross(sub(a, p), sub(b, a))));
    });
    const plain = turns.every((t) => t === turns[0]);
    const whole = plain ? trace(around([...base, ...cap].map(flat))) : strips.map((s) => s.d).join("");

    // The crease: the cap's edge over the sides in view, a little way in.
    const inset = Math.min(1.8, Math.min(...outline.map((p, i) => size(sub(outline[(i + 1) % outline.length], p)))) * 0.09);
    let crease = "";
    if (inset > 0.7 && size(v) > 1)
      for (let i = 0; i < count; i++) {
        const before = (i + count - 1) % count;
        if (!seen[i] || seen[before]) continue;
        const run: P3[] = [];
        for (let e = i, k = 0; k < count && seen[e]; e = next(e), k++) {
          const m = add(out[(e + count - 1) % count], out[e]);
          run.push(sub(cap[e], scale(m, inset / Math.max(size(m), 0.2))));
          if (!seen[next(e)]) run.push(sub(cap[next(e)], scale(out[e], inset)));
        }
        crease += this.path(run, false);
      }
    return this.push((k) => (
      <g key={k}>
        <path d={whole} className="iso-o" />
        {strips.map((s, i) => (
          <path key={i} d={s.d} className={look(s.cls)} />
        ))}
        {crease ? <path d={crease} className="iso-crease" /> : null}
      </g>
    ));
  }
  box(x: number, y: number, z: number, w: number, d: number, h: number, s?: Solid) {
    return this.prism([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], [0, 0, h], s);
  }
  /** An upright cylinder: `x`, `y` is its centre. */
  cyl(x: number, y: number, z: number, r: number, h: number, { hi, ghost }: Solid = {}) {
    const [cx, bottom] = flat([x, y, z]);
    const top = r1(bottom - h);
    const rx = r1(r * 1.2247);
    const ry = r1(r * 0.7071);
    this.seeFlat(cx - rx, top - ry);
    this.seeFlat(cx + rx, bottom + ry);
    const more = hi ? " iso-hi" : "";
    const body = `M${r1(cx - rx)} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${r1(cx + rx)} ${bottom}V${top}`;
    const lid = `M${r1(cx - rx)} ${top}A${rx} ${ry} 0 0 1 ${r1(cx + rx)} ${top}A${rx} ${ry} 0 0 1 ${r1(cx - rx)} ${top}Z`;
    if (ghost) return this.push((k) => <path key={k} d={body + lid} className="iso-ghost" />);
    const ix = r1(rx - 2.2);
    return this.push((k) => (
      <g key={k}>
        <path d={`${body}A${rx} ${ry} 0 0 0 ${r1(cx - rx)} ${top}Z`} className="iso-o" />
        <path d={body} className={`iso-b${more}`} />
        <path d={lid} className={`iso-a${more}`} />
        <path d={`M${r1(cx - ix)} ${top}A${ix} ${r1(ry - 1.3)} 0 0 0 ${r1(cx + ix)} ${top}`} className="iso-crease" />
      </g>
    ));
  }
  /** A glass dome over a round base. */
  dome(x: number, y: number, z: number, r: number, h: number) {
    const [cx, cy] = flat([x, y, z]);
    const rx = r1(r * 1.2247);
    const ry = r1(r * 0.7071);
    this.seeFlat(cx - rx, cy - h);
    return this.push((k) => (
      <path key={k} d={`M${r1(cx - rx)} ${cy}C${r1(cx - rx)} ${r1(cy - h * 1.33)} ${r1(cx + rx)} ${r1(cy - h * 1.33)} ${r1(cx + rx)} ${cy}A${rx} ${ry} 0 0 1 ${r1(cx - rx)} ${cy}`} className="iso-glass" />
    ));
  }
  /** A symbol from an SVG sprite, lying flat on a level surface and centred on a point. */
  mark([x, y, z]: P3, href: string, size: number) {
    const [e, f] = flat([x - size / 2, y - size / 2, z]);
    return this.push((k) => (
      <use key={k} href={href} width={size} height={size} transform={`matrix(.866 .5 -.866 .5 ${e} ${f})`} className="iso-logo" />
    ));
  }
  /** Words, always upright and centred on a point. */
  label(p: P3, words: string) {
    const [x, y] = flat(p);
    this.seeFlat(x, y + 6);
    return this.push((k) => (
      <text key={k} x={x} y={y} className="iso-label">
        {words}
      </text>
    ));
  }
  private inside(cls: string, draw: (s: Scene) => void, held: boolean, style?: CSSProperties) {
    const inner = new Scene(held);
    draw(inner);
    const b = inner.box4;
    this.seeFlat(b[0], b[1]);
    this.seeFlat(b[2], b[3]);
    return this.push((k) => (
      <g key={k} className={cls} style={style}>
        {inner.els}
      </g>
    ));
  }
  /** Solids that move together. */
  group(cls: string, draw: (s: Scene) => void, style?: CSSProperties) {
    return this.inside(cls, draw, this.held, style);
  }
  /** One thing the pointer can pick up, and which way it goes when it is: up, unless `by` says otherwise. */
  part(draw: (s: Scene) => void, by: P3 = UP) {
    if (this.held) {
      draw(this);
      return this;
    }
    const [x, y] = flat(by);
    const style = by === UP ? undefined : ({ "--mx": `${x}px`, "--my": `${y}px` } as CSSProperties);
    return this.inside("iso-m", draw, true, style);
  }

  /** The finished drawing. Decorative: the words beside it say what it shows. */
  svg(className = "", pad = 14) {
    const [x0, y0, x1, y1] = this.box4;
    return (
      <svg
        viewBox={`${r1(x0 - pad)} ${r1(y0 - pad)} ${r1(x1 - x0 + pad * 2)} ${r1(y1 - y0 + pad * 2)}`}
        className={`iso ${className}`.trim()}
        aria-hidden="true"
        focusable="false"
      >
        {this.els}
      </svg>
    );
  }
}

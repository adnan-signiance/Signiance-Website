import type { CSSProperties, ReactNode } from "react";

/**
 * A small isometric drawing kit. A scene is built from solids placed in three dimensions (x runs down to
 * the right, y down to the left, z up) and comes out as one flat, outlined SVG. Solids are painted in the
 * order they are added, so add the ones at the back first. Colours are set in app/iso.css: each face takes
 * a class for the way it points, so one drawing works on Bone, Pine, Ink and Volt.
 */
export type P3 = [number, number, number];
export type Solid = { hi?: boolean; ghost?: boolean };

const COS = Math.cos(Math.PI / 6);
const r1 = (n: number) => Math.round(n * 10) / 10;
export const flat = ([x, y, z]: P3): [number, number] => [r1((x - y) * COS), r1((x + y) / 2 - z)];

const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const facing = (n: P3) => n[0] + n[1] + n[2];

export class Scene {
  private els: ReactNode[] = [];
  private box4 = [Infinity, Infinity, -Infinity, -Infinity];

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
  private push(el: (key: number) => ReactNode) {
    this.els.push(el(this.els.length));
    return this;
  }

  /** A closed flat shape. */
  face(pts: P3[], cls: string) {
    const points = pts.map((p) => this.see(p)).join(" ");
    return this.push((k) => <polygon key={k} points={points} className={cls} />);
  }
  /** An open line. */
  line(pts: P3[], cls = "iso-line") {
    const points = pts.map((p) => this.see(p)).join(" ");
    return this.push((k) => <polyline key={k} points={points} className={cls} />);
  }

  /** Any flat outline pushed along `v`, which must point toward the reader (up, or down either side). */
  prism(base: P3[], v: P3, { hi, ghost }: Solid = {}) {
    const n = base.reduce<P3>((s, a, i) => add(s, cross(a, base[(i + 1) % base.length])), [0, 0, 0]);
    const side = (m: P3) => (m[2] >= m[0] && m[2] >= m[1] ? "a" : m[1] >= m[0] ? "b" : "c");
    const cls = (m: P3) => `iso-${side(m)}${hi ? " iso-hi" : ""}${ghost ? " iso-ghost" : ""}`;
    const sides = base
      .map((a, i) => {
        const b = base[(i + 1) % base.length];
        return { pts: [a, b, add(b, v), add(a, v)], m: cross(sub(b, a), n) };
      })
      .filter((f) => facing(f.m) > 0.001)
      .sort((p, q) => p.pts.reduce((s, x) => s + facing(x), 0) - q.pts.reduce((s, x) => s + facing(x), 0));
    sides.forEach((f) => this.face(f.pts, cls(f.m)));
    return this.face(base.map((p) => add(p, v)), cls(v));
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
    const more = `${hi ? " iso-hi" : ""}${ghost ? " iso-ghost" : ""}`;
    return this.push((k) => (
      <g key={k}>
        <path d={`M${r1(cx - rx)} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${r1(cx + rx)} ${bottom}V${top}`} className={`iso-b${more}`} />
        <ellipse cx={cx} cy={top} rx={rx} ry={ry} className={`iso-a${more}`} />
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
  /** Solids that move or react together. */
  group(cls: string, draw: (s: Scene) => void, style?: CSSProperties) {
    const inner = new Scene();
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

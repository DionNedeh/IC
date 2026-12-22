// The workbench the plant is built on: one mesh builder for each material, a
// stack of local frames, and the pieces of equipment that turn up all over a
// power station (pumps, tanks, heat exchangers, valves, cabinets, handrails).
//
// Units are metres. +X runs from the auxiliary building to the turbine hall,
// +Y is up from the ground, and +Z points at the default camera. Buildings are
// cut open along their +Z side.

import { Builder } from '../../src/geometry.js';
import { DEG, TAU, mul, chain, translate, rotX, rotY, rotZ, scale } from '../../src/math.js';
import { figure } from '../../src/figure.js';
import { PART_ID } from '../parts.js';
import { MATERIALS } from './materials.js';

export { DEG, TAU, mul, chain, translate, rotX, rotY, rotZ, scale };

/** Frames that lay the Y axis, about which things are lathed, along X or Z. Angle 0 still faces +Z along X. */
export const ALONG_X = rotZ(-90 * DEG); // angles turn from the front (+Z) over the bottom
export const ALONG_Z = rotX(90 * DEG);

/** A profile with a rounded cap at each end, for lathing pressure vessels: radius r, from y0 to y1 over the caps. */
export function capsule(r, y0, y1, cap = r * 0.5, step = 15) {
  const p = [[0, y0]];
  for (let t = -90 + step; t <= 0; t += step) p.push([r * Math.cos(t * DEG), y0 + cap + cap * Math.sin(t * DEG)]);
  for (let t = 0; t <= 90 - step; t += step) p.push([r * Math.cos(t * DEG), y1 - cap + cap * Math.sin(t * DEG)]);
  p.push([0, y1]);
  return p;
}

export function createKit() {
  const builders = new Map(), ctx = { pid: 0 }, moving = [], routes = {};
  let frame = null;

  const part = (key) => {
    if (!(key in PART_ID)) throw new Error(`Unknown part "${key}"`);
    ctx.pid = PART_ID[key];
  };
  /**
   * The builder for a material, set to the current frame. `fine` is given for
   * small detail: the size in metres of its largest piece, below which on
   * screen the renderer leaves it out.
   */
  const g = (mat, fine = 0) => {
    const key = fine ? `${mat}~${fine}` : mat;
    if (!builders.has(key)) {
      if (!MATERIALS[mat]) throw new Error(`Unknown material "${mat}"`);
      builders.set(key, new Builder(ctx));
    }
    const b = builders.get(key);
    b.xf = frame;
    return b;
  };
  /** Runs fn with everything it builds placed in a local frame. */
  const at = (m, fn) => {
    const prev = frame;
    frame = prev ? mul(prev, m) : m;
    fn();
    frame = prev;
  };
  const move = (x, y, z, fn, turn = 0) => at(turn ? mul(translate(x, y, z), rotY(turn * DEG)) : translate(x, y, z), fn);

  /**
   * A block given by its bounds. `cut` names the faces that the cutaway made,
   * as a string of x, X, y, Y, z, Z (lower case for the lower end).
   */
  function block(mat, x0, x1, y0, y1, z0, z1, cut = '') {
    const b = g(mat), f = (k) => (cut.includes(k) ? 1 : 0);
    b.solid(true, () => {
      b.flatQuad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], f('X'), [1, 0, 0]);
      b.flatQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], f('x'), [-1, 0, 0]);
      b.flatQuad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], f('Y'), [0, 1, 0]);
      b.flatQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], f('y'), [0, -1, 0]);
      b.flatQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], f('Z'), [0, 0, 1]);
      b.flatQuad([x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0], f('z'), [0, 0, -1]);
    });
  }

  /** Handrail along a run of floor points [x, z] at height y. */
  function rail(points, y, mat = 'crane') {
    const b = g(mat, 0.05);
    for (let i = 1; i < points.length; i++) {
      const [ax, az] = points[i - 1], [bx, bz] = points[i], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 2));
      for (let k = i === 1 ? 0 : 1; k <= n; k++) {
        const x = ax + ((bx - ax) * k) / n, z = az + ((bz - az) * k) / n;
        b.cyl([x, y, z], [x, y + 1.05, z], 0.025, { seg: 4, caps: false });
      }
      for (const h of [0.55, 1.05]) b.cyl([ax, y + h, az], [bx, y + h, bz], 0.022, { seg: 4, caps: false });
    }
  }
  function ladder(x, z, y0, y1, turn = 0, mat = 'struct') {
    move(x, 0, z, () => {
      const b = g(mat, 0.08);
      for (const s of [-0.22, 0.22]) b.box(s, (y0 + y1) / 2, 0, 0.05, y1 - y0, 0.05);
      for (let y = y0 + 0.3; y < y1; y += 0.4) b.box(0, y, 0, 0.44, 0.035, 0.035);
    }, turn);
  }
  /** A flight of steps from the origin of the frame, rising along +X. */
  function stairs(run, rise, width) {
    const n = Math.round(rise / 0.2), b = g('grating', 0.25);
    for (let i = 0; i < n; i++) b.box(((i + 0.5) * run) / n, ((i + 1) * rise) / n, 0, run / n + 0.04, 0.05, width);
    for (const s of [-1, 1]) {
      g('steel', 0.2).cyl([0, 0, (s * width) / 2], [run, rise, (s * width) / 2], 0.09, { seg: 4 });
      g('crane', 0.05).cyl([0, 1, (s * width) / 2], [run, rise + 1, (s * width) / 2], 0.025, { seg: 4 });
    }
  }

  /** Vertical tank on a skirt or legs, standing at the origin of the frame. */
  function tank(mat, r, h, { legs = 0, seg = 9, cap = r * 0.4, bands = true } = {}) {
    const y0 = legs ? legs * 0.8 : 0.25;
    g(mat).lathe(capsule(r, y0, y0 + h, cap, 22.5), 0, TAU, { step: seg * DEG });
    if (legs) for (let i = 0; i < 4; i++) {
      const a = (i + 0.5) * 90 * DEG;
      g('frame').cyl([r * 0.8 * Math.sin(a), 0, r * 0.8 * Math.cos(a)], [r * 0.8 * Math.sin(a), y0 + cap, r * 0.8 * Math.cos(a)], 0.09, { seg: 6 });
    } else g('frame').cyl([0, 0, 0], [0, y0 + cap, 0], r * 0.86, { seg: 20 });
    if (bands) for (const y of [y0 + cap, y0 + h - cap]) g('frame', 0.12).annularSector(r, r + 0.04, y - 0.05, y + 0.05, 0, TAU, { step: 15 * DEG });
    g('pipe', 0.3).cyl([0, y0 + h - 0.05, 0], [0, y0 + h + 0.5, 0], 0.1, { seg: 8 });
  }

  /** Horizontal shell-and-tube heat exchanger along X, centred on the origin at its own axis. */
  function exchanger(mat, r, length, { saddles = 0, nozzle = 'pipe' } = {}) {
    at(ALONG_X, () => {
      g(mat).lathe(capsule(r, -length / 2, length / 2, r * 0.55, 18), 0, TAU, { step: 15 * DEG });
      for (const y of [-length / 2 + r * 0.75, length / 2 - r * 0.75]) g('frame').annularSector(r, r * 1.14, y - 0.07, y + 0.07, 0, TAU, { step: 15 * DEG });
    });
    for (const x of [-length * 0.28, length * 0.28]) {
      if (saddles) g('frame').box(x, -r * 0.5 - saddles / 2, 0, 0.35, saddles + r * 0.6, r * 1.5);
      g(nozzle).cyl([x, r * 0.8, 0], [x, r + 0.55, 0], r * 0.26, { seg: 12 });
      g('frame', 0.3).cyl([x, r + 0.5, 0], [x, r + 0.58, 0], r * 0.36, { seg: 12 });
    }
  }
  /** The same standing upright, on the floor at the origin. */
  function standingExchanger(mat, r, h) {
    g(mat).lathe(capsule(r, 0.9, 0.9 + h, r * 0.6, 18), 0, TAU, { step: 15 * DEG });
    for (const y of [0.9 + r * 0.8, 0.9 + h * 0.24]) g('frame').annularSector(r, r * 1.16, y - 0.06, y + 0.06, 0, TAU, { step: 15 * DEG });
    for (let i = 0; i < 4; i++) g('frame').cyl([r * Math.sin(i * 1.571), 0, r * Math.cos(i * 1.571)], [r * Math.sin(i * 1.571), 1.6, r * Math.cos(i * 1.571)], 0.08, { seg: 6 });
    for (const [y, a] of [[h * 0.35, 0.6], [h * 0.8, -0.7]]) g('pipe').cyl([r * 0.8 * Math.sin(a), y + 0.9, r * 0.8 * Math.cos(a)], [(r + 0.5) * Math.sin(a), y + 0.9, (r + 0.5) * Math.cos(a)], r * 0.24, { seg: 10 });
  }

  /** Horizontal pump set along X on a common base: motor at -X, pump at +X. s is the shaft height. */
  function pumpSet(mat, s, { stages = 1, driver = 'motor' } = {}) {
    const L = s * (3.4 + stages * 0.5);
    g('concrete').box(0, 0.1, 0, L + s * 0.6, 0.2, s * 1.5);
    g('frame').box(0, 0.3, 0, L, 0.2, s * 1.1);
    const y = s + 0.2, xm = -L * 0.27, xp = L * 0.27, wp = L * 0.3;
    if (driver === 'motor') {
      g(mat).cyl([xm - L * 0.18, y, 0], [xm + L * 0.18, y, 0], s * 0.5, { seg: 18 });
      g('dark').cyl([xm - L * 0.23, y, 0], [xm - L * 0.18, y, 0], s * 0.42, { seg: 16 });
      g(mat).box(xm, y + s * 0.5, s * 0.1, L * 0.14, s * 0.3, s * 0.4); // terminal box
      g(mat).box(xm, y - s * 0.55, 0, L * 0.3, s * 0.5, s * 0.8);
      for (let i = -4; i <= 4; i++) g('dark', 0.1).cyl([xm + i * L * 0.036 - 0.015, y, 0], [xm + i * L * 0.036 + 0.015, y, 0], s * 0.54, { seg: 14 });
    }
    g('rotor').cyl([xm, y, 0], [xp + wp * 0.62, y, 0], s * 0.09, { seg: 8 });
    g('crane').box((xm + xp) / 2 + L * 0.02, y, 0, L * 0.08, s * 0.42, s * 0.42); // coupling guard
    g('stainless').at(chain(translate(xp, y, 0), ALONG_X), (b) => b.lathe([[0, -wp / 2], [s * 0.3, -wp / 2], [s * 0.34, -wp * 0.4], [s * 0.52, -wp * 0.34], [s * 0.52, wp * 0.34], [s * 0.34, wp * 0.4], [s * 0.3, wp / 2], [0, wp / 2]], 0, TAU, { step: 20 * DEG }));
    for (let i = 0; i < stages; i++) {
      const x = xp + (stages > 1 ? (i / (stages - 1) - 0.5) * wp * 0.55 : 0);
      g('frame').cyl([x - 0.03, y, 0], [x + 0.03, y, 0], s * 0.57, { seg: 18 });
    }
    g('frame').box(xp, y - s * 0.6, 0, wp * 0.8, s * 0.4, s * 0.7);
    g('pipe').cyl([xp - wp * 0.24, y, 0], [xp - wp * 0.24, y + s * 1.15, 0], s * 0.17, { seg: 12 });
    g('pipe').cyl([xp + wp * 0.24, y, 0], [xp + wp * 0.24, y, s * 0.95], s * 0.2, { seg: 12 });
    return { suction: [xp + wp * 0.24, y, s * 0.95], discharge: [xp - wp * 0.24, y + s * 1.15, 0] };
  }
  /** Vertical pump on the floor at the origin with its motor on top. */
  function standingPump(mat, r, h) {
    g('concrete').cyl([0, 0, 0], [0, 0.2, 0], r * 1.7, { seg: 16 });
    g('stainless').lathe([[0, 0.2], [r * 1.1, 0.2], [r * 1.2, h * 0.12], [r * 1.2, h * 0.24], [r * 0.7, h * 0.32], [0, h * 0.32]], 0, TAU, { step: 20 * DEG });
    for (let i = 0; i < 3; i++) {
      const a = i * 2.094 + 0.4;
      g('frame').box(r * 0.62 * Math.sin(a), h * 0.4, r * 0.62 * Math.cos(a), r * 0.2, h * 0.18, r * 0.2);
    }
    g(mat).cyl([0, h * 0.48, 0], [0, h * 0.9, 0], r * 0.86, { seg: 18 });
    g('dark').cyl([0, h * 0.9, 0], [0, h, 0], r * 0.66, { seg: 16 });
    g('frame').cyl([0, h * 0.47, 0], [0, h * 0.5, 0], r, { seg: 18 });
    g(mat).box(0, h * 0.62, r * 0.95, r * 0.7, h * 0.12, r * 0.4);
    for (const s of [-1, 1]) g('pipe').cyl([s * r, h * 0.18, 0], [s * r * 2.1, h * 0.18, 0], r * 0.34, { seg: 12 });
  }

  /** A valve on a pipe along X through the origin, with its drive standing up. */
  function valve(r, { mat = 'machineBlue', wheel = false, tall = 1 } = {}) {
    g('stainless').at(ALONG_X, (b) => b.lathe([[0, -r * 1.7], [r * 1.35, -r * 1.7], [r * 1.35, -r * 1.45], [r * 1.1, -r * 1.3], [r * 1.45, 0], [r * 1.1, r * 1.3], [r * 1.35, r * 1.45], [r * 1.35, r * 1.7], [0, r * 1.7]], 0, TAU, { step: 24 * DEG }));
    g('stainless').cyl([0, 0, 0], [0, r * 2.4 * tall, 0], r * 0.55, { seg: 10 });
    if (wheel) {
      g('rotor', 0.2).cyl([0, r * 2.4, 0], [0, r * 3.6, 0], r * 0.12, { seg: 6 });
      g(mat, 0.3).annularSector(r * 0.8, r * 0.98, r * 3.4, r * 3.6, 0, TAU, { step: 30 * DEG });
      g(mat, 0.2).box(0, r * 3.5, 0, r * 1.7, r * 0.1, r * 0.14);
    } else {
      g(mat).cyl([0, r * 2.3 * tall, 0], [0, r * 3.7 * tall, 0], r * 0.95, { seg: 14 });
      g('dark').cyl([0, r * 3.7 * tall, 0], [0, r * 4.1 * tall, 0], r * 0.6, { seg: 12 });
    }
  }

  /** A row of n electrical cabinets along X, facing +Z, standing on the floor at the origin's height. */
  function cabinets(n, { w = 0.9, h = 2.3, d = 0.9, mat = 'transformer', lamps = true, face = 'board' } = {}) {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * w;
      g(mat).box(x, h / 2, 0, w - 0.04, h, d);
      if (face) g(face, 0.5).box(x, h * 0.74, d / 2 + 0.01, w - 0.22, h * 0.34, 0.02);
      g('dark', 0.1).box(x + w * 0.32, h * 0.42, d / 2 + 0.02, 0.03, 0.22, 0.04);
      if (lamps) g(i % 3 === 1 ? 'lampRed' : 'lampGreen', 0.08).box(x - w * 0.28, h * 0.95, d / 2 + 0.02, 0.07, 0.05, 0.03);
    }
  }

  const person = (x, y, z, turn = 0) => {
    const was = ctx.pid;
    part('person');
    move(x, y, z, () => figure((mat) => g(mat, 0.9), translate(0, 0, 0)), turn);
    ctx.pid = was;
  };
  /** A light fitting under a ceiling. */
  const lamp = (x, y, z, length = 2.4) => g('lampWarm', 0.3).box(x, y, z, length, 0.06, 0.22);

  /**
   * Something that moves or repeats: `make(builder)` models it once, and it is
   * drawn at each matrix. Returns the entry, whose matrices can be rewritten.
   */
  function instances(name, material, count, make, { fine = 0, lods = [make] } = {}) {
    if (!MATERIALS[material]) throw new Error(`Unknown material "${material}"`);
    const entry = {
      name, material, fine, matrices: new Float32Array(count * 16),
      builders: lods.map((fn) => { const b = new Builder(ctx); fn(b); return b; }),
      set(i, m) { this.matrices.set(m, i * 16); },
    };
    for (let i = 0; i < count; i++) entry.set(i, translate(0, 0, 0));
    moving.push(entry);
    return entry;
  }

  /** Remembers the line of a pipe under a name, for the animated flows to follow, and returns its points. */
  const route = (name, points, r) => {
    (routes[name] ||= []).push(points.map((p) => [...p, r]));
    return points;
  };

  /** Packs everything into meshes, in the form Renderer.addMesh takes. */
  function finish() {
    const parts = [];
    let triangles = 0;
    for (const [key, b] of builders) {
      const [material, fine] = key.split('~'), mesh = b.toMesh();
      triangles += mesh.idx.length / 3;
      parts.push({ name: key, material, mesh, matrices: null, fine: Number(fine ?? 0) });
    }
    for (const { name, material, fine, matrices, builders: made } of moving) {
      const lods = made.map((b) => b.toMesh());
      triangles += (lods[0].idx.length / 3) * (matrices.length / 16);
      parts.push({ name, material, fine, mesh: lods[0], lods, matrices });
    }
    for (const entry of moving) entry.builders = null; // the page keeps the entries, to move them
    builders.clear();
    return { parts, triangles, routes, moving };
  }

  return { ctx, part, g, at, move, block, rail, ladder, stairs, tank, exchanger, standingExchanger, pumpSet, standingPump, valve, cabinets, person, lamp, instances, route, finish };
}

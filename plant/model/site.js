// The ground the plant stands on and everything out of doors: the cooling
// tower and its pumps, the river intake, the storage tanks, and the fence.

import { DEG, TAU, chain, translate, rotX, rotY, rotZ, scale, ALONG_X, capsule } from './kit.js';

export const S = {
  river: { z0: 78, z1: 172, y: -3.5 },
  pit: { x0: -76.9, x1: -23.7, z0: -27, z1: 27, ramp: 66, y: -14.1 }, // dug away to show the lowest floors of the auxiliary building
  tower: { x: -70, z: -172, base: 61.5, inlet: 10, throat: 37.5, throatY: 118, c: 92.9, top: 154, open: 40 * DEG, openTop: 46 },
  intake: { x0: 30, x1: 54, z0: 79, z1: 99, y: -11 },
  trench: [[40, 54, -98, -24.6], [16, 40, -98, -84]], y: -5.2,
  fence: { x0: -158, x1: 158, z0: -73, z1: 72 },
};
/** Radius of the cooling tower's shell at a height. */
export const towerRadius = (y) => S.tower.throat * Math.hypot(1, (y - S.tower.throatY) / S.tower.c);

export function buildSite(kit) {
  const { part, g, at, move, block, rail, tank, exchanger, pumpSet, valve, cabinets, person, instances, ladder, lamp, stairs } = kit;

  /** A flat surface with rectangular holes, each given as [x0, x1, z0, z1]. */
  function sheet(mat, x0, x1, z0, z1, y, holes) {
    const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h[0], h[1]])])].filter((v) => v >= x0 && v <= x1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i++) { // in strips along Z, so that few pieces are needed
      const mid = (xs[i] + xs[i + 1]) / 2, cuts = holes.filter((h) => h[0] < mid && h[1] > mid).sort((a, b) => a[2] - b[2]);
      let z = z0;
      for (const c of [...cuts, [0, 0, z1, z1]]) {
        const to = Math.min(z1, Math.max(z, c[2]));
        if (to > z) g(mat).flatQuad([xs[i], y, z], [xs[i], y, to], [xs[i + 1], y, to], [xs[i + 1], y, z], 0, [0, 1, 0]);
        z = Math.max(z, c[3]);
      }
    }
  }
  /** Sides and floor of a hole in the ground, cut through earth. */
  function dug(x0, x1, z0, z1, y, { top = 0, skip = '' } = {}) {
    const e = g('earth');
    e.flatQuad([x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], 1, [0, 1, 0]);
    if (!skip.includes('x')) e.flatQuad([x0, y, z0], [x0, top, z0], [x0, top, z1], [x0, y, z1], 1, [1, 0, 0]);
    if (!skip.includes('X')) e.flatQuad([x1, y, z0], [x1, y, z1], [x1, top, z1], [x1, top, z0], 1, [-1, 0, 0]);
    if (!skip.includes('z')) e.flatQuad([x0, y, z0], [x1, y, z0], [x1, top, z0], [x0, top, z0], 1, [0, 0, 1]);
    if (!skip.includes('Z')) e.flatQuad([x0, y, z1], [x0, top, z1], [x1, top, z1], [x1, y, z1], 1, [0, 0, -1]);
  }
  const holes = [
    [S.pit.x0, S.pit.x1, S.pit.z0, S.pit.ramp], [-134.7, -109.3, 13.5, 24.5], ...S.trench,
    [S.tower.x - 44, S.tower.x + 44, S.tower.z - 44, S.tower.z + 44],
  ];

  function ground() {
    part('none');
    const far = 430, { river: r, pit: p, intake: n } = S, y = -0.03;
    const notch = [n.x0 - 34, n.x1, n.z0, n.z1];
    sheet('ground', -far, far, -far, r.z0, y, holes);
    // Banks of the river, and the land beyond it.
    for (const [a, b] of [[-far, notch[0]], [notch[1], far]]) g('ground').flatQuad([a, y, r.z0], [a, r.y - 0.4, r.z0 + 7], [b, r.y - 0.4, r.z0 + 7], [b, y, r.z0], 0, [0, 1, 0.4]);
    g('ground').flatQuad([-far, r.y - 0.4, r.z1 - 7], [-far, y, r.z1], [far, y, r.z1], [far, r.y - 0.4, r.z1 - 7], 0, [0, 1, -0.4]);
    sheet('ground', -far, far, r.z1, far, y, []);
    part('river');
    sheet('river', -far, far, r.z0 + 6.2, r.z1 - 6.2, r.y, [notch]);
    // The dug-away places.
    part('none');
    dug(p.x0, p.x1, p.z0, p.z1, p.y, { skip: 'Z' });
    const e = g('earth');
    e.flatQuad([p.x0, p.y, p.z1], [p.x0, y, p.ramp], [p.x1, y, p.ramp], [p.x1, p.y, p.z1], 1, [0, 1, -0.3]);
    for (const [x, s] of [[p.x0, 1], [p.x1, -1]]) { const q = [[x, p.y, p.z1], [x, 0, p.ramp], [x, 0, p.z1]]; e.flatQuad(q[0], q[1], q[2], q[2], 1, [s, 0, 0]); }
    dug(-134.7, -109.3, 13.5, 24.5, -4.5);
    dug(...S.trench[0], S.y);
    dug(...S.trench[1], S.y, { skip: 'X' });
    // The river bed beside the intake, laid dry on the side that is cut open.
    e.flatQuad([notch[0], r.y, n.z0], [notch[0], r.y, n.z1], [n.x0 - 14, n.y, n.z1], [n.x0 - 14, n.y, n.z0], 1, [0.3, 1, 0]);
    e.flatQuad([n.x0 - 14, n.y, n.z0], [n.x0 - 14, n.y, n.z1], [n.x0, n.y, n.z1], [n.x0, n.y, n.z0], 1, [0, 1, 0]);
    e.flatQuad([n.x0 - 14, n.y, n.z1], [n.x0 - 14, r.y - 0.05, n.z1], [n.x1, r.y - 0.05, n.z1], [n.x1, n.y, n.z1], 1, [0, 0, -1]);
    e.flatQuad([notch[0], r.y - 0.05, n.z1], [n.x0 - 14, r.y - 0.05, n.z1], [n.x0 - 14, n.y, n.z1], [n.x0 - 14, n.y, n.z1], 1, [0, 0, -1]);
    e.flatQuad([notch[0], r.y, n.z0], [n.x0 - 14, n.y, n.z0], [n.x0 - 14, 0, n.z0], [notch[0], 0, n.z0], 1, [0, 0, 1]);
    e.flatQuad([n.x0 - 14, n.y, n.z0], [n.x1, n.y, n.z0], [n.x1, 0, n.z0], [n.x0 - 14, 0, n.z0], 1, [0, 0, 1]);

    // Roads: round the buildings, out through the gate, and down to the river.
    const road = (a, b, c, d) => g('road').flatQuad([a, 0, c], [a, 0, d], [b, 0, d], [b, 0, c], 0, [0, 1, 0]);
    road(-152, 152, 67.4, 71.6 - 1.2);
    road(-146, -140, -66, 67.4);
    road(150, 156, -66, 67.4);
    road(-152, 38, -73 + 5.4, -73 + 10);
    road(56, 156, -73 + 5.4, -73 + 10);
    road(-230, -146, 37, 43);
    road(-20, 34, 26, 31);
    road(30, 34, 31, 67.4);
    road(42, 48, 70.4, 78);
  }

  function tower() {
    const W = S.tower, place = translate(W.x, 0, W.z), a0 = W.open, a1 = TAU - W.open, step = 5 * DEG;
    const ring = (y0, y1, n, t0, t1) => {
      const out = [], inn = [];
      for (let i = 0; i <= n; i++) { const y = y0 + ((y1 - y0) * i) / n, t = t0 + ((t1 - t0) * i) / n; out.push([towerRadius(y), y]); inn.unshift([towerRadius(y) - t, y]); }
      return [...out, ...inn];
    };
    part('towerShell');
    const shell = instances('towerShell', 'shell', 1, (b) => {
      b.lathe(ring(W.inlet, W.openTop, 5, 1.1, 0.5), a0, a1, { cut0: true, cut1: true, step });
      b.lathe(ring(W.openTop, W.top, 12, 0.5, 0.35), 0, TAU, { step });
      b.annularSector(towerRadius(W.top) - 0.2, towerRadius(W.top) + 0.9, W.top - 1, W.top, 0, TAU, { step });
    });
    shell.set(0, place);
    at(place, () => {
      const r0 = W.base, r1 = towerRadius(W.inlet) - 0.6, n = 44;
      for (let i = 0; i < n; i++) { // legs in pairs, leaning together, with the air going in between them
        const a = ((i + 0.5) / n) * TAU, half = TAU / n / 2;
        if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < W.open - 0.02) continue;
        for (const s of [-1, 1]) g('concrete').cyl([r0 * Math.sin(a + s * half), 0, r0 * Math.cos(a + s * half)], [r1 * Math.sin(a), W.inlet + 0.2, r1 * Math.cos(a)], 0.42, { seg: 7 });
      }
      for (let i = 0; i < 4; i++) { const a = (i * 90 + 45) * DEG, r = towerRadius(W.top) + 0.4; g('lampRed').box(r * Math.sin(a), W.top + 0.5, r * Math.cos(a), 0.7, 1, 0.7); }

      part('towerFill');
      g('fill').annularSector(4, 55, 11, 13.2, a0, a1, { cut0: true, cut1: true, step }); // packing that spreads the water into films
      g('panel').annularSector(4, 53.6, 17.2, 17.6, a0, a1, { cut0: true, cut1: true, step }); // drift eliminators
      g('concrete').annularSector(2.6, 4, 0, 18.4, 0, TAU, { step: 15 * DEG }); // the riser that feeds the pipes over the fill
      for (let i = 0; i < 34; i++) {
        const a = a0 + ((i + 0.5) / 34) * (a1 - a0);
        g('coolPipe').cyl([3.6 * Math.sin(a), 15.2, 3.6 * Math.cos(a)], [53 * Math.sin(a), 15.2, 53 * Math.cos(a)], 0.36, { seg: 6, r1: 0.18 });
      }
      for (const r of [14, 26, 38, 50]) for (let i = 0; i < r * 0.55; i++) {
        const a = a0 + ((i + 0.5) / (r * 0.55)) * (a1 - a0);
        g('concrete').cyl([r * Math.sin(a), 0, r * Math.cos(a)], [r * Math.sin(a), 11, r * Math.cos(a)], 0.24, { seg: 5 });
      }
      part('towerBasin');
      g('concrete').annularSector(0, 63.6, -2.4, -1.9, 0, TAU, { step });
      g('concrete').annularSector(62.6, 63.6, -1.9, 0.7, 0, TAU, { step });
      g('water').annularSector(4, 62.6, -0.3, -0.2, 0, TAU, { step });
    });
    part('towerBasin'); // the channel to the pumps
    at(chain(translate(-22, 0, -119), rotY(52 * DEG)), () => {
      for (const s of [-1, 1]) block('concrete', -14, 26, -0.9, 0.7, s * 4 - 0.35, s * 4 + 0.35);
      block('water', -14, 26, -0.32, -0.22, -3.7, 3.7);
    });
  }

  function pumphouse() {
    part('circPump');
    move(4, 0, -91, () => {
      block('concrete', -10, 11, -0.6, 1.2, -7, 7);
      for (let i = 0; i < 4; i++) move(-6.6 + i * 4.8, 1.2, 0, () => {
        g('concrete').cyl([0, 0, 0], [0, 0.3, 0], 1.9, { seg: 20 });
        g('casing').lathe([[0, 0.3], [1.5, 0.3], [1.5, 0.9], [1.1, 1.5], [1.1, 2.6], [1.35, 2.7], [1.35, 3], [0, 3]], 0, TAU, { step: 15 * DEG });
        g('machineBlue').cyl([0, 3, 0], [0, 6, 0], 1.2, { seg: 22 });
        for (let k = 0; k < 16; k++) g('dark', 0.6).box(1.22 * Math.sin(k * 0.393), 4.5, 1.22 * Math.cos(k * 0.393), 0.06, 2.5, 0.06);
        g('dark').cyl([0, 6, 0], [0, 6.7, 0], 0.9, { seg: 18 });
        g('coolPipe').tube([[0, 1.9, 1.2], [0, 1.9, 4.6], [0, -2.6, 4.6]], 0.82, { seg: 14, bend: 1.2 });
      });
      for (const x of [-9.4, 10.4]) for (const z of [-3.4, 3.4]) g('struct').box(x, 6.2, z, 0.35, 10, 0.35); // travelling gantry
      for (const z of [-3.4, 3.4]) g('crane').box(0.5, 11.3, z, 20.6, 0.7, 0.4);
      g('crane').box(3, 11.9, 0, 2.6, 0.6, 7.6);
      g('dark').cyl([3, 7.6, 0], [3, 11.6, 0], 0.05, { seg: 5 });
      rail([[-9.8, 6.8], [10.8, 6.8]], 1.2);
    });
    person(12, 1.2, -86.6, 30);
    part('circPipe'); // cooled water on its way to the condenser, and warm water on its way back
    g('coolPipe').tube([[-2.6, -2.7, -87.6], [43.6, -2.7, -87.6], [43.6, -2.7, -20], [90, -2.7, -20]], 1.75, { seg: 18, bend: 3.4 });
    g('coolPipe').tube([[90, -2.7, -14], [50, -2.7, -14], [50, -2.7, -94.6], [14, -2.7, -94.6], [-8, -2.7, -101], [-40, -2.7, -136], [-67, -2.7, -168]], 1.75, { seg: 18, bend: 3.4 });
    for (const [a, b] of [[-30, 43.6], [-46, 50], [-62, 43.6], [-76, 50]]) g('concrete').box(b, -4.9, a, 4.4, 0.7, 1.2);
  }

  function intake() {
    const { x0, x1, z0, z1, y } = S.intake;
    part('intake');
    block('concrete', x0, x1, y - 0.8, y, z0, z1, 'x');
    block('concrete', x0, x1, y, 1.4, z0, z0 + 1, 'x');
    for (const x of [x0 + 7.6, x0 + 15.2, x1 - 0.8]) block('concrete', x, x + 0.8, y, 1.4, z0 + 1, z1);
    block('concrete', x0, x1, 0.8, 1.6, z0, 87.4, 'x');
    block('concrete', x0, x1, 0.8, 1.6, 90, 91.2, 'x');
    block('concrete', x0, x1, 0.8, 1.6, 94.2, z1, 'x');
    block('concrete', x0, x1, -2.6, 0.8, 90.2, 91, 'x'); // a wall that keeps floating things out
    // The pump room, with its near wall and part of the roof taken away.
    block('siding', x1 - 0.4, x1, 1.6, 9, z0, 89);
    block('siding', x0, x1, 1.6, 9, z0, z0 + 0.4, 'x');
    block('roofing', x0 + 3, x1 + 0.3, 9, 9.5, z0 - 0.4, 89.4, 'x');
    for (const x of [x0 + 7.8, x0 + 15.4]) for (const z of [z0 + 0.8, 88.8]) g('struct').box(x, 5.2, z, 0.35, 7.4, 0.35);
    part('river');
    block('poolWater', x0 + 0.02, x1 - 0.8, y, S.river.y - 0.02, z0 + 1.02, z1 - 0.02);
    part('servicePump');
    for (let i = 0; i < 4; i++) move(x0 + 3 + i * 5.4, 0, 84.4, () => {
      g('stainless').cyl([0, -9.6, 0], [0, 1.4, 0], 0.42, { seg: 14 });
      g('casing').lathe([[0, -10.4], [0.8, -10.4], [0.72, -9.9], [0.6, -9.4], [0.6, -8.4], [0.42, -8], [0, -8]], 0, TAU, { step: 18 * DEG });
      for (const h of [-6.6, -3.6, -0.6]) g('frame', 0.4).cyl([0, h, 0], [0, h + 0.14, 0], 0.55, { seg: 14 });
      g('casing').cyl([0, 1.6, 0], [0, 2.6, 0], 0.62, { seg: 16 });
      g('machineBlue').cyl([0, 2.6, 0], [0, 5, 0], 0.72, { seg: 18 });
      g('dark').cyl([0, 5, 0], [0, 5.4, 0], 0.5, { seg: 14 });
      g('feedPipe').tube([[0, 2.1, -0.5], [0, 2.1, -2.6], [0, 2.9, -2.6]], 0.3, { seg: 10, bend: 0.4 });
      move(0, 2.1, -1.5, () => valve(0.3, { mat: 'machine' }), 90);
    });
    g('feedPipe').cyl([x0 + 3, 2.9, 81.8], [x1 - 1, 2.9, 81.8], 0.42, { seg: 12 });
    g('feedPipe').tube([[x0 + 3, 2.9, 81.8], [x0 + 3, 0.4, 81.8], [x0 + 3, 0.4, 72.5], [x0 + 3, -0.5, 71]], 0.42, { seg: 12, bend: 0.8 });
    part('screens');
    for (let i = 0; i < 3; i++) move(x0 + 3.8 + i * 7.6, 0, 92.7, () => { // an endless belt of mesh panels, washed at the top
      for (const s of [-1, 1]) { g('steel').box(s * 3.1, -2.8, 0, 0.24, 16, 1.7); }
      for (let k = 0; k < 14; k++) for (const s of [-1, 1]) {
        const h = -10.2 + k * 1.05;
        g('steel').box(0, h, s * 0.62, 5.9, 0.12, 0.16);
        g('screenMesh').box(0, h + 0.52, s * 0.62, 5.9, 0.92, 0.03);
      }
      g('machineBlue').at(chain(translate(0, 4.7, 0), ALONG_X), (b) => b.lathe([[0, -3.2], [0.95, -3.2], [0.95, 3.2], [0, 3.2]], 0, TAU, { step: 20 * DEG }));
      g('machine').box(-3.7, 4.7, 0, 0.9, 0.9, 1.1);
      g('feedPipe').cyl([-3, 3.4, -1.1], [3, 3.4, -1.1], 0.12, { seg: 8 }); // spray header
    });
    part('intake');
    for (let i = 0; i < 3; i++) for (let k = 0; k < 15; k++) g('steel').cyl([x0 + 0.7 + i * 7.6 + k * 0.45, -11, 98.2], [x0 + 0.7 + i * 7.6 + k * 0.45, 1.2, 96.6], 0.06, { seg: 4 }); // trash racks
    for (let i = 0; i < 3; i++) for (const h of [-9, -5, -1]) g('steel').box(x0 + 3.8 + i * 7.6, h, 97.5 + (-h - 5) * 0.131, 6.8, 0.14, 0.14);
    move(x0 + 11, 1.6, 97.4, () => { g('crane').box(0, 0.4, 0, 3, 0.5, 2.6); g('crane').box(-1.1, 2, 0, 0.3, 3, 0.3); g('crane').box(1.1, 2, 0, 0.3, 3, 0.3); g('crane').box(0, 3.5, 0.6, 2.8, 0.5, 2.4); }); // rake that clears them
    rail([[x0 + 0.2, 87.2], [x1 - 0.4, 87.2]], 1.6);
    rail([[x0 + 0.2, z1 - 0.2], [x1 - 0.4, z1 - 0.2]], 1.6);
    person(x0 + 12.4, 1.6, 95.2, 210);
    person(x0 + 6, 1.6, 86.4, 170);

    part('discharge'); // a pipe on the river bed, with rows of holes that mix its water into the river
    g('concrete').tube([[86, -0.9, 72], [86, -0.9, 78], [86, -6.6, 92], [86, -6.6, 142]], 1.3, { seg: 16, bend: 3 });
    for (let z = 98; z < 141; z += 2.1) for (const s of [-1, 1]) g('dark').cyl([86 + s * 0.75, -5.6, z], [86 + s * 0.95, -5.3, z], 0.22, { seg: 8 });
    for (let z = 100; z < 141; z += 10) g('concrete').box(86, -7.9, z, 3.6, 0.8, 1.4);
    block('concrete', 83, 89, -0.6, 1, 70.6, 77.6);
    g('door').box(86, 1.05, 74, 2, 0.12, 2);
  }

  function tanks() {
    const big = (key, x, z, r, h, mat) => {
      part(key);
      move(x, 0, z, () => {
        g('concrete').cyl([0, -0.4, 0], [0, 0.4, 0], r + 0.8, { seg: 40 });
        g(mat).lathe([[0, 0.4], [r, 0.4], [r, h], [r * 0.7, h + r * 0.14], [0, h + r * 0.22]], 0, TAU, { step: 6 * DEG });
        for (let y = 2.6; y < h; y += 2.4) g('frame', 0.3).annularSector(r, r + 0.05, y, y + 0.08, 0, TAU, { step: 8 * DEG });
        move(0, 0, r + 0.25, () => ladder(0, 0, 0.4, h + 0.8));
        rail(Array.from({ length: 13 }, (_, i) => [(r - 0.3) * Math.sin(i * 30 * DEG), (r - 0.3) * Math.cos(i * 30 * DEG)]), h);
        g('pipe').tube([[-r * 0.4, 1, r * 0.8], [-r * 0.4, 1, r + 1.6], [-r * 0.4, -0.4, r + 1.6]], 0.3, { seg: 10, bend: 0.4 });
      });
    };
    big('rwst', -37, -43, 6.2, 12.4, 'casing');
    big('cst', 24, -39, 6, 12, 'stainless');
    big('firePump', 12, -61, 4.6, 8.6, 'tank');
    big('firePump', 24.5, -61, 4.6, 8.6, 'tank');
    part('firePump');
    move(18, 0, -50.5, () => { // a pump house open at the front, with an electric and an engine-driven pump
      block('siding', -6, 6, 0, 4, -3.2, -3, ''); block('siding', -6, -5.8, 0, 4, -3, 3, 'Z'); block('siding', 5.8, 6, 0, 4, -3, 3, 'Z');
      block('roofing', -6.3, 6.3, 4, 4.3, -3.4, 1.4, 'Z'); block('concrete', -6, 6, -0.2, 0.05, -3, 3, 'Z');
      for (const x of [-2.9, 2.9]) move(x, 0.05, -0.2, () => { const p = pumpSet('fire', 0.85); g('fire').tube([p.discharge, [p.discharge[0], 2.6, 0], [p.discharge[0], 2.6, -2.2]], 0.16, { seg: 8, bend: 0.3 }); });
    });
    for (const [x, z] of [[-8, 29], [-90, 22], [-106, 28], [58, 33], [100, 33], [30, 40]]) move(x, 0, z, () => { // hydrants
      g('fire', 0.8).cyl([0, 0, 0], [0, 0.8, 0], 0.16, { seg: 10 }).cyl([-0.32, 0.55, 0], [0.32, 0.55, 0], 0.1, { seg: 8 }).cyl([0, 0.8, 0], [0, 0.95, 0], 0.2, { seg: 10 });
    });
  }

  function buildings() {
    part('serviceBuilding');
    block('siding', 62, 112, 0, 13.5, -64, -46);
    block('roofing', 61.6, 112.4, 13.5, 14.2, -64.4, -45.6);
    for (const y of [2.2, 6.4, 10.6]) for (let x = 64.4; x < 111; x += 3) { g('screen', 1.4).box(x, y, -45.98, 2, 1.5, 0.06); g('frame', 0.6).box(x, y - 0.8, -45.95, 2.2, 0.12, 0.12); }
    g('casing').box(87, 2.6, -44.6, 7, 0.3, 3); for (const x of [84, 90]) g('struct').box(x, 1.3, -43.4, 0.25, 2.6, 0.25);
    g('glass').box(87, 1.25, -45.9, 5, 2.5, 0.12);
    for (const x of [70, 82, 98]) g('duct').box(x, 15.1, -56, 4.6, 1.8, 3.4);
    part('auxBoiler');
    move(124, 0, -39, () => {
      block('siding', -7, 7, 0, 7, -6, -5.8); block('siding', -7, -6.8, 0, 7, -5.8, 4, 'Z'); block('siding', 6.8, 7, 0, 7, -5.8, 4, 'Z');
      block('roofing', -7.3, 7.3, 7, 7.4, -6.3, -0.6, 'Z'); block('concrete', -7, 7, -0.3, 0.05, -6, 4, 'Z');
      move(0, 2.2, -0.6, () => exchanger('casing', 1.6, 8.6, { saddles: 0.8, nozzle: 'steamPipe' }));
      g('machine').cyl([-5.4, 2, -0.6], [-4.4, 2, -0.6], 0.7, { seg: 16 });
      g('casing').cyl([3.4, 3.6, -3.4], [3.4, 17, -3.4], 0.6, { seg: 16 });
      g('casing').cyl([3.4, 3, -0.8], [3.4, 4.6, -3.4], 0.45, { seg: 12 });
    });
    part('flexBuilding');
    move(-100, 0, -50, () => { // a strong store, away from the main buildings
      block('concrete', -13, 13, -0.6, 0.05, -8, 8, 'Z');
      block('concrete', -13, -12.2, 0, 7.6, -8, 8, 'Z'); block('concrete', 12.2, 13, 0, 7.6, -8, 8, 'Z'); block('concrete', -13, 13, 0, 7.6, -8.8, -8);
      block('concrete', -13, 13, 7.6, 8.4, -8.8, 1.5, 'Z');
      const trailer = (x, z, fn) => move(x, 0.05, z, () => { g('frame').box(0, 0.75, 0, 4.4, 0.2, 1.9); for (const a of [-0.5, 0.7]) for (const s of [-0.95, 0.95]) g('dark').cyl([a, 0.42, s - 0.12], [a, 0.42, s + 0.12], 0.42, { seg: 14 }); g('frame').cyl([-2.2, 0.75, 0], [-3.3, 0.6, 0], 0.07, { seg: 6 }); fn(); });
      for (const x of [-8.6, -2.4]) trailer(x, 2.4, () => { g('fire').box(0.3, 1.6, 0, 2.6, 1.5, 1.5); g('stainless').cyl([-1.5, 1.4, -0.5], [-1.5, 1.4, 0.5], 0.45, { seg: 14 }); g('pipe').cyl([-1.5, 1.4, 0.4], [-1.5, 1.4, 1.1], 0.18, { seg: 10 }); }); // portable pumps
      for (const x of [4, 10]) trailer(x - 0.6, 2.4, () => { g('crane').box(0, 1.85, 0, 4, 2, 1.7); for (let i = 0; i < 6; i++) g('dark', 0.5).box(-1.5 + i * 0.3, 1.9, 0.87, 0.16, 1.2, 0.04); g('casing').cyl([1.3, 2.8, 0], [1.3, 3.4, 0], 0.13, { seg: 8 }); }); // portable generators
      for (let i = 0; i < 7; i++) g(i % 2 ? 'oilPipe' : 'fire').at(chain(translate(-10.6 + i * 3.5, 0.95, -5.4), rotX(90 * DEG)), (b) => b.annularSector(0.35, 0.85, -0.4, 0.4, 0, TAU, { step: 18 * DEG })); // hoses and cables on reels
      person(0.6, 0.05, 5.6, 20);
    });
    part('gatehouse');
    move(-158, 0, 52, () => {
      block('siding', -5, 7, 0, 4.4, -5.5, 5.5); block('roofing', -5.6, 7.6, 4.4, 4.8, -6.1, 6.1);
      for (let i = 0; i < 3; i++) g('screen').box(-5.03, 2.2, -3.4 + i * 3.4, 0.06, 1.6, 2.2);
      g('screen').box(0, 2.2, -5.53, 4, 1.6, 0.06);
    });
    for (const x of [-161, -155]) { g('crane').box(x, 0.6, 35.6, 0.5, 1.2, 0.5); g('fire').box(x, 1.1, 40, 0.14, 0.16, 8.4); }
    person(-163.4, 0, 45.6, 260);
    // Cars outside the gate.
    part('none');
    g('road').flatQuad([-214, 0.01, 46], [-214, 0.01, 72], [-172, 0.01, 72], [-172, 0.01, 46], 0, [0, 1, 0]);
    const spots = [];
    for (let i = 0; i < 14; i++) for (const z of [51, 58, 67]) if ((i * 3 + z) % 5) spots.push([-212 + i * 2.9 + 1, z]);
    const cars = instances('cars', 'transformer', spots.length, (b) => { b.box(0, 0.62, 0, 1.75, 0.62, 4.3).box(0, 1.15, -0.2, 1.5, 0.5, 2.2); for (const s of [-0.8, 0.8]) for (const z of [-1.35, 1.35]) b.box(s, 0.32, z, 0.2, 0.62, 0.62); }, { fine: 1.6 });
    spots.forEach(([x, z], i) => cars.set(i, translate(x, 0, z)));

    part('metTower');
    move(-196, 0, 0, () => {
      const H = 91, r = 0.7;
      for (let i = 0; i < 3; i++) {
        const a = i * 120 * DEG, b = (i + 1) * 120 * DEG, A = [r * Math.sin(a), r * Math.cos(a)], B = [r * Math.sin(b), r * Math.cos(b)];
        g('crane').cyl([A[0], 0, A[1]], [A[0], H, A[1]], 0.09, { seg: 5 });
        for (let y = 0; y < H; y += 2.6) g('steel', 0.6).cyl([A[0], y, A[1]], [B[0], y + 2.6, B[1]], 0.04, { seg: 4, caps: false });
        for (const y of [34, 62, 89]) g('steel').cyl([A[0], y, A[1]], [40 * Math.sin(a), 0, 40 * Math.cos(a)], 0.035, { seg: 4, caps: false }); // guy wires
      }
      for (const y of [10, 46, 91]) { g('steel').box(1.8, y, 0, 3.2, 0.1, 0.1); g('casing').cyl([3.2, y, 0], [3.2, y + 0.7, 0], 0.08, { seg: 6 }); g('casing').box(3.2, y + 0.75, 0, 0.9, 0.08, 0.2); g('casing').cyl([2.2, y - 0.5, 0], [2.2, y, 0], 0.16, { seg: 8 }); }
      g('lampRed').box(0, H + 0.3, 0, 0.5, 0.6, 0.5);
      block('siding', 4, 7.6, 0, 2.8, -1.6, 1.6);
    });

    part('dryCasks');
    move(-141, 0, -57, () => {
      block('concrete', -11, 11, -0.5, 0.5, -8, 8);
      const cask = instances('dryCask', 'cask', 12, (b) => {
        b.lathe([[0, 0], [1.7, 0], [1.7, 5.7], [1.5, 6.1], [0, 6.1]], 0, TAU, { step: 9 * DEG });
      });
      const vents = instances('caskVents', 'dark', 12, (b) => { for (let i = 0; i < 4; i++) for (const y of [0.32, 5.25]) b.at(rotY((i * 90 + 45) * DEG), (v) => v.box(0, y, 1.67, 0.7, 0.36, 0.12)); });
      for (let i = 0; i < 12; i++) { const m = chain(translate(-141 - 8.4 + (i % 4) * 5.6, 0.5, -57 - 5 + Math.floor(i / 4) * 5), rotY(0)); cask.set(i, m); vents.set(i, m); }
    });
    for (const z of [-68.4, -45.6]) fenceRun([-153.6, z], [-128.4, z]);
    for (const x of [-153.6, -128.4]) fenceRun([x, -68.4], [x, -45.6]);
    person(-131, 0, -46.8 + 3, 200);
  }

  const panels = [];
  function fenceRun(a, b) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 4), turn = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
      if ([...S.trench].some((t) => x > t[0] && x < t[1] && z > t[2] && z < t[3])) continue;
      panels.push([x, z, turn, L / n / 4]);
    }
  }
  function fence() {
    part('fence');
    const { x0, x1, z0, z1 } = S.fence, poles = [];
    for (const d of [0, 6]) { // two fences with a clear strip between them; the gap is the gate
      fenceRun([x0 - d, z0 - d], [x1 + d, z0 - d]);
      fenceRun([x1 + d, z0 - d], [x1 + d, z1 + d * 0.5]);
      fenceRun([x1 + d, z1 + d * 0.5], [x0 - d, z1 + d * 0.5]);
      fenceRun([x0 - d, z1 + d * 0.5], [x0 - d, 58]);
      fenceRun([x0 - d, 35], [x0 - d, z0 - d]);
    }
    const posts = instances('fencePosts', 'fence', panels.length, (b) => { b.box(-2, 1.4, 0, 0.09, 2.8, 0.09); for (const y of [0.1, 1.4, 2.7]) b.box(0, y, 0, 4, 0.05, 0.05); }, { fine: 0.5 });
    const mesh = instances('fenceMesh', 'mesh', panels.length, (b) => b.box(0, 1.4, 0, 4, 2.6, 0.02), { fine: 2 });
    panels.forEach(([x, z, turn, s], i) => { const m = chain(translate(x, 0, z), rotY(turn), scale(s, 1, 1)); posts.set(i, m); mesh.set(i, m); });
    for (let x = x0 + 20; x < x1; x += 46) for (const z of [z0 + 3, z1 - 0.6]) poles.push([x, z]);
    for (let z = z0 + 24; z < z1; z += 40) for (const x of [x0 + 3, x1 - 3]) poles.push([x, z]);
    const light = instances('lightPoles', 'steel', poles.length, (b) => { b.cyl([0, 0, 0], [0, 11, 0], 0.11, { seg: 6 }).box(0, 11, 0, 1.6, 0.12, 0.3); });
    const glow = instances('poleLamps', 'lampWarm', poles.length, (b) => { for (const s of [-0.6, 0.6]) b.box(s, 10.9, 0, 0.44, 0.08, 0.34); });
    poles.forEach(([x, z], i) => { light.set(i, translate(x, 0, z)); glow.set(i, translate(x, 0, z)); });
    person(-9, 0, 27.6, -40);
    person(-4.6, 0, 28.4, 60);
    person(118, 0, 29, 10);
    person(33, 0, 52, 0);
  }

  return {
    moves: {},
    steps: [
      ['Ground, river and cooling tower', () => { ground(); tower(); pumphouse(); }],
      ['Intake, tanks and site buildings', () => { intake(); tanks(); buildings(); fence(); }],
    ],
  };
}

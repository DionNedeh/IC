// Coloured particles that show which way things flow. Each stream follows an
// authored line through the model, most of them the lines of its own pipes. They
// are schematic: order and direction are right, speeds and amounts are not.

import { TAU, DEG, clamp, lerp, smoothstep, polar } from '../src/math.js';
import { loopAngles } from './model/reactor.js';
import { T } from './model/turbine.js';
import { S, towerRadius } from './model/site.js';

export const COLOURS = {
  primary: [1.0, 0.42, 0.10], steam: [0.92, 0.95, 1.0], water: [0.20, 0.62, 1.0], cooling: [0.10, 0.85, 0.68],
  power: [1.0, 0.84, 0.16], borated: [0.72, 0.56, 1.0], air: [0.62, 0.82, 0.95], exhaust: [0.62, 0.62, 0.64],
};

// Deterministic pseudo-random numbers, so that every visit looks the same.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The lines of every stream, as [x, y, z, r]: particles ride on a circle of
 * radius r about the line, or spread through it where `fill` is set.
 * `routes` holds the lines of the pipes as the model built them.
 */
export function streamLines(routes) {
  const lines = [];
  const add = (group, colour, points, { gap = 1.6, speed = 14, size = 0.62, fill = false, to = null, late = 0 } = {}) => lines.push({ group, colour, points, gap, speed, size, fill, to, late });
  const p4 = (p, r) => [...p, r];

  // Round the four reactor coolant loops.
  for (const L of loopAngles) {
    const d = Math.sign(L.rcp - L.sg), sg = polar(7.5, L.sg * DEG, 0), side = polar(0.75, (L.sg - d * 90) * DEG, 0);
    const hot = [sg[0] + side[0], 0, sg[2] + side[2]], cold = [sg[0] - side[0], 0, sg[2] - side[2]];
    add('loops', 'primary', [
      [0, 3.4, 0, 1.5], [0, 7.6, 0, 1.4], p4(polar(1.6, L.hot * DEG, 6.4), 0.4), p4(polar(3.2, L.hot * DEG, 6.4), 0.52), p4(polar(6.4, (L.sg + (L.hot - L.sg) * 0.12) * DEG, 6.4), 0.52),
      [hot[0], 7, hot[2], 0.5], [hot[0], 14.4, hot[2], 0.6], [sg[0], 15.4, sg[2], 0.6], [cold[0], 14.4, cold[2], 0.6], [cold[0], 7, cold[2], 0.5],
      p4(polar(7.6, (L.sg + d * 8) * DEG, 3), 0.55), p4(polar(8.6, L.rcp * DEG, 3), 0.55), p4(polar(8.6, L.rcp * DEG, 5.7), 1.25), p4(polar(5.6, (L.rcp + (L.cold - L.rcp) * 0.6) * DEG, 6.4), 0.5), p4(polar(2.4, L.cold * DEG, 6.4), 0.5),
      p4(polar(2.05, L.cold * DEG, 5.6), 0.12), p4(polar(2.05, L.cold * DEG, 2.2), 0.12), [0, 1.7, 0, 0.8],
    ], { gap: 0.55, speed: 5.5, size: 0.34 });
  }

  // Steam to the turbine, through the reheaters, and down into the condenser.
  const lift = (p) => p.map(([x, y, z, r]) => [x, y, z, r * 1.08]);
  const ends = { 1.5: [43.6, 1], 5.1: [40.9, 1], '-2.1': [43.6, -1], '-5.7': [40.9, -1] };
  routes.steam.forEach((line, i) => {
    const z = line.at(-1)[2], [x, s] = ends[Math.round(z * 10) / 10], up = Math.abs(z) > 3 ? 0 : 1.2, y = T.steamY + 2 + up, to = x > 42 ? 46.1 : 44.9;
    add('steam', 'steam', [
      ...lift(line), [37.4, T.steamY, z, 0.44], [38, T.steamY, z, 0.44], [38, y, z, 0.44], [38 + up * 0.4, y, s * 7, 0.44], [x, y, s * 7, 0.44], [x, 17, s * 7, 0.8],
      [x, 17.1, s * 5.4, 0.34], [to, 17.1, s * 4.2, 0.34], [to, 18.4, s * 1.4, 0.4], [T.hp, T.shaft, 0, 1.2], [T.hp + (i % 2 ? 3.6 : -3.6), T.shaft, 0, 1.5],
    ], { gap: 0.62, speed: 17, size: 0.5 });
  });
  const over = [[55, 61], [66, 75], [89, 89]];
  over.forEach(([from, x], n) => {
    const start = n < 2 ? [48, -9.5, 52.1] : [43, -11, 77.1];
    add('steam', 'steam', [
      [start[0], 18.2, -0.4, 0.46], [start[0], 14.6, -0.4, 0.46], [start[0], 14.6, start[1], 0.46], [start[2], 14.6, start[1], 0.46], [start[2], 16.8, -11.8, 0.46],
      [start[2], 18.7, -13, 2.05], [from, 18.7, -13, 2.05], [from, 21, -13, 0.74], [from, 26.6, -13, 0.74], [x, 26.6, from === x ? -6 : -8, 0.74], [x, 26.6, 0, 0.74], [x, 22.6, 0, 0.74], [x, 20.4, 0, 0.5],
    ], { gap: 0.62, speed: 17, size: 0.6 });
    for (const s of [-1, 1]) add('exhaust', 'steam', [[x, 20.2, 0, 0.7], [x + s * 1.4, 19.5, 0, 1.0], [x + s * 4.6, 19.5, 0.2, 1.8], [x + s * 4.4, 14, 0.4, 1.4], [x + s * 3, 9.4, 0.4, 2.2], [x + s * 2.85, 4.4, 0.6, 2.2], [x + s * 2.6, 1.6, 0.8, 1.8]], { gap: 0.2, speed: 8, size: 0.42, fill: true, to: 'water' });
  });

  // Water from the hotwell back to the steam generators, by way of the pumps and heaters.
  const feedStart = [
    [61, 1.6, 1.6, 0.6], [75, 0.8, 8.6, 0.3], [94.8, 0.8, 9.6, 0.28], [101.4, 0.8, 9.6, 0.28], [101.4, 0.8, 18.6, 0.28], [101.4, 1.6, 19.6, 0.9], [101.4, 0.8, 21.4, 0.28], [122, 0.6, 21.2, 0.28], [122, 0.6, 17.6, 0.2],
    [122, 3.4, 17.6, 1.6], [122, 5.8, 17.6, 0.2], [122, 5.8, 20.6, 0.28], [130.4, 5.8, 20.6, 0.28], [130.4, 9.7, 20.6, 0.24], [128.6, 9.7, 18.2, 0.24], [125, 9.7, 18.2, 1.02], [112, 9.7, 18.2, 1.02], [111, 11.4, 18.2, 0.24], [111, 11.4, 14.6, 0.24],
    [112, 9.7, 14.6, 1.02], [125, 9.7, 14.6, 1.02], [126.2, 11.4, 14.6, 0.24], [126.2, 11.4, 11, 0.24], [125, 9.7, 11, 1.02], [112, 9.7, 11, 1.02], [105, 9.7, 11, 0.3], [105, 6.6, 9.4, 0.3], [55, 6.6, 9.4, 0.3], [50.4, 6.6, 11, 0.3],
    [50.4, 1.6, 13.4, 0.3], [47.4, 1.6, 11.6, 0.75], [46.4, 3, 11.6, 0.28], [46.4, 5.4, 11.6, 0.28], [49.8, 5.4, 11.6, 0.28], [49.8, 9.6, 11.6, 0.28], [49, 9.65, 11.6, 1.05], [40, 9.65, 11.6, 1.05], [38.2, 9.65, 11.6, 0.38], [38.2, 9.65, 9, 0.38], [38.2, T.feedY, 9, 0.38],
  ];
  add('feed', 'water', feedStart, { gap: 0.6, speed: 15, size: 0.52 });
  for (const line of routes.feed) {
    const back = lift(line).reverse(), z = back[0][2];
    add('feed', 'water', [[38.2, T.feedY, 9, 0.38], [38.2, T.feedY, z, 0.38], [36.4, T.feedY, z, 0.3], ...back], { gap: 0.75, speed: 15, size: 0.46 });
  }

  // River water, round through the condenser and the tower.
  add('cooling', 'cooling', [[-44, -0.2, -136, 3], [-30, 0, -125, 3.4], [-6, 0, -101, 3.4], [4, 1, -93, 1.6], [4, 3, -90, 1.3], [4, -2.7, -87.6, 1.6], [43.6, -2.7, -87.6, 1.85], [43.6, -2.7, -21, 1.85], [58, -2.7, -20, 1.85], [90, -2.7, -20, 1.85]], { gap: 0.7, speed: 22, size: 1.25 });
  for (const x of T.lp) for (const s of [-1, 1]) add('cooling', 'cooling', [[x + s * 2.85, -1, -9, 0.9], [x + s * 2.85, 3.6, -9, 0.9], [x + s * 2.85, 3.8, -6.6, 0.9], [x + s * 2.85, 6, -5.6, 2.1], [x + s * 2.85, 6, x === T.lp[0] ? 2.5 : 5.6, 2.1], ...(x === T.lp[0] ? [] : [[x + s * 2.85, 3.6, 7, 0.9], [x + s * 2.85, 3.2, 8.5, 0.9], [x + s * 2.85, -0.3, 8.5, 0.9]])], { gap: 0.42, speed: 10, size: 0.5, fill: true });
  add('cooling', 'cooling', [[90, -2.7, -14, 1.85], [50, -2.7, -14, 1.85], [50, -2.7, -94.6, 1.85], [14, -2.7, -94.6, 1.85], [-8, -2.7, -101, 1.85], [-40, -2.7, -136, 1.85], [-67, -2.7, -168, 1.85], [-70, 0, -172, 4.1], [-70, 15, -172, 4.1]], { gap: 0.7, speed: 22, size: 1.25 });
  for (let i = 0; i < 14; i++) { // out along the pipes over the fill, near its cut faces
    const a = (S.tower.open + (0.03 + (i % 7) * 0.09)) * (i < 7 ? 1 : -1), P = (r) => [S.tower.x + r * Math.sin(a), 15.3, S.tower.z + r * Math.cos(a), 0.4];
    add('cooling', 'cooling', [P(4), P(53)], { gap: 1.7, speed: 13, size: 0.85 });
  }

  // Electricity: out through the transformers to the switchyard and away.
  [[-1, -1.5], [0, 0], [1, 1.5]].forEach(([i, z]) => {
    const far = i * 13, y = 13, k = i * 5;
    add('power', 'power', [
      [104 + i, T.shaft, 0, 1.4], [106 + i * 1.5, 16, -2.6, 0.5], [106 + i * 1.5, y, -2.6, 0.5], [122 + i * 1.6, y, -2.6, 0.5], [122 + i * 1.6, y, z * 1.1 - 7, 0.5], [136.5 - i * 1.6, y, z * 1.1 - 7, 0.5], [136.5 - i * 1.6, y, far, 0.5], [142.2, y, far, 0.5], [142.2, 7.5, far, 0.5],
      [144.8, 7, far, 1.2], [145.5, 10.9, far, 0.26], [158, 16.2, far, 0.2], [169.5, 13.2, far + (-60 + k - far) * 0.5, 0.2], [181, 14.6, -60 + k, 0.2],
    ], { gap: 0.8, speed: 26, size: 0.62 });
    add('grid', 'power', [[181, 14.6, -60 + k, 0.2], [174 + k * 0.72, 8.5, -60 + k, 0.2], [184, 8.4, -60 + k, 0.2], [206, 8.4, -60 + k, 0.2], [228, 8.4, -60 + k, 0.2], [238 + k * 0.72, 8.4, -60 + k, 0.2], [238 + k * 0.72, 8.4, -78 + k, 0.2], [240, 14.6, -78 + k, 0.2]], { gap: 1.1, speed: 26, size: 0.62 });
    add('grid', 'power', routes.line[i + 1], { gap: 2, speed: 40, size: 1.1 });
  });

  // Emergency cooling: from the outdoor tank, through the pumps at the bottom, into the containment.
  const suction = (x, z = 0.8) => [[-37, 1.2, -36, 0.8], [-37, -11, -30, 0.5], [-37, -11.4, -3.6, 0.4], [x, -11.4, -3.6, 0.4], [x, -11.2, z, 0.36]];
  add('emergency', 'borated', [...suction(-72.4 - 2.4, 6), [-72.4, -11, 6, 1.2], [-69.7, -11, 6, 0.3], [-69.7, -5.8, 1, 0.3], ...lift(routes.spray[0])], { gap: 0.8, speed: 15, size: 0.5 });
  add('emergency', 'borated', [...suction(-53.6 - 2.2, 6), [-53.6, -11, 6, 1.1], [-51.2, -11, 6, 0.32], [-51.2, -6.6, 5, 0.32], [-51.2, -6.6, -2.4, 0.32], ...lift(routes.rhr[0])], { gap: 0.8, speed: 15, size: 0.5 });
  add('emergency', 'borated', [...suction(-26, 2.8), [-29, -10.8, 1.2, 0.6], [-32.4, -10, 1.2, 0.2], [-32.4, -6.4, 1.2, 0.18], ...lift(routes.injection[0])], { gap: 0.7, speed: 15, size: 0.42 });
  for (const L of loopAngles) add('emergency', 'borated', [p4(polar(12, L.cold * DEG, 3), 0.2), p4(polar(6, L.cold * DEG, 6.6), 0.5), p4(polar(2.4, L.cold * DEG, 6.4), 0.5), p4(polar(2.05, L.cold * DEG, 2.2), 0.12), [0, 1.8, 0, 0.8], [0, 7.4, 0, 1.3]], { gap: 0.5, speed: 8, size: 0.32 });

  // Auxiliary feedwater, from its own tank to the lines that lead to the steam generators.
  add('auxFeed', 'water', [[24, 1, -33, 0.8], [8, 0.4, -29.5, 0.35], [-22.6, 0.4, -29.5, 0.35], [-22.6, 0.4, -5, 0.35], [-25, -2.6, 3.4, 0.3], [-31, -2.6, 3.4, 0.5], [-34.6, 1, 3.4, 0.17], [-28.4, 1, 3.4, 0.2], [-28.4, 1, 2, 0.2], [-25.6, 2.4, 2, 0.2], [-19.3, 2.4, 2, 0.2]], { gap: 0.7, speed: 14, size: 0.46 });
  for (const line of routes.feed) add('auxFeed', 'water', [[-19.3, 2.4, 2, 0.2], ...lift(line).reverse().slice(-6)], { gap: 0.8, speed: 14, size: 0.42 });

  // Cooling the stopped reactor: out to the pumps and heat exchangers at the bottom of the building, and back.
  add('residual', 'primary', [p4(polar(6, -36 * DEG, 5.6), 0.4), [-14, 1.4, 2, 0.32], [-19.2, 0.6, 3.6, 0.32], [-23, 0.6, 3.6, 0.32], [-23, -11.2, 3.6, 0.32], [-51.4, -11.2, 3.6, 0.36], [-51.4, -11.2, 6, 0.36], [-53.6, -11, 6, 1.1]], { gap: 0.6, speed: 12, size: 0.5 });
  add('residual', 'primary', [[-51.2, -11, 6, 0.32], [-51.2, -6.6, 5, 0.32], [-46.8, -6.6, 5, 0.32], [-46.8, -7, 6, 0.95], [-46.8, -10.6, 6, 0.95], [-44, -6.6, -2.4, 0.32]], { gap: 0.6, speed: 12, size: 0.5, to: 'water' });
  add('residual', 'water', [...lift(routes.rhr[0]), p4(polar(9, -66 * DEG, 3), 0.3), p4(polar(2.4, -66 * DEG, 6.4), 0.5), p4(polar(2.05, -66 * DEG, 2.2), 0.12), [0, 1.8, 0, 0.8]], { gap: 0.6, speed: 12, size: 0.5 });

  // The everyday stream: out of the reactor system, cooled, cleaned, collected, and pumped back.
  add('letdown', 'primary', [p4(polar(8, -110 * DEG, 3), 0.3), ...lift(routes.letdown[0]), [-52, 6.3, 0.4, 0.4], [-52, 6.3, 5.8, 0.4]], { gap: 0.5, speed: 11, size: 0.4 });
  add('letdown', 'borated', [[-52, 8.1, 5.8, 0.4], [-52, 8.1, 0.6, 0.4], [-53.4, 9.1, 1.8, 0.12], [-54.9, 9.1, 6.8, 0.12], [-54.9, 7.4, 6.8, 0.78], [-54.9, 5.6, 6.8, 0.3], [-59.6, 5.4, 6.2, 0.2], [-59.8, 12.4, 4.6, 0.14], [-62.4, 12.4, 4.6, 0.14], [-62.4, 9, 4.6, 1.35], [-62.4, 5.4, 4.6, 0.3], [-59.8, 5.4, 4.6, 0.2], [-59.8, 5.4, 0.6, 0.2]], { gap: 0.4, speed: 9, size: 0.4 });
  add('letdown', 'borated', [[-49.8, -2.9, 5.4, 0.2], [-43.6, -2.9, 5.4, 0.3], [-44.4, -2.9, 4.2, 0.5], [-45, 0.8, 4.2, 0.13], [-40.2, 0.8, 3.4, 0.14], [-40.2, 0.8, -3.4, 0.14], [-40.2, 2.6, -3.4, 0.14], [-28.6, 2.6, -3.4, 0.14], [-19.3, 2.6, -3.4, 0.14], p4(polar(8, -100 * DEG, 5), 0.3)], { gap: 0.5, speed: 11, size: 0.4 });

  // River water through the intake: the bars, the moving screens, the pumps, and off to the plant.
  for (let i = 0; i < 3; i++) for (const y of [-5, -7.6]) {
    const x = S.intake.x0 + 3.8 + i * 7.6;
    add('intake', 'cooling', [[x - 4, y + 0.4, 126, 2.2], [x, y, 104, 1.6], [x, y, 97, 1.5], [x, y, 92.7, 1.5], [x - 0.5, -8.8, 86, 1.2], [S.intake.x0 + 3 + i * 5.4, -9.6, 84.4, 0.6]], { gap: 0.42, speed: 5, size: 0.5, fill: true });
  }
  for (let i = 0; i < 4; i++) { const x = S.intake.x0 + 3 + i * 5.4; add('intake', 'cooling', [[x, -9.6, 84.4, 0.46], [x, 2.1, 84.4, 0.7], [x, 2.1, 82, 0.34], [x, 2.9, 81.8, 0.46], [33, 2.9, 81.8, 0.46], [33, 0.4, 81.6, 0.46], [33, 0.4, 72.5, 0.46], [33, -0.6, 70.6, 0.46]], { gap: 0.5, speed: 9, size: 0.5 }); }

  // The diesels take over: from their generators to the switchgear and the pumps.
  for (const x of [-128, -116]) {
    add('standby', 'power', [[x, 2.1, -6, 1.6], [x, 0.7, -9, 0.5], [x, 0.7, -14, 0.4], [-106.5, 0.7, -14, 0.4], [-106.5, 1.4, -3.6, 0.4], [-91, 2.9, -3.6, 0.7], [-83, 3, -3.6, 0.6], [-79, 3.6, -3.4, 0.4], [-70, 3.6, -3.4, 0.34], [-34, 3.6, -3.4, 0.34], [-34.6, 0, -1, 0.6]], { gap: 0.7, speed: 24, size: 0.6 });
    add('fumes', 'exhaust', [[x, 14.4, -11.8, 0.3], [x + 1, 18, -12, 0.9], [x + 4, 24, -12.6, 2], [x + 9, 31, -13, 3.6]], { gap: 0.6, speed: 6, size: 2.4, fill: true });
  }
  for (const z of T.lines) add('relief', 'steam', [[28.3, 10, z - 0.65, 0.2], [28.3, 20.4, z - 0.65, 0.2], [28.8, 26, z - 0.8, 0.9], [30.5, 34, z - 1, 2.2], [34, 44, z - 1.4, 4.2]], { gap: 0.34, speed: 13, size: 2.4, fill: true });
  return lines;
}

/** Prepares the streams, the tower's plume and its rain. update() fills `data` and returns the number of points. */
export function createFlows(routes) {
  const rand = rng(20261222);
  const streams = streamLines(routes).map((line) => {
    const P = line.points, n = P.length - 1, at = [0], bases = [];
    for (let i = 0; i < n; i++) {
      const d = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], P[i + 1][2] - P[i][2]], L = Math.hypot(...d) || 1e-6;
      at.push(at[i] + L);
      const k = d.map((v) => v / L), ref = Math.abs(k[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0];
      let u = [ref[1] * k[2] - ref[2] * k[1], ref[2] * k[0] - ref[0] * k[2], ref[0] * k[1] - ref[1] * k[0]];
      const m = Math.hypot(...u);
      u = u.map((v) => v / m);
      bases.push([...u, k[1] * u[2] - k[2] * u[1], k[2] * u[0] - k[0] * u[2], k[0] * u[1] - k[1] * u[0]]);
    }
    const length = at[n], count = Math.max(6, Math.round(length / line.gap));
    const dots = Array.from({ length: count }, (_, i) => ({ s: (i + rand() * 0.9) / count, a: rand() * TAU, r: Math.sqrt(rand()), v: 0.8 + rand() * 0.4 }));
    return { ...line, at, bases, length, dots, rgb: COLOURS[line.colour], end: COLOURS[line.to ?? line.colour] };
  });

  // The visible cloud over the cooling tower, and the water and air inside it.
  const { x: tx, z: tz, open } = S.tower, PLUME = 460, RAIN = 900, DRAUGHT = 220;
  const plume = Array.from({ length: PLUME }, () => {
    const o = rand(), a = rand() * TAU, r = Math.sqrt(rand());
    return { o, a, x: Math.sin(a) * r, z: Math.cos(a) * r, w: rand(), v: 0.85 + rand() * 0.3 };
  });
  const rain = Array.from({ length: RAIN }, (_, i) => {
    const near = i % 5 < 4, side = i % 2 ? 1 : -1;
    const a = near ? side * (open + rand() * 0.05) : open + rand() * (TAU - 2 * open), r = 5 + Math.sqrt(rand()) * 49;
    return { x: tx + r * Math.sin(a), z: tz + r * Math.cos(a), o: rand(), v: 0.8 + rand() * 0.4 };
  });
  const draught = Array.from({ length: DRAUGHT }, () => ({ a: (rand() - 0.5) * 2 * (open + 0.7), r: 0.25 + 0.7 * rand(), o: rand(), v: 0.8 + rand() * 0.4 }));

  const most = streams.reduce((n, s) => n + s.dots.length, 0) + PLUME + RAIN + DRAUGHT;
  const data = new Float32Array(most * 8);
  let o = 0;
  const put = (x, y, z, c, alpha, size) => {
    data[o++] = x; data[o++] = y; data[o++] = z;
    data[o++] = c[0]; data[o++] = c[1]; data[o++] = c[2]; data[o++] = alpha;
    data[o++] = size;
  };
  const mixed = [0, 0, 0];

  function putPlume(time) {
    for (const p of plume) {
      const s = (p.o + (time / 26) * p.v) % 1, up = 150 + s * 118, spread = 30 + s * 34 + s * s * 26;
      const drift = 70 * s * s, wob = Math.sin(time * 0.35 + p.a * 3) * 3 * s;
      const fade = smoothstep(0, 0.06, s) * (1 - smoothstep(0.35 + p.w * 0.3, 1, s));
      put(tx + p.x * spread + drift + wob, up + p.w * 6, tz + p.z * spread * 0.9 - drift * 0.25, COLOURS.steam, 0.10 * fade, 26 + s * 34);
    }
  }
  function putTower(time, alpha) {
    for (const p of rain) {
      const s = (p.o + time * 0.62 * p.v) % 1;
      put(p.x, 11 - s * s * 11, p.z, COLOURS.cooling, 0.75 * alpha, 0.5);
    }
    for (const p of draught) { // air drawn in at the foot and up through the shell
      const s = (p.o + time * 0.09 * p.v) % 1, y = s < 0.25 ? 4 + s * 28 : 11 + (s - 0.25) * 186, wall = towerRadius(Math.max(S.tower.inlet, y));
      const r = s < 0.25 ? lerp(66, wall * p.r, smoothstep(0, 1, s * 4)) : wall * p.r * 0.92;
      put(tx + r * Math.sin(p.a), y, tz + r * Math.cos(p.a), COLOURS.air, 0.42 * alpha * smoothstep(0, 0.05, s) * (1 - smoothstep(0.8, 1, s)), 2.2);
    }
  }
  function putStream(s, phase, alpha, reach, grow) {
    const { points: P, at, bases, length, dots, rgb, end, fill, size } = s, n = bases.length;
    const travel = phase * s.speed, limit = reach * length, cloud = size > 2;
    const colour = rgb === end ? rgb : mixed;
    let i = 0;
    for (const p of dots) {
      const d = ((p.s + (travel * (fill ? p.v : 1)) / length) % 1) * length;
      if (d > limit) continue;
      // Dots start in order along the line. Keep the current segment until
      // the distance wraps around or a slower dot falls behind it.
      if (d <= at[i]) i = 0;
      while (i < n - 1 && at[i + 1] < d) i++;
      const f = (d - at[i]) / (at[i + 1] - at[i]), A = P[i], B = P[i + 1], b = bases[i];
      const r = lerp(A[3], B[3], f) * (fill ? p.r : 1), a = p.a + (fill ? 0 : d * 0.25), cu = Math.cos(a) * r, cv = Math.sin(a) * r;
      const g = d / length, ends = clamp(Math.min(d, length - d) / (length * 0.02 + 0.4), 0, 1);
      if (rgb !== end) {
        const t = smoothstep(0.55, 0.85, g);
        for (let k = 0; k < 3; k++) mixed[k] = lerp(rgb[k], end[k], t);
      }
      // Puffs of steam and exhaust grow and thin out.
      put(lerp(A[0], B[0], f) + b[0] * cu + b[3] * cv, lerp(A[1], B[1], f) + b[1] * cu + b[4] * cv, lerp(A[2], B[2], f) + b[2] * cu + b[5] * cv,
        colour, alpha * ends * (cloud ? 0.22 * (1 - g * 0.8) : 0.9), size * (cloud ? 0.4 + g * 2.6 : (0.8 + p.v * 0.25) * grow));
    }
  }

  return {
    data, streams, through: 0,
    /**
     * `shown` maps a group of streams to { phase, alpha, reach }: how far along
     * it has run in seconds, how visible it is, and how much of its line it fills.
     * From far away the particles have to be larger to be seen at all.
     */
    update(time, shown = {}, { plume: withPlume = true, dist = 60 } = {}) {
      const grow = clamp(dist / 95, 1, 4);
      o = 0;
      if (withPlume) putPlume(time);
      this.through = o / 8; // the streams after this point can be made out behind walls
      if (shown.tower?.alpha > 0) putTower(shown.tower.phase, shown.tower.alpha);
      for (const s of streams) {
        const g = shown[s.group];
        if (g && g.alpha > 0) putStream(s, g.phase, g.alpha, g.reach ?? 1, grow);
      }
      return o / 8;
    },
  };
}

// The scale figure: a person 1.8 m tall in overalls and a helmet, standing at the
// origin of the given frame. `g(material)` returns the builder to add to.

import { DEG, TAU, scale } from './math.js';

export function figure(g, frame) {
  g('person').at(frame, (b) => {
    // Tapered overalls, a relaxed stance and a slight bend at each elbow.
    b.at(scale(1, 1, 0.63), (torso) => torso.lathe([
      [0, 0.83], [0.19, 0.85], [0.18, 1.06], [0.21, 1.35],
      [0.19, 1.42], [0.09, 1.49], [0, 1.49],
    ], 0, TAU, { step: 30 * DEG }));
    for (const s of [-1, 1]) {
      const knee = [s * 0.105, 0.51, 0.022 + s * 0.035];
      b.cyl([s * 0.085, 0.9, 0], knee, 0.099, { r1: 0.082, seg: 8 });
      b.cyl(knee, [s * 0.13, 0.13, s * 0.065], 0.083, { r1: 0.072, seg: 8 });
      b.cyl([s * 0.175, 1.38, 0], [s * 0.255, 1.13, -0.03], 0.083, { r1: 0.066, seg: 8 });
      b.cyl([s * 0.255, 1.15, -0.03], [s * 0.27, 0.92, 0.07], 0.066, { r1: 0.05, seg: 8 });
    }
  });
  g('motor').at(frame, (b) => {
    for (const s of [-1, 1]) {
      b.box(s * 0.13, 0.067, s * 0.065 + 0.04, 0.15, 0.13, 0.255);
      b.cyl([s * 0.13, 0.13, s * 0.065], [s * 0.13, 0.18, s * 0.065], 0.08, { seg: 8 });
      b.cyl([s * 0.27, 0.94, 0.065], [s * 0.26, 0.82, 0.105], 0.054, { seg: 8 });
    }
    b.cyl([0, 1.43, 0], [0, 1.56, 0], 0.074, { seg: 8 });
    const head = [[0, 1.52]];
    for (let t = -75; t <= 75; t += 25) head.push([0.105 * Math.cos(t * DEG), 1.63 + 0.105 * Math.sin(t * DEG)]);
    head.push([0, 1.735]);
    b.lathe(head, 0, TAU, { step: 36 * DEG });
  });
  g('helmet').at(frame, (b) => {
    b.lathe([[0, 1.66], [0.145, 1.66], [0.145, 1.685], [0.123, 1.69], [0.103, 1.76], [0.05, 1.79], [0, 1.795]], 0, TAU, { step: 30 * DEG });
    b.at(scale(1, 1, 0.65), (band) => {
      for (const y of [0.99, 1.1]) band.cyl([0, y, 0], [0, y + 0.045, 0], 0.196, { seg: 12, caps: false });
    });
    for (const s of [-1, 1]) {
      b.cyl([s * 0.12, 0.26, s * 0.05], [s * 0.12, 0.307, s * 0.05], 0.09, { seg: 8, caps: false });
      for (const face of [-1, 1]) b.box(s * 0.1, 1.272, face * 0.111, 0.046, 0.324, 0.02);
    }
  });
}

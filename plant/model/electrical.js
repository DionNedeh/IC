// Electricity and control: the bus and transformers behind the generator, the
// switchyard and its lines, the control building with its safety supplies, and
// the diesel generators that back them up.

import { DEG, TAU, chain, translate, rotX, rotY, rotZ, ALONG_X, ALONG_Z, capsule } from './kit.js';

export const E = {
  yard: { x0: 166, x1: 246, z0: -112, z1: -42 },
  control: { x0: -104, x1: -82, z0: -22, z1: 12, back: -6, floors: [0, 7, 13, 17], roof: 25 },
  diesel: { x0: -134, x1: -110, z0: -18, z1: 12, roof: 10 },
};

export function buildElectrical(kit) {
  const { part, g, at, move, block, rail, tank, valve, cabinets, person, lamp, ladder, stairs } = kit;

  /** Post insulator from the origin upwards, with its ribs. */
  function insulator(h, r = 0.14) {
    g('porcelain').cyl([0, 0, 0], [0, h, 0], r * 0.6, { seg: 8 });
    const n = Math.round(h / 0.3);
    for (let i = 0; i < n; i++) g('porcelain', 0.5).cyl([0, ((i + 0.3) * h) / n, 0], [0, ((i + 0.55) * h) / n, 0], r, { seg: 10 });
  }

  function phaseBus() {
    part('phaseBus');
    // Three separate tubes, one for each phase, from under the generator out through the end wall.
    for (const [i, z] of [[-1, -1.5], [0, 0], [1, 1.5]]) {
      const y = 13, far = i * 13;
      g('bus').tube([[106 + i * 1.5, 16, -2.6], [106 + i * 1.5, y, -2.6], [122 + i * 1.6, y, -2.6 + z * 0.01], [122 + i * 1.6, y, z * 1.1 - 7], [136.5 - i * 1.6, y, z * 1.1 - 7], [136.5 - i * 1.6, y, far], [142.2, y, far], [142.2, 8.6, far]], 0.46, { seg: 14, bend: 0.8 });
      for (let x = 125; x < 135; x += 3) g('frame', 0.5).at(chain(translate(x, y, z * 1.1 - 7), ALONG_X), (b) => b.annularSector(0.46, 0.56, -0.06, 0.06, 0, TAU, { step: 20 * DEG }));
    }
    g('bus').tube([[136.5, 13, -7.2], [136.5, 11.4, -18], [136.8, 11.4, -27], [142, 11.4, -27], [142, 6.4, -27]], 0.28, { seg: 10, bend: 0.7 }); // the tap to the unit transformer
    for (const z of [-7, 5]) g('struct').box(136.6, 6.2, z, 0.4, 12.4, 0.4);
  }

  /** An oil-filled transformer on its plinth, with radiators, conservator and bushings. */
  function transformer(w, h, d, { hv = 1, fans = 4, high = 3.6 } = {}) {
    g('concrete').box(0, 0.2, 0, w + 3.4, 0.4, d + 2.6);
    g('transformer').box(0, 0.5 + h / 2, 0, w, h, d);
    for (let i = -3; i <= 3; i++) g('transformer', 0.8).box((i * w) / 7, 0.5 + h / 2, 0, 0.14, h * 0.96, d + 0.24);
    g('transformer').box(0, h + 0.6, 0, w + 0.24, 0.2, d + 0.24);
    for (const s of [-1, 1]) for (let i = 0; i < fans; i++) { // radiator banks, with fans blowing through them
      const z = ((i + 0.5) / fans - 0.5) * d * 1.04;
      for (let k = 0; k < 5; k++) g('frame', 0.7).box(s * (w / 2 + 0.55 + k * 0.17), 0.7 + h * 0.46, z, 0.07, h * 0.78, (d / fans) * 0.86);
      g('transformer').cyl([s * (w / 2), h * 0.86, z], [s * (w / 2 + 1.3), h * 0.86, z], 0.09, { seg: 6 });
    }
    move(-w * 0.1, h + 1.9, -d * 0.36, () => at(ALONG_X, () => g('transformer').lathe(capsule(0.5, -w * 0.42, w * 0.42, 0.16, 30), 0, TAU, { step: 18 * DEG }))); // oil conservator
    for (const x of [-w * 0.4, w * 0.2]) g('frame').box(x, h + 1.1, -d * 0.36, 0.16, 1.2, 0.5);
    for (let i = 0; i < hv; i++) move((i - (hv - 1) / 2) * 1.5, h + 0.7, d * 0.18, () => {
      g('transformer').cyl([0, 0, 0], [0, 0.6, 0], 0.36, { seg: 12 });
      move(0, 0.6, 0, () => insulator(high, 0.24));
      g('bus').cyl([0, high + 0.6, 0], [0, high + 1.1, 0], 0.1, { seg: 8 });
    });
    g('desk').box(w * 0.3, 1.6, d / 2 + 0.3, 0.9, 1.5, 0.4); // control cubicle
    g('fire', 0.5).tube([[-w / 2 - 1.9, 0.3, d / 2 + 0.8], [-w / 2 - 1.9, h + 1.5, d / 2 + 0.8], [w / 2 + 1.9, h + 1.5, d / 2 + 0.8]], 0.07, { seg: 6, bend: 0.2 }); // water spray against fire
  }

  function transformers() {
    part('mainTransformer');
    for (const z of [-13, 0, 13]) move(144.5, 0, z, () => at(rotY(90 * DEG), () => transformer(6.4, 5.4, 4.2)));
    for (const z of [-19.6, -6.5, 6.5, 19.6]) block('concrete', 139, 150.5, 0, 9, z - 0.25, z + 0.25);
    part('unitTransformer');
    move(144.5, 0, -27, () => at(rotY(90 * DEG), () => transformer(4.4, 3.6, 3, { fans: 3, high: 0.9, hv: 3 })));
    part('startupTransformer');
    move(144.5, 0, -40, () => at(rotY(90 * DEG), () => transformer(4.8, 4.2, 3.2, { fans: 3, high: 2, hv: 3 })));
    block('concrete', 139, 150.5, 0, 7, -33.8, -33.4);
    person(151.6, 0, 6.6, 80);
  }

  /** Steel lattice gantry across Z at the origin of the frame, `span` wide. */
  function gantry(span, h) {
    for (const z of [-span / 2, span / 2]) {
      for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) g('steel').cyl([dx, 0, z + dz], [dx * 0.4, h, z + dz * 0.4], 0.08, { seg: 4 });
      for (let k = 0; k < 6; k++) {
        const a = 0.8 - 0.48 * (k / 6), b = 0.8 - 0.48 * ((k + 1) / 6), y0 = (k * h) / 6, y1 = ((k + 1) * h) / 6;
        for (const s of [-1, 1]) { g('steel', 0.3).cyl([-a, y0, z + s * a], [b, y1, z + s * b], 0.04, { seg: 4, caps: false }); g('steel', 0.3).cyl([s * a, y0, z + a], [s * b, y1, z - b], 0.04, { seg: 4, caps: false }); }
      }
    }
    for (const dx of [-0.4, 0.4]) for (const y of [h - 0.7, h]) g('steel').cyl([dx, y, -span / 2], [dx, y, span / 2], 0.06, { seg: 4 });
    for (let i = 0; i < span / 1.5; i++) for (const dx of [-0.4, 0.4]) g('steel', 0.3).cyl([dx, i % 2 ? h : h - 0.7, -span / 2 + i * 1.5], [dx, i % 2 ? h - 0.7 : h, -span / 2 + (i + 1) * 1.5], 0.035, { seg: 4, caps: false });
  }
  /** Hanging wire between two points, as a chain of short straight pieces. */
  function wire(a, b, sag, r = 0.045, n = 7) {
    let last = a;
    for (let i = 1; i <= n; i++) {
      const f = i / n, p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - sag * 4 * f * (1 - f), a[2] + (b[2] - a[2]) * f];
      g('bus').cyl(last, p, r, { seg: 4, caps: false });
      last = p;
    }
  }
  const phases = [-5, 0, 5];

  function switchyard() {
    const { x0, x1, z0, z1 } = E.yard, bays = [-60, -78, -96], rows = [184, 206, 228];
    part('busbars');
    g('road').box((x0 + x1) / 2, 0.02, (z0 + z1) / 2, x1 - x0, 0.06, z1 - z0); // crushed stone
    for (const x of [174, 238]) for (const dx of phases) { // two buses, three rigid tubes each
      g('bus').cyl([x + dx * 0.72, 8.4, z0 + 4], [x + dx * 0.72, 8.4, z1 - 4], 0.12, { seg: 10 });
      for (let z = z0 + 5; z < z1 - 3; z += 12) move(x + dx * 0.72, 0, z, () => {
        g('steel').box(0, 2.4, 0, 0.3, 4.8, 0.3);
        move(0, 4.8, 0, () => insulator(3.5, 0.16));
      });
    }
    for (const z of bays) {
      for (const x of [181, 217]) move(x, 0, z, () => gantry(15, 15));
      for (const dz of phases) {
        for (const [a, b] of [[174 + dz * 0.72, 183], [185, 204], [208, 226], [230, 238 + dz * 0.72]]) wire([a, 8.4, z + dz], [b, a < 180 || b > 235 ? 8.2 : 8.2, z + dz], 0.35, 0.05, 4);
      }
      for (const x of [194, 217]) for (const dz of phases) move(x, 0, z + dz, () => { // disconnect switches, whose arms can be seen to be open or closed
        g('steel').box(0, 2.3, 0, 4, 0.24, 0.24);
        for (const s of [-1.8, 1.8]) { g('steel').box(s, 1.15, 0, 0.22, 2.3, 0.22); move(s, 2.4, 0, () => insulator(3, 0.13)); }
        g('bus').cyl([-1.9, 5.5, 0], [1.9, 5.5, 0], 0.07, { seg: 6 });
        for (const s of [-1.8, 1.8]) g('bus', 0.4).cyl([s, 5.5, 0], [s * 1.5, 8, 0], 0.04, { seg: 4 });
      });
    }
    part('breakers');
    for (const z of bays) for (const x of rows) for (const dz of phases) move(x, 0, z + dz, () => { // one breaker for each phase
      g('steel').box(0, 0.9, 0, 0.7, 1.8, 0.7);
      g('transformer').at(chain(translate(0, 2.3, 0), ALONG_X), (b) => b.lathe(capsule(0.48, -1.9, 1.9, 0.25, 30), 0, TAU, { step: 20 * DEG }));
      for (const s of [-1, 1]) at(chain(translate(s * 1.2, 2.6, 0), rotZ(-s * 22 * DEG)), () => { g('transformer').cyl([0, 0, 0], [0, 0.4, 0], 0.32, { seg: 12 }); move(0, 0.4, 0, () => insulator(4.4, 0.2)); g('bus').cyl([0, 4.8, 0], [0, 5.3, 0], 0.1, { seg: 6 }); });
      if (!dz) g('desk').box(0, 1.1, 1.3, 1.2, 1.7, 0.7);
    });
    // The relay house, the way out to the first pylon, and the line from the main transformers.
    part('busbars');
    move(240, 0, -78, () => gantry(15, 15));
    for (const dz of phases) wire([238 + dz * 0.72, 8.4, -78 + dz], [240, 14.6, -78 + dz], 0.2, 0.05, 3);
    block('siding', 168, 178, 0, 4.2, -52, -45);
    block('roofing', 167.6, 178.4, 4.2, 4.5, -52.4, -44.6);
    g('door').box(173, 1.1, -44.95, 1.2, 2.2, 0.1);
    move(158, 0, 0, () => gantry(34, 17));
    for (const [i, z] of [-13, 0, 13].entries()) {
      const dx = phases[i] * 0.72;
      wire([145.5, 10.9, z], [158, 16.2, z], 0.8);
      wire([158, 16.2, z], [181, 14.6, -60 + phases[i]], 2.4, 0.05, 9);
      wire([181, 14.6, -60 + phases[i]], [174 + dx, 8.5, -60 + phases[i]], 0.4, 0.05, 4);
    }
    wire([146, 7.2, -40], [174, 8.4, -56], 1.4, 0.045, 7);
  }

  function pylons() {
    part('pylon');
    const spots = [[236, -78], [286, -92], [352, -110], [430, -132]];
    const H = 46, arm = 12.5;
    const heading = (i) => Math.atan2(spots[Math.min(i + 1, 3)][1] - spots[Math.max(i - 1, 0)][1], spots[Math.min(i + 1, 3)][0] - spots[Math.max(i - 1, 0)][0]);
    const hang = (i, k) => { // where phase k hangs from tower i
      const [x, z] = spots[i], a = heading(i);
      return i ? [x - Math.sin(a) * k * arm * 0.8, H - 10.2, z + Math.cos(a) * k * arm * 0.8] : [x + 4, 14.6, z + k * 5];
    };
    for (let i = 1; i < 4; i++) move(spots[i][0], 0, spots[i][1], () => at(rotY(-heading(i)), () => {
      const leg = 4.6, waist = 1.3, yw = 31, L = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      for (const [sx, sz] of L) { g('steel').cyl([sx * leg, 0, sz * leg], [sx * waist, yw, sz * waist], 0.17, { seg: 4 }); g('steel').cyl([sx * waist, yw, sz * waist], [sx * 0.9, H - 6, sz * 0.9], 0.13, { seg: 4 }); }
      for (let k = 0; k < 7; k++) {
        const f0 = k / 7, f1 = (k + 1) / 7, r0 = leg + (waist - leg) * f0, r1 = leg + (waist - leg) * f1, y0 = yw * f0, y1 = yw * f1;
        for (const s of [-1, 1]) for (const t of [-1, 1]) { g('steel', 0.9).cyl([-t * r0, y0, s * r0], [t * r1, y1, s * r1], 0.07, { seg: 4, caps: false }); g('steel', 0.9).cyl([s * r0, y0, -t * r0], [s * r1, y1, t * r1], 0.07, { seg: 4, caps: false }); }
      }
      for (const s of [-1, 1]) for (const sx of [-0.9, 0.9]) { g('steel').cyl([sx, H - 6, 0], [0, H - 6.6, s * arm], 0.13, { seg: 4 }); g('steel').cyl([sx, H - 2.6, s * 0.8], [0, H - 6.6, s * arm], 0.1, { seg: 4 }); g('steel').cyl([sx, H - 6, s * 0.9], [0, H, s * 6], 0.1, { seg: 4 }); }
      g('steel').cyl([0, H - 6, -0.9], [0, H - 2.6, 0], 0.12, { seg: 4 });
      for (const k of [-1, 0, 1]) move(0, H - 10.2, k * arm * 0.8, () => insulator(3.6, 0.22));
    }));
    for (const k of [-1, 0, 1]) { // the middle of each phase, for the animated flow
      const line = [];
      for (let i = 0; i < 3; i++) for (let j = i ? 1 : 0; j <= 8; j++) { const f = j / 8, a = hang(i, k), b = hang(i + 1, k); line.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - (i ? 5 : 1.6) * 4 * f * (1 - f), a[2] + (b[2] - a[2]) * f]); }
      kit.route('line', line, 0.4);
    }
    for (let i = 0; i < 3; i++) for (const k of [-1, 0, 1]) for (const d of [-0.22, 0.22]) {
      const a = hang(i, k), b = hang(i + 1, k);
      wire([a[0], a[1], a[2] + d], [b[0], b[1], b[2] + d], i ? 5 : 1.6, 0.06, 10);
    }
  }

  function controlBuilding() {
    const { x0, x1, z0, z1, back, floors, roof } = E.control;
    part('controlBuilding');
    block('concrete', x0 - 0.6, x1 + 0.6, -1.4, 0, z0, z1, 'Z');
    for (const y of [7, 13, 17]) block('concrete', x0, x1, y - 0.5, y, z0, z1, 'Z');
    block('concrete', x0 - 0.7, x0, 0, roof, z0, z1, 'Z');
    block('concrete', x1, x1 + 0.7, 0, roof, z0, z1, 'Z');
    block('concrete', x0 - 0.7, x1 + 0.7, 0, roof, z0 - 0.7, z0);
    block('roofing', x0 - 0.7, x1 + 0.7, roof, roof + 0.8, z0 - 0.7, z1 - 6, 'Z');
    for (const [a, b] of [[0, 6.5], [7, 12.5], [13, 16.5]]) block('roomWall', x0, x1, a, b, back - 0.4, back);
    block('roomWall', x0, x1, 17, roof, back - 0.4, back);
    block('concrete', -92.9, -92.5, 0, 6.5, back, z1, 'Z');
    block('concrete', -92.9, -92.5, 7, 12.5, back, z1, 'Z');
    g('duct').box(-93, roof + 1.7, -14, 8, 1.8, 4); // air conditioning for the control room
    for (const y of [6.2, 12.2, 16.2]) for (const x of [-98, -87]) lamp(x, y, 4);

    part('batteries');
    for (const z of [-3.4, 0.6, 4.6]) for (const tier of [0, 1]) for (let i = 0; i < 12; i++) { // jars on two-step racks
      g('glass').box(-102.8 + i * 0.78, 0.95 + tier * 1.05, z - tier * 0.7, 0.6, 0.62, 0.42);
      g('desk', 0.6).box(-102.8 + i * 0.78, 0.9 + tier * 1.05, z - tier * 0.7, 0.5, 0.46, 0.32);
      g('copper', 0.2).box(-102.5 + i * 0.78, 1.32 + tier * 1.05, z - tier * 0.7, 0.36, 0.05, 0.08);
    }
    for (const z of [-3.4, 0.6, 4.6]) for (const tier of [0, 1]) { g('struct').box(-98.5, 0.56 + tier * 1.05, z - tier * 0.7, 9.6, 0.1, 0.56); for (const x of [-103.1, -98.5, -93.9]) g('struct').box(x, 0.28 + tier * 0.52, z - tier * 0.7, 0.1, 0.56 + tier * 1.05, 0.5); }
    part('inverters');
    move(-98.6, 0, 9.4, () => cabinets(6, { w: 1.2, h: 2.1, d: 0.9, mat: 'casing' }));
    part('switchgear');
    for (const z of [-3.6, 1.6, 7]) move(-87.2, 0, z, () => cabinets(9, { w: 1, h: 2.5, d: 1.3, mat: 'transformer' }));
    move(-87.2, 2.9, -3.6, () => g('bus').box(0, 0, 0, 9, 0.5, 0.8));

    part('protection');
    for (const z of [-3.4, 1.4, 6.2]) move(-98.2, 7, z, () => cabinets(9, { w: 1, h: 2.4, d: 0.9, mat: 'desk' }));
    part('tripBreakers');
    move(-87.6, 7, 3.2, () => {
      cabinets(4, { w: 1.5, h: 2.6, d: 1.4, mat: 'transformer', face: null });
      for (let i = 0; i < 4; i++) { g('fire').box((i - 1.5) * 1.5, 1.35, 0.76, 0.9, 0.7, 0.14); g('dark', 0.4).box((i - 1.5) * 1.5, 1.35, 0.86, 0.36, 0.1, 0.08); }
      g('steel').box(0, 3.6, 0, 7, 0.12, 0.6);
    });
    part('protection');
    move(-87.6, 7, -3.4, () => cabinets(8, { w: 1, h: 2.4, d: 0.9, mat: 'desk' }));

    part('cableRoom');
    // Trays set back one above the other, so that the cables in each can be seen.
    const colours = ['oilPipe', 'machineBlue', 'fire', 'machine', 'boratePipe', 'stainless'];
    for (let row = 0; row < 4; row++) for (let level = 0; level < 3; level++) {
      const y = 13.5 + level * 0.85, z = 10.2 - row * 3.6 - level * 0.75;
      g('rack').box(-93, y, z, 21.4, 0.06, 1.1);
      for (const s of [-0.55, 0.55]) g('rack', 0.4).box(-93, y + 0.08, z + s, 21.4, 0.16, 0.04);
      for (let k = 0; k < 6; k++) g(colours[(k + row + level * 2) % 6], 0.5).cyl([-103.6, y + 0.1, z - 0.42 + k * 0.17], [-82.4, y + 0.1, z - 0.42 + k * 0.17], 0.07, { seg: 5 });
      for (let x = -102; x < -82; x += 6.6) g('rack').box(x + row, (13 + y) / 2, z - 0.6, 0.1, y - 13, 0.1);
    }
    for (let i = 0; i < 9; i++) g(colours[i % 6], 0.5).cyl([-101 + i * 2, 15.2, 6 - (i % 3) * 3.6], [-101 + i * 2, 16.5, 6 - (i % 3) * 3.6], 0.12, { seg: 6 }); // up through the floor of the control room

    part('controlRoom');
    move(-93, 17, 0, () => {
      g('floorTile').box(0, 0.08, 3, 21.6, 0.16, 17.6);
      // The main board, bent into three, with a sloping desk in front of it.
      for (const [x, z, turn, w] of [[0, -3.6, 0, 9.4], [-7.3, -1.6, 38, 6.4], [7.3, -1.6, -38, 6.4]]) move(x, 0.16, z, () => {
        g('desk').box(0, 1.5, -0.2, w, 3, 0.7);
        g('board').box(0, 2.1, 0.17, w - 0.2, 1.7, 0.06);
        g('desk').box(0, 0.42, 0.75, w, 0.84, 1.1);
        at(chain(translate(0, 0.98, 0.72), rotX(26 * DEG)), () => g('board').box(0, 0, 0, w - 0.1, 0.05, 1.05));
        for (let i = 0; i < Math.floor(w / 1.1); i++) g(i === 2 ? 'lampWarm' : 'transformer', 0.3).box(-w / 2 + 0.6 + i * 1.1, 3.2, 0.12, 0.8, 0.26, 0.08); // alarm windows
      }, turn);
      for (const x of [-2.9, 2.9]) move(x, 0.16, 2.6, () => { // operators' desks
        g('desk').box(0, 0.72, 0, 3, 0.08, 1);
        for (const s of [-1.3, 1.3]) g('desk').box(s, 0.36, 0, 0.08, 0.72, 0.9);
        for (const s of [-0.9, 0, 0.9]) { g('dark').box(s, 1.12, -0.2, 0.7, 0.46, 0.05); g('screen').box(s, 1.12, -0.17, 0.64, 0.4, 0.02); }
        g('dark').box(0.2, 0.5, 1, 0.5, 0.08, 0.5); g('dark').box(0.2, 0.9, 1.24, 0.5, 0.7, 0.07); g('steel').cyl([0.2, 0, 1], [0.2, 0.5, 1], 0.05, { seg: 6 });
      });
      move(0, 0.16, 6.6, () => { // the shift supervisor's desk
        g('desk').box(0, 0.72, 0, 3.6, 0.08, 1.1); for (const s of [-1.6, 1.6]) g('desk').box(s, 0.36, 0, 0.08, 0.72, 1);
        g('dark').box(-0.8, 1.1, -0.2, 0.7, 0.46, 0.05); g('screen').box(-0.8, 1.1, -0.17, 0.64, 0.4, 0.02);
      });
      for (let i = 0; i < 4; i++) for (const z of [-2.5, 1.5, 5.5]) g('lampWarm').box(-7.6 + i * 5, 7.6, z, 2.4, 0.06, 0.6);
      g('ahu').box(0, 7.8, 1, 21.4, 0.1, 13);
    });
    person(-95, 17.16, -1.2, 170);
    person(-88.6, 17.16, 0.4, 150);
    person(-93.6, 17.16, 8, 200);
    person(-91, 7, 8.6, 200);
    person(-89, 0, 9.6, 180);
  }

  function diesels() {
    const { x0, x1, z0, z1, roof } = E.diesel, mid = (x0 + x1) / 2;
    part('dieselBuilding');
    block('concrete', x0 - 0.7, x1 + 0.7, -1.2, 0, z0, z1, 'Z');
    for (const x of [x0 - 0.7, mid - 0.35, x1]) block('concrete', x, x + 0.7, 0, roof, z0, z1, 'Z');
    block('concrete', x0 - 0.7, x1 + 0.7, 0, roof, z0 - 0.7, z0);
    block('concrete', x0 - 0.7, x1 + 0.7, roof, roof + 0.8, z0 - 0.7, -3, 'Z');
    for (const cx of [x0 + 6, x1 - 6]) {
      part('dieselBuilding');
      for (let i = 0; i < 6; i++) g('duct', 0.9).box(cx, 3 + i * 0.75, z0 + 0.1, 5, 0.5, 0.16); // air inlet louvres
      lamp(cx, roof - 0.3, -8, 3);
      part('diesel');
      move(cx, 0, -0.4, () => at(rotY(90 * DEG), () => { // sixteen cylinders in a V, driving a generator on the same base
        g('concrete').box(0, 0.25, 0, 17, 0.5, 4);
        g('frame').box(0, 0.7, 0, 16, 0.4, 2.2);
        g('engine').box(-2.4, 1.8, 0, 9.4, 1.8, 1.9);
        for (const s of [-1, 1]) at(chain(translate(-2.4, 2.7, s * 0.55), rotX(s * 32 * DEG)), () => {
          g('engine').box(0, 0.5, 0, 9.2, 1.1, 0.95);
          for (let i = 0; i < 8; i++) { g('casing').box(-4 + i * 1.14, 1.2, 0, 0.86, 0.36, 0.8); g('copper', 0.3).cyl([-4.25 + i * 1.14, 1.35, s * 0.35], [-4.25 + i * 1.14, 0.3, s * 0.62], 0.04, { seg: 5 }); g('door', 0.6).box(-4 + i * 1.14, -0.7, s * 0.62, 0.7, 0.6, 0.06); }
        });
        g('steamPipe').tube([[-6.6, 3.9, 0], [2, 3.9, 0], [3.2, 5, 0], [3.2, 6.6, 0]], 0.34, { seg: 12, bend: 0.8 }); // exhaust, up to the silencer
        g('casing').cyl([-7.6, 3.5, -0.8], [-7.6, 3.5, 0.8], 0.72, { seg: 16 }); // turbocharger
        g('machineBlue').at(chain(translate(5.2, 2.1, 0), ALONG_X), (b) => b.lathe([[0, -2], [1.3, -2], [1.45, -1.8], [1.45, 1.8], [1.3, 2], [0, 2]], 0, TAU, { step: 14 * DEG }));
        g('machineBlue').box(5.2, 1, 0, 3.6, 1, 2.6);
        g('rotor').cyl([2.2, 2.1, 0], [3.4, 2.1, 0], 0.3, { seg: 12 });
        g('machineBlue').cyl([7.2, 2.1, 0], [8.2, 2.1, 0], 0.6, { seg: 14 });
      }));
      move(cx, 0, 0, () => { // silencer on the roof, starting-air tanks, day tank and control panel
        g('steamPipe').tube([[0, 6.4, -3.6], [0, 11.8, -3.6]], 0.34, { seg: 12 });
        g('casing').cyl([0, 12, -4.6], [0, 12, -10.4], 0.9, { seg: 18 });
        g('steamPipe').tube([[0, 12, -10.2], [0, 12, -11.4], [0, 14.4, -11.4]], 0.4, { seg: 12, bend: 0.5 });
        for (const s of [-1, 1]) g('frame').box(0, 11, -7.5 + s * 1.8, 1.6, 0.8, 0.3);
        for (const z of [-10, -12.2]) move(-4, 0, z, () => tank('stainless', 0.6, 2.8, { cap: 0.4, bands: false }));
        move(4.1, 3.4, -12, () => at(ALONG_Z, () => g('oilPipe').lathe(capsule(0.85, -1.9, 1.9, 0.3, 30), 0, TAU, { step: 15 * DEG })));
        for (const z of [-13.4, -10.6]) for (const s of [-0.6, 0.6]) g('frame').box(4.1 + s, 1.3, z, 0.14, 2.6, 0.14);
        move(4.6, 0, 4.6, () => cabinets(4, { w: 0.9, h: 2.2 }), -90);
      });
    }
    person(x0 + 3, 0, 9.8, 30);
    part('dieselFuel');
    for (const z of [17, 21]) { // buried tanks, in a trench cut open to show them
      move(mid, -2.3, z, () => at(ALONG_X, () => g('sg').lathe(capsule(1.6, -10, 10, 0.5, 22.5), 0, TAU, { step: 12 * DEG })));
      for (const x of [mid - 7, mid, mid + 7]) g('concrete').box(x, -3.9, z, 1, 1, 3.2);
      g('oilPipe').tube([[mid + 8.6, -0.8, z], [mid + 8.6, 0.7, z], [mid + 8.6, 0.7, z1 + 1], [mid + 8.6, 0.7, z1 - 2]], 0.09, { seg: 6, bend: 0.2 });
      g('steel').cyl([mid - 3, -0.8, z], [mid - 3, 0.8, z], 0.3, { seg: 12 });
    }
  }

  return {
    moves: {},
    steps: [
      ['Transformers and switchyard', () => { phaseBus(); transformers(); switchyard(); pylons(); }],
      ['Control and diesel buildings', () => { controlBuilding(); diesels(); }],
    ],
  };
}

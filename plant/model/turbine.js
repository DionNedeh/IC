// The steam side: the valve vault beside the containment, the turbine and
// generator on their pedestal, the condenser under them, and the pumps and
// heaters that send the water back. The hall's front wall is cut away, and the
// first low-pressure turbine, its condenser and the generator are cut open.

import { DEG, TAU, chain, translate, rotX, rotY, rotZ, scale, ALONG_X, ALONG_Z, capsule } from './kit.js';

export const T = {
  x0: 36, x1: 134, z0: -24, z1: 24, roof: 37, deck: 16, front: 8, // the turbine floor stops at z = front
  shaft: 19.5, hp: 45.5, lp: [61, 75, 89], gen: 104, exciter: 114.6,
  lines: [1.5, 5.1, -2.1, -5.7], steamY: 9, feedY: 4.6, // the four steam and feed lines, as they leave the containment
  mezz: 8,
};

export function buildTurbine(kit) {
  const { part, g, at, move, block, rail, tank, exchanger, pumpSet, standingPump, valve, cabinets, person, lamp, stairs, ladder, instances } = kit;
  const Y = T.shaft, shaft = (x, fn) => at(chain(translate(x, Y, 0), ALONG_X), fn);
  // In the shaft's frame, angles run from the front (0) over the bottom (90) and the back to the top (270).
  const OPEN = [8 * DEG, 262 * DEG], open = { cut0: true, cut1: true, step: 8 * DEG };

  function vault() {
    part('valveVault');
    const a = 22.6, b = 34.4;
    block('concrete', a, b, -1, 0, -9, 9, 'Z');
    block('concrete', a, b, 0, 17, -9.6, -9);
    block('concrete', b, b + 0.6, 0, 17, -9.6, 9, 'Z');
    block('concrete', a, b + 0.6, 17, 17.7, -9.6, 1.5, 'Z');
    block('grating', a, b, 6.9, 7, -9, 3.4);
    move(0, 7, 0, () => rail([[a + 0.2, 3.3], [b - 0.2, 3.3]], 0));
    for (const x of [a + 0.4, 28.4, b - 0.4]) g('struct').box(x, 3.45, 3.2, 0.3, 6.9, 0.3);
    move(b - 0.4, 0, 4.6, () => ladder(0, 0, 0, 8, -90));
    for (const z of T.lines) {
      part('steamLine');
      g('steamPipe').cyl([21.3, T.steamY, z], [37.4, T.steamY, z], 0.42, { seg: 16 });
      part('safetyValve');
      for (let i = 0; i < 5; i++) { // five spring-loaded safety valves on each line, venting through the roof
        const x = 23.2 + i * 0.92;
        g('stainless').cyl([x, T.steamY + 0.3, z], [x, T.steamY + 1, z], 0.13, { seg: 8 });
        g('casing').cyl([x, T.steamY + 0.95, z], [x, T.steamY + 1.5, z], 0.24, { seg: 10 });
        g('fire').cyl([x, T.steamY + 1.5, z], [x, T.steamY + 2.5, z], 0.15, { seg: 8 });
        g('steamPipe').tube([[x, T.steamY + 1.2, z - 0.1], [x, T.steamY + 1.2, z - 0.6], [x, 19 + (i % 2) * 0.35, z - 0.6]], 0.17, { seg: 8, bend: 0.2 });
      }
      move(28.3, T.steamY, z, () => { // and one relief valve that the operators can open
        g('stainless').cyl([0, 0.3, 0], [0, 1.1, 0], 0.13, { seg: 8 });
        g('machineBlue').cyl([0, 1.1, 0], [0, 1.6, 0], 0.26, { seg: 12 });
        g('crane').cyl([0, 1.6, 0], [0, 2.4, 0], 0.32, { seg: 14 });
        g('steamPipe').tube([[0, 1.3, -0.1], [0, 1.3, -0.65], [0, 11.4, -0.65]], 0.2, { seg: 8, bend: 0.2 });
      });
      part('isolationValve');
      move(31.2, T.steamY, z, () => {
        g('stainless').at(ALONG_X, (v) => v.lathe([[0, -1.3], [0.62, -1.3], [0.62, -1.15], [0.5, -1], [0.8, -0.3], [0.8, 0.3], [0.5, 1], [0.62, 1.15], [0.62, 1.3], [0, 1.3]], 0, TAU, { step: 15 * DEG }));
        at(rotZ(-24 * DEG), () => { // the drive stands at a slant, with springs that slam it shut
          g('stainless').cyl([0, 0.3, 0], [0, 1.5, 0], 0.5, { seg: 14 });
          for (let i = 0; i < 4; i++) g('frame').cyl([0.42 * Math.sin(i * 1.571), 1.5, 0.42 * Math.cos(i * 1.571)], [0.42 * Math.sin(i * 1.571), 3.1, 0.42 * Math.cos(i * 1.571)], 0.07, { seg: 6 });
          g('rotor').cyl([0, 1.5, 0], [0, 3.1, 0], 0.09, { seg: 8 });
          g('machine').cyl([0, 3.1, 0], [0, 4.2, 0], 0.55, { seg: 16 });
        });
      });
      part('feedLine');
      g('feedPipe').cyl([21.3, T.feedY, z], [36.6, T.feedY, z], 0.26, { seg: 12 });
      for (const x of [25.4, 30.6]) move(x, T.feedY, z, () => valve(0.27, { mat: x < 28 ? 'machine' : 'crane' }));
    }
    person(27.4, 0, 6.4, -20);
  }

  function hall() {
    part('turbineBuilding');
    const { x0, x1, z0, z1, roof } = T;
    block('concrete', x0, x1, -1.6, 0, z0, z1, 'Z');
    for (const x of [x0, x1 - 0.4]) { // end walls: concrete below, cladding above
      block('concrete', x, x + 0.4, 0, 6, z0, z1, 'Z');
      block('cladding', x, x + 0.4, 6, roof, z0, T.front + 1, 'Z');
    }
    block('concrete', x0, x1, 0, 6, z0 - 0.4, z0);
    block('cladding', x0, x1, 6, roof, z0 - 0.4, z0);
    block('roofing', x0 - 0.5, x1 + 0.5, roof, roof + 0.6, z0 - 0.8, -5, 'Z');
    for (let x = x0 + 7; x < x1 - 2; x += 14) g('duct').box(x, roof + 1.1, -15, 3, 1.4, 3); // roof ventilators
    for (let x = x0 + 0.9; x < x1; x += 12.05) {
      g('struct').box(x, roof / 2, z0 + 0.5, 0.5, roof, 0.8);
      g('struct').box(x, roof - 0.35, -14.4, 0.3, 0.3, 18.8);
      g('struct').box(x, roof - 2.4, -14.4, 0.25, 0.25, 18.8);
      for (let z = -23; z < -6; z += 3.4) { // roof trusses
        g('steel', 0.6).cyl([x, roof - 0.4, z], [x, roof - 2.4, z + 1.7], 0.08, { seg: 4 });
        g('steel', 0.6).cyl([x, roof - 2.4, z + 1.7], [x, roof - 0.4, z + 3.4], 0.08, { seg: 4 });
      }
    }
    for (let x = x0 + 8; x < x1; x += 12) for (const z of [-18, -9]) lamp(x, roof - 2.7, z, 2.6);
    // The turbine floor, with a hole for the pedestal, and a mezzanine in the two front bays.
    const deck = (a, b, c, d) => block('concrete', a, b, T.deck - 0.5, T.deck, c, d, 'Z');
    deck(x0 + 0.4, x1 - 0.4, z0, -5.6);
    deck(x0 + 0.4, 39.2, -5.6, T.front);
    deck(118.6, x1 - 0.4, -5.6, T.front);
    deck(39.2, 118.6, 5.6, T.front);
    move(0, T.deck, 0, () => { rail([[x0 + 0.6, T.front - 0.1], [x1 - 0.6, T.front - 0.1]], 0); });
    for (const [a, b] of [[x0 + 0.4, 54.5], [101.5, x1 - 0.4]]) {
      block('concrete', a, b, T.mezz - 0.4, T.mezz, T.front, 22, 'Z');
      for (let x = a + 0.6; x < b; x += (b - a - 1.2) / 3) for (const z of [T.front + 0.4, 21.4]) g('struct').box(x, (T.mezz - 0.4) / 2, z, 0.35, T.mezz - 0.4, 0.35);
      move(0, T.mezz, 0, () => rail([[a + 0.2, 21.8], [b - 0.2, 21.8]], 0));
    }
    for (let x = x0 + 0.9; x < x1; x += 12.05) g('struct').box(x, T.deck / 2 - 0.25, T.front - 0.5, 0.45, T.deck - 0.5, 0.45);
    move(54.4, T.mezz, 10.6, () => stairs(7.8, 8, 1.2), 0);
    move(101.5, T.mezz, 10.6, () => stairs(7.8, 8, 1.2), 180);
    g('door').box(x0 + 0.42, 2.2, 14, 0.12, 4.4, 4);

    part('turbineCrane');
    for (const z of [z0 + 1.3, T.front]) {
      g('struct').box((x0 + x1) / 2, 29, z, x1 - x0 - 1, 1, 0.45);
      g('struct').box((x0 + x1) / 2, 29.55, z, x1 - x0 - 1, 0.1, 0.8);
    }
    for (const x of [x0 + 0.9, 68, 96.6, x1 - 0.9]) g('struct').box(x, (T.deck + 28.5) / 2, T.front, 0.55, 28.5 - T.deck, 0.55);
    const cx = 121.5, len = T.front - z0 - 1.3;
    for (const s of [-1.6, 1.6]) g('crane').box(cx + s, 30.9, z0 + 1.3 + len / 2, 0.6, 1.8, len + 1);
    for (const z of [z0 + 1.3, T.front]) g('crane').box(cx, 29.95, z, 5.4, 0.6, 0.9);
    g('crane').box(cx, 32.2, -8, 4.4, 0.9, 3.2);
    g('dark').cyl([cx - 1.4, 33.1, -8], [cx + 1.4, 33.1, -8], 0.55, { seg: 14 });
    for (const s of [-0.3, 0.3]) g('dark').cyl([cx, 24, -8 + s], [cx, 32, -8 + s], 0.05, { seg: 5 });
    g('crane').box(cx, 23.6, -8, 0.9, 1.1, 1);
    g('steel').cyl([cx, 22.7, -8], [cx, 23.1, -8], 0.22, { seg: 10 });
    g('glass').box(cx, 28.4, 6.2, 1.9, 1.9, 1.7);
    person(57.6, T.deck, 6.8, 190);
    person(80.4, T.deck, 6.9, 160);
    person(119.6, T.deck, -10, 60);
  }

  function pedestal() {
    part('pedestal');
    const top = T.deck - 0.02;
    for (const [a, b] of [[39.6, 42], [50.4, 54], [67, 69], [81, 83], [95.4, 98.6], [109.6, 118.2]]) block('concrete', a, b, 13.6, top, -5.4, 5.4);
    for (const z of [-4.6, 4.6]) block('concrete', 39.6, 118.2, 13.6, top, z - 0.8, z + 0.8);
    for (const x of [40.8, 52.2, 68, 82, 97, 110.8, 117]) for (const z of [-4.4, 4.4]) block('concrete', x - 0.9, x + 0.9, 0, 13.6, z - 0.9, z + 0.9);
    // Bearing housings, at the joints between the machines.
    part('hpTurbine');
    for (const x of [40.4, 50.8]) bearing(x);
    part('lpTurbine');
    for (const x of [54.4, 68, 82, 95.6]) bearing(x);
    part('generator');
    bearing(111.4);
  }
  function bearing(x) {
    g('casing').box(x, T.deck + 1.55, 0, 1.5, 3.1, 3);
    at(chain(translate(x, T.deck + 3.1, 0), ALONG_X), () => g('casing').lathe([[0, -0.75], [1.15, -0.75], [1.15, 0.75], [0, 0.75]], 180 * DEG, TAU, { step: 15 * DEG }));
  }

  // One turbine rotor: a shaft with rows of blades growing away from the middle.
  function rotor(name, half, rows, r0, tip, blades) {
    return instances(name, 'blade', 1, (b) => {
      b.lathe([[0, -half - 1], [0.36, -half - 1], [0.36, -half], [r0, -half + 0.3], [r0, half - 0.3], [0.36, half], [0.36, half + 1], [0, half + 1]], 0, TAU, { step: 15 * DEG });
      for (const s of [-1, 1]) for (let k = 0; k < rows; k++) {
        const f = k / (rows - 1), y = s * (half * 0.14 + f * half * 0.74), rt = r0 + 0.12 + (tip - r0 - 0.12) * f ** 1.5, n = blades;
        b.annularSector(r0 - 0.02, r0 + 0.07, y - 0.08, y + 0.08, 0, TAU, { step: 15 * DEG });
        for (let i = 0; i < n; i++) b.at(chain(rotY((i / n) * TAU + k * 0.31), translate(0, y, (r0 + rt) / 2), rotZ(s * 0.6)), (v) => v.box(0, 0, 0, 0.035, 0.1 + 0.16 * f, rt - r0));
      }
    });
  }

  function turbines() {
    part('hpTurbine');
    const hp = [[0.55, -4.4], [1.0, -4.4], [1.1, -3.9], [1.75, -3.3], [1.95, -1.4], [2.0, 0], [1.95, 1.4], [1.75, 3.3], [1.1, 3.9], [1.0, 4.4], [0.55, 4.4]];
    const inner = [[0.55, 4.2], [0.85, 3.8], [1.5, 3.1], [1.62, 1.4], [1.3, 0.2], [1.3, -0.2], [1.62, -1.4], [1.5, -3.1], [0.85, -3.8], [0.55, -4.2]];
    shaft(T.hp, () => {
      g('casing').lathe([...hp, ...inner], ...OPEN, open);
      for (const a of [0, 180]) at(rotY((a + (a ? 0 : 8)) * DEG), () => g('casing').box(0, 0, 2.1, 0.5, 7.6, 0.5)); // the bolted joint between its halves
      for (let i = -6; i <= 6; i++) g('frame', 0.3).at(rotY(8 * DEG), (b) => b.cyl([-0.4, i * 0.56, 2.15], [0.4, i * 0.56, 2.15], 0.1, { seg: 6 }));
    });
    const spin = [rotor('hpRotor', 3.7, 8, 0.62, 1.28, 40)];
    spin[0].x = T.hp;

    part('lpTurbine');
    T.lp.forEach((x, n) => {
      const cut = n === 0, L = 5.4, r = 3.9, w = 3.9;
      move(x, 0, 0, () => {
        // The exhaust hood: a half cylinder over a box that opens into the condenser below.
        if (cut) {
          at(chain(translate(0, Y, 0), ALONG_X), () => g('casing').lathe([[0.7, -L], [r, -L], [r, L], [0.7, L], [0.7, L - 0.12], [r - 0.12, L - 0.12], [r - 0.12, -L + 0.12], [0.7, -L + 0.12]], 180 * DEG, 268 * DEG, open));
          block('casing', -L, L, T.deck, Y, -w, -w + 0.12);
          block('casing', -L, L, T.deck, T.deck + 0.9, w - 0.12, w, 'Y');
          for (const s of [-1, 1]) block('casing', s * L - (s > 0 ? 0.12 : 0), s * L + (s < 0 ? 0.12 : 0), T.deck, Y, -w, 1.2, 'Z');
          // The inner casing with its fixed blades, open in the same place.
          at(chain(translate(0, Y, 0), ALONG_X), () => {
            g('sg').lathe([[0.95, -0.35], [1.5, -0.35], [2.1, -2.2], [2.75, -4.0], [2.9, -4.4], [2.75, -4.4], [2.55, -4.0], [1.9, -2.2], [1.15, -0.2], [1.15, 0.2], [1.9, 2.2], [2.55, 4.0], [2.75, 4.4], [2.9, 4.4], [2.75, 4.0], [2.1, 2.2], [1.5, 0.35], [0.95, 0.35]].filter(([q, y]) => q > 1 || Math.abs(y) < 0.3), ...OPEN, open);
          });
        } else {
          at(chain(translate(0, Y, 0), ALONG_X), () => g('casing').lathe([[0, -L], [r, -L], [r, L], [0, L]], 180 * DEG, TAU, { step: 9 * DEG }));
          block('casing', -L, L, T.deck, Y, -w, w);
          for (const px of [-3.2, 0, 3.2]) at(chain(translate(px, Y, 0), ALONG_X), () => g('casing').annularSector(r, r + 0.14, -0.1, 0.1, 180 * DEG, TAU, { step: 9 * DEG }));
          for (const px of [-2.4, 2.4]) g('frame').cyl([px, Y + r - 0.1, 0], [px, Y + r + 0.12, 0], 0.7, { seg: 16 }); // relief diaphragms
        }
        for (const z of cut ? [-w - 0.12] : [-w - 0.12, w + 0.12]) g('casing').box(0, Y, z, L * 2, 0.36, 0.3);
        g('steamPipe').cyl([0, Y + r - 1.5, 0], [0, Y + r + 0.5, 0], 0.72, { seg: 18 });
      });
    });
    spin.push(rotor('lpRotor', 4.5, 9, 0.8, 2.5, 44));
    spin[1].x = T.lp[0];
    g('rotor').cyl([T.lp[0] + 5.4, Y, 0], [T.lp[1] - 5, Y, 0], 0.36, { seg: 14 });

    part('msr');
    for (const x of [59.5, 84.5]) move(x, T.deck + 2.7, -13, () => {
      at(ALONG_X, () => g('sg').lathe(capsule(1.95, -9.6, 9.6, 1.1, 18), 0, TAU, { step: 12 * DEG }));
      for (const px of [-6.6, 0, 6.6]) g('frame').box(px, -1.9, 0, 0.7, 1.6, 3.1);
      for (const px of [-8.3, 8.3]) at(chain(translate(px, 0, 0), ALONG_X), () => g('frame').annularSector(1.95, 2.12, -0.1, 0.1, 0, TAU, { step: 12 * DEG }));
      for (const px of [-7.4, 7.4]) g('steamPipe').tube([[px, -1, 1.2], [px, -4.6, 1.2]], 0.42, { seg: 10 });
      g('steamPipe').cyl([9.4, 0, 0], [11, 0, 0], 0.34, { seg: 10 }); // live steam that does the reheating
      move(0, 1.95, 0, () => rail([[-8, 0], [8, 0]], 0));
    });
    part('lpTurbine'); // crossover pipes, from the reheaters to the top of each low-pressure turbine
    for (const [from, to] of [[55, 61], [66, 75], [89, 89]]) g('steamPipe').tube([[from, T.deck + 4.4, -13], [from, 26.6, -13], [to, 26.6, from === to ? -6 : -8], [to, 26.6, 0], [to, Y + 3.6, 0]], 0.7, { seg: 16, bend: 1.4 });
    part('hpTurbine'); // exhaust from the high-pressure turbine, under the floor to the reheaters
    for (const x of [43, 48]) g('steamPipe').tube([[x, Y - 1.2, -0.4], [x, 14.6, -0.4], [x, 14.6, -9.5 - (x > 45 ? 0 : 1.5)], [x > 45 ? 52.1 : 77.1, 14.6, -9.5 - (x > 45 ? 0 : 1.5)], [x > 45 ? 52.1 : 77.1, 14.6, -11.8]], 0.44, { seg: 10, bend: 0.8 });

    part('steamLine');
    const ends = { 1.5: [43.6, 1], 5.1: [40.9, 1], '-2.1': [43.6, -1], '-5.7': [40.9, -1] };
    for (const z of T.lines) {
      const [x, s] = ends[z], lift = Math.abs(z) > 3 ? 0 : 1.2;
      g('steamPipe').tube([[37.2, T.steamY, z], [38, T.steamY, z], [38, T.steamY + 2 + lift, z], [38 + lift * 0.4, T.steamY + 2 + lift, s * 7], [x, T.steamY + 2 + lift, s * 7], [x, 17.2, s * 7]], 0.4, { seg: 12, bend: 0.7 });
    }
    part('stopValve');
    for (const s of [-1, 1]) for (const x of [40.9, 43.6]) move(x, T.deck, s * 7, () => {
      g('frame').cyl([0, 0, 0], [0, 0.2, 0], 0.85, { seg: 18 });
      g('casing').lathe([[0, 0.1], [0.62, 0.1], [0.78, 0.7], [0.78, 1.7], [0.55, 2.1], [0, 2.1]], 0, TAU, { step: 15 * DEG });
      g('rotor').cyl([0, 2.1, 0], [0, 2.9, 0], 0.1, { seg: 8 });
      for (let i = 0; i < 3; i++) g('frame', 0.4).cyl([0.36 * Math.sin(i * 2.1), 2.1, 0.36 * Math.cos(i * 2.1)], [0.36 * Math.sin(i * 2.1), 2.9, 0.36 * Math.cos(i * 2.1)], 0.05, { seg: 5 });
      g('machine').cyl([0, 2.9, 0], [0, 4, 0], 0.42, { seg: 14 });
      g('casing').cyl([0, 1.1, 0], [0, 1.1, -s * 1.6], 0.42, { seg: 12 }); // the control valve beside it
      g('machineBlue').cyl([0, 1.5, -s * 1.5], [0, 3.1, -s * 1.5], 0.32, { seg: 12 });
    });
    for (const s of [-1, 1]) for (const [x, to] of [[40.9, 44.9], [43.6, 46.1]]) g('steamPipe').tube([[x, T.deck + 1.1, s * 5.4], [to, T.deck + 1.1, s * 4.2], [to, Y - 1.2, s * 1.5]], 0.3, { seg: 10, bend: 0.7 });

    return { spin };
  }

  function generator() {
    part('generator');
    shaft(T.gen, () => {
      const L = 6, r = 2.35;
      g('machineBlue').lathe([[0.7, -L], [r - 0.3, -L], [r, -L + 0.3], [r, L - 0.3], [r - 0.3, L], [0.7, L], [0.7, L - 0.14], [r - 0.14, L - 0.2], [r - 0.14, -L + 0.2], [0.7, -L + 0.14]], ...OPEN, open);
      g('struct').annularSector(1.02, 1.86, -4.1, 4.1, ...OPEN, open); // laminated stator core
      for (let i = -5; i <= 5; i++) g('machineBlue').annularSector(1.86, r - 0.14, i * 0.8 - 0.04, i * 0.8 + 0.04, ...OPEN, { step: 12 * DEG });
      for (const s of [-1, 1]) for (let i = 0; i < 30; i++) { // copper windings, fanned out where they turn round
        const a = OPEN[0] + ((i + 0.5) / 30) * (OPEN[1] - OPEN[0]), at0 = (q, y, da) => [q * Math.sin(a + da), y, q * Math.cos(a + da)];
        g('copper', 0.15).tube([at0(1.16, s * 4.05, 0), at0(1.3, s * 4.5, 0.05), at0(1.72, s * 5.3, 0.3)], 0.075, { seg: 5, bend: 0.1 });
      }
      for (let i = -9; i <= 9; i++) g('dark', 0.4).annularSector(1.0, 1.03, i * 0.43 - 0.03, i * 0.43 + 0.03, ...OPEN, { step: 12 * DEG }); // cooling gaps
    });
    for (const s of [-1, 1]) g('machineBlue').box(T.gen, T.deck + 0.9, s * 2.35, 10.4, 1.8, 0.7);
    for (const s of [-1, 1]) g('machineBlue').box(T.gen + s * 4.4, Y + 2.35, -0.9, 1.3, 1, 1.6); // hydrogen coolers
    const rotorEntry = instances('genRotor', 'rotor', 1, (b) => {
      b.lathe([[0, -6.6], [0.36, -6.6], [0.36, -4.9], [0.92, -4.7], [0.92, 4.7], [0.36, 4.9], [0.36, 8.8], [0, 8.8]], 0, TAU, { step: 10 * DEG });
      for (const a of [0, 1, 2, 3]) for (const k of [-1.5, -0.5, 0.5, 1.5]) b.at(rotY(a * 90 * DEG + k * 9 * DEG), (v) => v.box(0, 0, 0.92, 0.05, 8.6, 0.06));
    });
    rotorEntry.x = T.gen;
    part('exciter');
    move(T.exciter, T.deck, 0, () => {
      g('machineBlue').box(0, 1.6, 0, 4.6, 3.2, 3.3);
      at(chain(translate(0, 3.2, 0), ALONG_X), () => g('machineBlue').lathe([[0, -2.3], [1.65, -2.3], [1.65, 2.3], [0, 2.3]], 180 * DEG, TAU, { step: 12 * DEG }));
      for (let i = 0; i < 5; i++) g('dark', 0.8).box(-1.6 + i * 0.8, 1.7, 1.66, 0.5, 1.3, 0.05);
    });
    move(T.exciter + 0.4, T.deck, 6.8, () => cabinets(4, { w: 0.9 }));
    return rotorEntry;
  }

  function condensers() {
    const tubes = [];
    T.lp.forEach((x, n) => move(x, 0, 0, () => {
      part('condenser');
      const w = 5.9, z0 = -5.6, z1 = 5.6, cut = n === 0;
      for (const s of [-1, 1]) g('frame').box(s * 4.4, 0.35, 0, 1.4, 0.7, 10);
      if (cut) { // cut across, so the tube bundles show end on
        const zc = 2.4;
        block('casing', -w, w, 0.7, 0.95, z0, zc, 'Z');
        block('casing', -w, -w + 0.2, 0.95, 11, z0, zc, 'Z');
        block('casing', w - 0.2, w, 0.95, 11, z0, zc, 'Z');
        block('casing', -w + 0.2, w - 0.2, 0.95, 11, z0, z0 + 0.2);
        block('poolWater', -w + 0.2, w - 0.2, 0.95, 2.1, z0 + 0.2, zc - 0.05); // the hotwell
        for (const s of [-1, 1]) for (let i = 0; i < 17; i++) for (let j = 0; j < 26; j++) {
          const px = s * 2.85 + (i - 8) * 0.27 + (j % 2) * 0.135, py = 3.1 + j * 0.235, gap = Math.abs(px - s * 2.85) < 0.2 && j < 18;
          if (!gap && Math.hypot((px - s * 2.85) / 2.5, (py - 6.1) / 3.4) < 1) tubes.push([x + px, py]);
        }
        for (const z of [-3.6, -0.4, 2.2]) for (const s of [-1, 1]) block('stainless', s * 2.85 - 2.5, s * 2.85 + 2.5, 2.6, 2.75, z, z + 0.1); // supports
      } else {
        block('casing', -w, w, 0.7, 11, z0, z1);
        for (const s of [-1, 1]) { // water boxes, one for each bundle
          g('machine').box(s * 2.85, 5.9, z1 + 0.55, 4.9, 7.4, 1.1);
          for (const [a, b] of [[-2.1, 0], [2.1, 0], [0, 3.2], [0, -3.2], [0, 0]]) g('machine', 0.8).box(s * 2.85 + a, 5.9 + b, z1 + 1.15, a ? 0.25 : 4.4, b || !a ? 0.25 : 6.6, 0.14);
          for (let i = 0; i < 14; i++) g('dark', 0.2).box(s * 2.85 - 2.3 + i * 0.354, 9.4, z1 + 1.12, 0.12, 0.12, 0.08);
        }
        for (const y of [3, 8.8]) g('casing').box(0, y, 0, w * 2 + 0.24, 0.3, 11.4);
      }
      for (const s of [-1, 1]) g('machine').box(s * 2.85, 5.9, z0 - 0.6, 4.9, 7.4, 1.1);
      // The neck, narrowing up to the turbine's exhaust.
      const neck = (z) => { for (const s of [-1, 1]) g('casing').flatQuad([s * w, 11, z0], [s * 5.4, 13.6, -3.9], [s * 5.4, 13.6, z ?? 3.9], [s * w, 11, z ?? z1], 0, [s, 0.3, 0]); };
      neck(cut ? 2.4 : null);
      g('casing').flatQuad([-w, 11, z0], [-5.4, 13.6, -3.9], [5.4, 13.6, -3.9], [w, 11, z0], 0, [0, 0.5, -1]);
      if (!cut) g('casing').flatQuad([-w, 11, z1], [w, 11, z1], [5.4, 13.6, 3.9], [-5.4, 13.6, 3.9], 0, [0, 0.5, 1]);
      block('casing', -5.4, 5.4, 13.6, 16, -3.75, -3.6);
      part('circPipe');
      for (const s of [-1, 1]) {
        g('coolPipe').tube([[s * 2.85, 3.6, z0 - 1], [s * 2.85, 3.6, z0 - 3.4], [s * 2.85, -0.4, z0 - 3.4]], 0.85, { seg: 16, bend: 1.6 });
        if (!cut) g('coolPipe').tube([[s * 2.85, 3.4, z1 + 1], [s * 2.85, 3.4, z1 + 2.9], [s * 2.85, -0.4, z1 + 2.9]], 0.85, { seg: 16, bend: 1.5 });
      }
    }));
    part('condenser');
    const bundle = instances('condenserTubes', 'copper', tubes.length, (b) => b.cyl([0, 0, -5.4], [0, 0, 2.5], 0.075, { seg: 6 }));
    tubes.forEach(([x, y], i) => bundle.set(i, translate(x, y, 0)));

    part('steamDump'); // steam that the turbine cannot take goes straight to the condenser
    g('steamPipe').tube([[38, T.steamY + 2, 6.6], [38, 12.4, 8.9], [79.6, 12.4, 8.9]], 0.36, { seg: 12, bend: 0.8 });
    for (let i = 0; i < 4; i++) move(71.6 + i * 2.4, 12.4, 8.9, () => {
      g('steamPipe').tube([[0, 0, 0], [0, -1.6, 0], [0, -1.6, -3.6]], 0.2, { seg: 10, bend: 0.4 });
      at(chain(translate(0, -0.9, 0), rotZ(90 * DEG)), () => valve(0.2, { mat: 'fire' }));
    });
  }

  function water() {
    part('vacuumPump');
    for (const z of [11.2, 14.4]) move(107, 0, z, () => {
      g('concrete').box(0, 0.12, 0, 4.6, 0.24, 2.2);
      g('machineBlue').cyl([-1.9, 1, 0], [-0.7, 1, 0], 0.5, { seg: 14 });
      at(chain(translate(0.7, 1, 0), ALONG_X), () => g('machine').lathe([[0, -1], [0.6, -1], [0.75, -0.8], [0.75, 0.8], [0.6, 1], [0, 1]], 0, TAU, { step: 18 * DEG }));
      g('stainless').cyl([0.6, 1.6, 0], [0.6, 3.2, 0], 0.2, { seg: 10 });
      move(2, 0.2, -0.4, () => tank('stainless', 0.36, 1.5, { cap: 0.2, bands: false }));
    });
    g('casing').tube([[107.6, 3.2, 14.4], [107.6, 5.6, 14.4], [107.6, 5.6, 7], [94.6, 9.6, 5], [92, 9.6, 5]], 0.24, { seg: 10, bend: 0.6 });

    part('condensatePump');
    for (const x of [98.4, 101.4, 104.4]) {
      move(x, 0, 19.6, () => standingPump('machineBlue', 0.72, 4.4));
      g('feedPipe').tube([[x, 0.8, 18.8], [x, 0.8, 9.6], [94.8, 0.8, 9.6], [94.8, 0.8, 4]], 0.24, { seg: 10, bend: 0.5 });
    }
    g('feedPipe').tube([[99.9, 0.8, 21.4], [106, 0.8, 21.4], [131, 0.8, 21.4]], 0.24, { seg: 10 });

    part('polisher');
    for (let i = 0; i < 5; i++) move(114.6 + i * 3.7, 0, 17.6, () => {
      g('sg').lathe(capsule(1.5, 1.2, 4.9, 1.2, 18), 0, TAU, { step: 12 * DEG });
      for (let k = 0; k < 4; k++) g('frame').cyl([1.05 * Math.sin(k * 1.571 + 0.785), 0, 1.05 * Math.cos(k * 1.571 + 0.785)], [1.05 * Math.sin(k * 1.571 + 0.785), 2.1, 1.05 * Math.cos(k * 1.571 + 0.785)], 0.11, { seg: 6 });
      g('feedPipe').tube([[0, 4.8, 0], [0, 5.8, 0], [0, 5.8, 3]], 0.16, { seg: 8, bend: 0.4 });
      g('feedPipe').tube([[0, 1.3, 0], [0, 0.6, 0], [0, 0.6, 3.6]], 0.16, { seg: 8, bend: 0.3 });
      move(0, 5.8, 1.9, () => valve(0.16, { wheel: true }), 90);
    });
    g('feedPipe').cyl([113.6, 5.8, 20.6], [130.6, 5.8, 20.6], 0.24, { seg: 10 });

    part('lpHeater');
    for (const z of [11, 14.6, 18.2]) move(118.6, T.mezz + 1.7, z, () => exchanger('sg', 0.95, 13.4, { saddles: 0.9, nozzle: 'steamPipe' }));
    g('feedPipe').tube([[130.4, 5.8, 20.6], [130.4, T.mezz + 1.7, 20.6], [128.6, T.mezz + 1.7, 18.2], [125.4, T.mezz + 1.7, 18.2]], 0.2, { seg: 10, bend: 0.5 });
    for (const [a, b, x] of [[18.2, 14.6, 111], [14.6, 11, 126.2]]) g('feedPipe').tube([[x, T.mezz + 1.7, a], [x, T.mezz + 3.4, a], [x, T.mezz + 3.4, b], [x, T.mezz + 1.7, b]], 0.2, { seg: 10, bend: 0.4 });
    // The long run back to the feedwater pumps, along the front of the building.
    g('feedPipe').tube([[111.6, T.mezz + 1.7, 11], [105, T.mezz + 1.7, 11], [105, 6.6, 9.4], [55, 6.6, 9.4], [50.4, 6.6, 11], [50.4, 6.6, 17.8]], 0.26, { seg: 12, bend: 0.8 });

    part('feedPump');
    for (const z of [11.6, 17.4]) move(44.8, 0, z, () => {
      const p = pumpSet('machineBlue', 1.35, { stages: 2, driver: 'steam' });
      at(chain(translate(-2.2, 1.55, 0), ALONG_X), () => g('casing').lathe([[0, -1.6], [0.5, -1.6], [0.7, -1.2], [1.15, -0.9], [1.45, 0.4], [1.45, 0.9], [0.7, 1.3], [0.5, 1.6], [0, 1.6]], 0, TAU, { step: 14 * DEG }));
      g('casing').box(-1.6, 0.8, 0, 1.6, 1.2, 1.9);
      g('steamPipe').tube([[-3.2, 2, 0], [-3.2, 5.4, 0], [-6.4, 5.4, 0]], 0.24, { seg: 10, bend: 0.5 });
      g('feedPipe').tube([p.discharge, [p.discharge[0], 5.4, 0], [5, 5.4, 0], [5, 9.6, 0], [4.4, 9.6, 0]], 0.24, { seg: 10, bend: 0.5 });
      g('feedPipe').tube([p.suction, [p.suction[0], p.suction[1], 2.1], [5.6, p.suction[1], 2.1], [5.6, 6.6, 2.1]], 0.26, { seg: 10, bend: 0.5 });
    });

    part('hpHeater');
    for (const z of [11.6, 14.5, 17.4]) move(45, T.mezz + 1.65, z, () => {
      exchanger('sg', 0.98, 11.4, { saddles: 0.8, nozzle: 'steamPipe' });
      g('stainless').cyl([4.9, 0, 0], [6.3, 0, 0], 0.86, { seg: 18 });
    });
    part('feedLine');
    g('feedPipe').cyl([38.2, T.mezz + 1.65, 11.6], [38.2, T.mezz + 1.65, 17.4], 0.34, { seg: 12 });
    for (const z of [11.6, 14.5, 17.4]) g('feedPipe').cyl([38.2, T.mezz + 1.65, z], [39.6, T.mezz + 1.65, z], 0.24, { seg: 10 });
    g('feedPipe').tube([[38.2, T.mezz + 1.65, 11.6], [38.2, T.mezz + 1.65, 9], [38.2, T.feedY, 9], [38.2, T.feedY, -5.7], [36.4, T.feedY, -5.7]], 0.34, { seg: 12, bend: 0.8 });
    for (const z of T.lines) if (z > -5) g('feedPipe').cyl([36.4, T.feedY, z], [38.2, T.feedY, z], 0.26, { seg: 10 });

    part('lubeOil');
    move(113.4, 0, 1.6, () => {
      g('oilPipe').box(0, 2.1, 0, 5.6, 2.8, 3.4);
      g('frame').box(0, 0.4, 0, 5.2, 0.6, 3);
      for (const x of [-1.7, 0, 1.7]) { g('machine').cyl([x, 3.5, 0.6], [x, 5, 0.6], 0.32, { seg: 12 }); g('dark').cyl([x, 5, 0.6], [x, 5.3, 0.6], 0.24, { seg: 10 }); }
      move(4.8, 1.2, 0, () => exchanger('stainless', 0.36, 3, { saddles: 0.7, nozzle: 'oilPipe' }), 90);
      g('oilPipe').tube([[-2, 3.4, -1], [-2, 9, -1], [-2, 13.2, -1], [-60, 13.2, -1]], 0.13, { seg: 8, bend: 0.5 });
    });
    person(108.6, 0, 20.4, -40);
    person(48.6, T.mezz, 20.6, 200);
    person(50.4, 0, 20.4, 210);
    person(127.8, T.mezz, 20.6, 170);
  }

  const moves = {};
  return {
    moves,
    steps: [
      ['Steam valves and turbine hall', () => { vault(); hall(); pedestal(); }],
      ['Turbines and generator', () => {
        const { spin } = turbines();
        spin.push(generator());
        /** Turns every rotor to the same angle. */
        moves.setShaft = (angle) => { for (const e of spin) e.set(0, chain(translate(e.x, Y, 0), ALONG_X, rotY(angle))); };
        moves.setShaft(0);
      }],
      ['Condenser and feedwater', () => { condensers(); water(); }],
    ],
  };
}

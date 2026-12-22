// The containment and the reactor coolant system inside it. A lighter version of
// the ice condenser page's building, with the reactor vessel and one steam
// generator cut open to show what that page leaves closed.

import { DEG, TAU, chain, translate, rotY, rotZ, scale, ALONG_X, ALONG_Z, capsule } from './kit.js';
import { polar, polarFrame } from '../../src/math.js';

export const R = {
  shieldOut: 20.1, shieldIn: 19.2, spring: 37, vessel: 17.5, vesselSpring: 35.5,
  craneIn: 12, craneOut: 12.8, craneTop: 34.5,
  cutShield: 74 * DEG, cutVessel: 62 * DEG, cutInner: 27 * DEG, // half-angles opened towards the viewer
  cutLeft: 62.5 * DEG, // the crane wall and ice are opened further on the left, to show the way that fuel takes
  deck0: 17.6, deck1: 18.5, // the operating deck, high enough for fuel to be lifted out under water
  iceFloor: 10.5, iceTop: 30, topDeck: 34.4,
  nozzle: 6.4, flange: 10.95, coreLow: 3.3, coreHigh: 7.1,
  pitch: 0.215, // of the fuel assemblies
};

/** Grid positions of the 193 fuel assemblies, row by row, as [x, z] in assemblies from the centre. */
export const CORE = [];
[7, 11, 13, 13, 15, 15, 15, 15, 15, 15, 15, 13, 13, 11, 7].forEach((n, row) => {
  for (let i = 0; i < n; i++) CORE.push([i - (n - 1) / 2, row - 7]);
});
/** Of those, the 53 that a control rod cluster stands over: an even pattern, not any plant's own map. */
export const RODS = CORE.filter(([x, z]) => {
  const a = Math.max(Math.abs(x), Math.abs(z)), b = Math.min(Math.abs(x), Math.abs(z));
  return Math.hypot(a, b) <= 6.4 && (a % 2 ? (a === b && a < 5) || (a === 5 && b === 3) : b % 2 === 0);
});
/** The assembly that the refuelling sequence follows, at the front of the core. */
export const FOLLOWED = [2, 4];

const LOOPS = [
  { sg: 45, rcp: 72, hot: 36, cold: 62, open: true },
  { sg: -45, rcp: -72, hot: -36, cold: -62 },
  { sg: 135, rcp: 108, hot: 144, cold: 118 },
  { sg: -135, rcp: -108, hot: -144, cold: -118 },
];
export const loopAngles = LOOPS;

export function buildReactor(kit) {
  const { part, g, at, move, rail, person, instances, ladder } = kit;
  const S = R.cutShield, V = R.cutVessel, I = R.cutInner, IL = R.cutLeft;
  const cuts = { cut0: true, cut1: true };

  function shells() {
    part('shield');
    g('concrete').lathe([[0, -3], [22.6, -3], [22.6, -0.3], [22.3, 0], [0, 0]], 0, TAU, { step: 5 * DEG });
    const arc = (r, h, from, to, step) => { const p = []; for (let t = from; Math.abs(t - to) > 0.1; t += step) p.push([r * Math.cos(t * DEG), R.spring + h * Math.sin(t * DEG)]); return p; };
    g('shield').lathe([[R.shieldOut, 0], [R.shieldOut, R.spring], ...arc(R.shieldOut, 18.3, 5, 90, 5), [0, R.spring + 18.3], [0, R.spring + 17.5], ...arc(R.shieldIn, 17.5, 85, 0, -5), [R.shieldIn, R.spring], [R.shieldIn, 0]], S, TAU - S, { ...cuts, step: 4 * DEG });
    g('shield').annularSector(R.shieldOut, R.shieldOut + 0.32, R.spring - 1, R.spring - 0.1, S, TAU - S, { ...cuts, step: 4 * DEG });
    g('shield').annularSector(R.shieldOut, R.shieldOut + 0.4, 0, 1.3, S, TAU - S, { ...cuts, step: 4 * DEG });
    at(polarFrame(R.shieldOut + 0.5, 205 * DEG, 0), () => ladder(0, 0, 0.5, 37));

    part('vessel');
    const Ri = R.vessel - 0.14, ys = R.vesselSpring, vp = [[R.vessel, 0], [R.vessel, ys]];
    for (let t = 5; t <= 90; t += 5) vp.push([R.vessel * Math.cos(t * DEG), ys + R.vessel * Math.sin(t * DEG)]);
    for (let t = 90; t >= 5; t -= 5) vp.push([Ri * Math.cos(t * DEG), ys + Ri * Math.sin(t * DEG)]);
    vp.push([Ri, ys], [Ri, 0]);
    g('vessel').lathe(vp, V, TAU - V, { ...cuts, step: 4 * DEG });
    for (const y of [5.5, 11, 16.5, 22, 27.5, 33]) g('vessel').annularSector(R.vessel, R.vessel + 0.22, y, y + 0.14, V, TAU - V, { ...cuts, step: 4 * DEG });
    // The spray rings under the dome.
    for (const ph of [34, 56]) g('pipe', 0.25).torusArc((Ri - 0.5) * Math.cos(ph * DEG), 0.1, ys + (Ri - 0.5) * Math.sin(ph * DEG), V + 0.05, TAU - V - 0.05, { seg: 6, step: 6 * DEG });
  }

  function interior() {
    const c = g('concrete');
    part('cavity');
    // The wall round the vessel, and the canal that leads from it to the transfer tube.
    c.annularSector(3.4, 4.3, 0, 8.4, 52 * DEG, 308 * DEG, { ...cuts, step: 5 * DEG });
    c.annularSector(3.9, 4.3, 8.4, R.deck1, 52 * DEG, 247 * DEG, { ...cuts, step: 5 * DEG });
    kit.block('concrete', -12, -3.7, 7.0, 7.4, -1.55, 1.3, 'Z');
    kit.block('concrete', -12, -3.8, 7.4, R.deck1, -1.55, -1.25);
    kit.block('concrete', -12.1, -11.9, 7.4, R.deck1, -1.55, 1.3, 'Z');
    c.annularSector(2.75, 3.95, 9.9, 10.25, 52 * DEG, 308 * DEG, { ...cuts, step: 5 * DEG }); // floor of the cavity, round the vessel

    part('polarCrane'); // the wall that carries it, and the crane
    c.annularSector(R.craneIn, R.craneOut, 0, R.craneTop, I, TAU - IL, { ...cuts, step: 4 * DEG });
    g('struct').annularSector(12.2, 12.6, R.craneTop, R.craneTop + 0.22, I, TAU - IL, { step: 5 * DEG });
    const cr = g('crane');
    for (const z of [1.75, -1.75]) {
      cr.box(0, 35.85, z, 24, 1.5, 0.75);
      for (const y of [35.14, 36.54]) cr.box(0, y, z, 24, 0.11, 0.92);
      for (let x = -11.8; x < 12; x += 2.36) g('crane', 1).box(x, 35.85, z, 0.095, 1.34, 0.88);
    }
    for (const x of [12.1, -12.1]) cr.box(x, 35.05, 0, 0.9, 0.56, 5.2);
    move(0, 36.6, 0, () => rail([[-11, 2.2], [11, 2.2]], 0));

    part('refuelMachine');
    for (const z of [-2.6, 2.6]) g('struct').box(-3.6, R.deck1 + 0.05, z, 16.4, 0.1, 0.14);

    // The operating deck with openings for the steam generators.
    part('iceCondenser');
    const a0 = -150 * DEG, a1 = 150 * DEG;
    for (const [from, to, opt] of [[a0, -IL, { cut1: true }], [I, a1, { cut0: true }]]) {
      c.annularSector(R.craneOut, R.vessel - 0.14, 9.9, R.iceFloor, from, to, { ...opt, step: 5 * DEG });
      g('panel').annularSector(R.craneOut, R.craneOut + 0.22, 15, R.topDeck, from, to, { ...opt, step: 6.25 * DEG });
      g('panel').annularSector(R.vessel - 0.42, R.vessel - 0.14, 15, R.topDeck, from === a0 ? a0 : V, from === a0 ? -IL : a1, { step: 6.25 * DEG });
      g('deckDoor').annularSector(R.craneOut + 0.3, R.vessel - 0.3, R.iceTop + 0.1, R.iceTop + 0.25, from, to, { ...opt, step: 6.25 * DEG });
      g('blanket').annularSector(R.craneOut, R.vessel - 0.2, R.topDeck - 0.1, R.topDeck, from, to, { ...opt, step: 6.25 * DEG });
      for (let y = 16.8; y < 29.9; y += 1.83) for (const r of [13.4, 17.0]) g('lattice').annularSector(r - 0.04, r + 0.04, y - 0.06, y + 0.06, from, to, { step: 6.25 * DEG });
      for (const r of [13.5, 15.1, 16.8]) g('struct').annularSector(r - 0.08, r + 0.08, 14.7, 14.98, from, to, { step: 6.25 * DEG });
    }
    c.annularSector(R.craneOut, R.vessel - 0.14, 0, R.craneTop, 150 * DEG, 152 * DEG);
    c.annularSector(R.craneOut, R.vessel - 0.14, 0, R.craneTop, -152 * DEG, -150 * DEG);
    const spots = [];
    for (let bay = 0; bay < 24; bay++) {
      const b0 = -150 + bay * 12.5, mid = b0 + 6.25;
      if (mid > -IL / DEG && mid < I / DEG) continue;
      const exposed = Math.abs(mid) < V / DEG;
      at(rotY(b0 * DEG), () => {
        g('lattice').box(0, 22.5, 17.05, 0.1, 15, 0.1);
        g('struct').box(0, 12.6, 16.8, 0.15, 4.2, 0.15);
        g('struct').box(0, 12.6, 13.5, 0.15, 4.2, 0.15);
      });
      if (exposed) at(polarFrame(15, mid * DEG, 0), () => {
        g('ahu').box(0, 32.5, 0, 1.75, 0.95, 2.3);
        g('dark', 0.7).box(0, 32.5, 1.16, 1.2, 0.6, 0.02);
      });
      // Only the baskets that can be seen: the outer rows, and the faces beside the opening.
      const edge = (Math.abs(b0) - I / DEG < 0.6 && b0 > 0) || (Math.abs(b0 + 12.5 + IL / DEG) < 0.6);
      for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) {
        const side = b0 > 0 ? j : 8 - j;
        if (i < 7 && !(edge && side < 2)) continue;
        if (!exposed && i < 9) continue;
        const a = (b0 + 12.5 * (0.02 + (0.96 * (j + 0.5)) / 9)) * DEG, r = 13.7 + 0.381 * i;
        spots.push([r * Math.sin(a), r * Math.cos(a), a + i]);
      }
      // Lower inlet doors in the crane wall.
      at(polarFrame(R.craneIn - 0.02, mid * DEG, 11), () => {
        for (const s of [-1, 1]) g('door').box(s * 0.52, 1.45, -0.04, 1.0, 2.9, 0.1);
        g('frame').box(0, 1.45, -0.02, 2.2, 3.1, 0.05);
      });
    }
    const baskets = instances('iceBaskets', 'basket', spots.length, (b) => b.cyl([0, 0, 0], [0, 14.6, 0], 0.156, { seg: 8 }));
    spots.forEach(([x, z, turn], i) => baskets.set(i, chain(translate(x, 15, z), rotY(turn))));
  }

  function deck() {
    // The operating deck belongs to the building, so it is named with the containment vessel.
    part('vessel');
    const c = g('concrete');
    c.annularSector(4.3, R.craneIn, R.deck0, R.deck1, I, 247 * DEG, { ...cuts, step: 4 * DEG });
    c.annularSector(4.3, R.craneIn, R.deck0, R.deck1, 293 * DEG, TAU - IL, { ...cuts, step: 2 * DEG });
    move(0, R.deck1, 0, () => rail([[-3.7, -3], [-1.5, -4.5], [1.5, -4.5], [3.6, -2.9]], 0));
  }

  function vesselAndCore() {
    const C = 50 * DEG, cut = { cut0: true, cut1: true, step: 8 * DEG };
    part('reactorVessel');
    const t = 0.22, rv = [[0, 1.0]];
    for (let a = -75; a <= 0; a += 15) rv.push([2.42 * Math.cos(a * DEG), 3.4 + 2.42 * Math.sin(a * DEG)]);
    rv.push([2.42, 9.8], [2.72, 10.2], [2.72, R.flange], [2.2, R.flange], [2.2, 3.4]);
    for (let a = 0; a >= -75; a -= 15) rv.push([(2.42 - t) * Math.cos(a * DEG), 3.4 + (2.42 - t) * Math.sin(a * DEG)]);
    rv.push([0, 1.0 + t]);
    g('casing').lathe(rv, C, TAU - C, cut);
    for (const L of LOOPS) for (const a of [L.hot, L.cold]) if (Math.abs(a) > 50) g('casing').cyl(polar(2.3, a * DEG, R.nozzle), polar(3.3, a * DEG, R.nozzle), 0.68, { seg: 16, r1: 0.56 });
    g('frame').annularSector(2.72, 3.4, 9.6, 9.9, 52 * DEG, 308 * DEG, { step: 8 * DEG });

    part('internals');
    g('stainless').annularSector(1.86, 1.94, 2.6, 9.9, C + 0.03, TAU - C - 0.03, cut); // core barrel
    g('stainless').annularSector(0, 1.86, 2.75, 3.1, C, TAU - C, cut); // lower core plate
    g('stainless').annularSector(0, 1.86, 7.45, 7.55, C, TAU - C, cut); // upper core plate
    g('stainless').annularSector(0, 2.1, 9.95, 10.25, C, TAU - C, cut); // upper support plate
    for (let i = 0; i < 8; i++) g('struct', 0.5).cyl(polar(1.2, i * 0.785 + 0.2, 1.6), polar(1.2, i * 0.785 + 0.2, 2.75), 0.09, { seg: 6 });
    // Baffle plates: the stepped wall between the round barrel and the square lattice.
    const inCut = (x, z) => Math.abs(Math.atan2(x, z)) < C + 0.02;
    for (const [x, z] of RODS) {
      const px = x * R.pitch, pz = z * R.pitch;
      if (inCut(px, pz + 0.25)) continue;
      g('struct', 0.4).box(px, 8.75, pz, 0.17, 2.4, 0.17); // guide tubes for the rods
    }

    part('core');
    const shown = CORE.filter(([x, z]) => !(x === FOLLOWED[0] && z === FOLLOWED[1]) && !(z > 0 && inCut(x, z - 1.6)));
    const assembly = (b) => {
      b.box(0, 1.9, 0, 0.2, 3.66, 0.2);
      b.box(0, -0.02, 0, 0.2, 0.1, 0.2);
      b.box(0, 3.86, 0, 0.2, 0.14, 0.2);
    };
    const core = instances('coreFuel', 'hotFuel', shown.length, assembly);
    shown.forEach(([x, z], i) => core.set(i, translate(x * R.pitch, 3.2, z * R.pitch)));

    // Rod clusters: a drive shaft, a spider and its fingers. `depth` 1 is fully in the core.
    part('controlRods');
    const visible = RODS.filter(([x, z]) => !(z > 0 && inCut(x, z - 1.6)));
    const rods = instances('controlRods', 'rotor', visible.length, (b) => {
      b.cyl([0, 3.8, 0], [0, 8.6, 0], 0.035, { seg: 6 });
      b.box(0, 3.75, 0, 0.17, 0.05, 0.03).box(0, 3.75, 0, 0.03, 0.05, 0.17);
      for (const [x, z] of [[-0.075, 0], [0.075, 0], [0, 0.075], [0, -0.075], [0.055, 0.055], [-0.055, 0.055]]) b.cyl([x, 0, z], [x, 3.75, z], 0.02, { seg: 5 });
    });
    const setRods = (depth) => visible.forEach(([x, z], i) => rods.set(i, translate(x * R.pitch, 3.35 + 3.75 * (1 - depth), z * R.pitch)));
    setRods(0.06);

    // The lid with the rod drives on it, which the polar crane lifts off for refuelling.
    part('reactorVessel');
    const head = [[0, R.flange + 1.75]];
    for (let a = 75; a >= 0; a -= 15) head.push([2.3 * Math.cos(a * DEG), R.flange + 0.35 + 1.4 * Math.sin(a * DEG)]);
    head.push([2.72, R.flange + 0.35], [2.72, R.flange + 0.02], [2.1, R.flange + 0.02], [2.1, R.flange + 0.35]);
    for (let a = 0; a <= 75; a += 15) head.push([2.1 * Math.cos(a * DEG), R.flange + 0.35 + 1.2 * Math.sin(a * DEG)]);
    head.push([0, R.flange + 1.55]);
    const lidParts = [
      instances('lid', 'casing', 1, (b) => b.lathe(head, 0, TAU, { step: 10 * DEG })),
      instances('lidStuds', 'frame', 1, (b) => { for (let i = 0; i < 36; i++) b.cyl(polar(2.52, i * 10 * DEG, R.flange + 0.3), polar(2.52, i * 10 * DEG, R.flange + 0.75), 0.07, { seg: 6 }); }, { fine: 0.4 }),
    ];
    part('crdm');
    lidParts.push(instances('rodDrives', 'struct', 1, (b) => {
      for (const [x, z] of RODS) {
        const px = x * R.pitch, pz = z * R.pitch, y = R.flange + 0.3 + 1.4 * Math.sqrt(Math.max(0, 1 - (px * px + pz * pz) / 5.3));
        b.cyl([px, y, pz], [px, 16.4, pz], 0.05, { seg: 6 });
        b.cyl([px, 13.6, pz], [px, 14.5, pz], 0.085, { seg: 6 });
      }
      b.annularSector(1.72, 1.8, 13.4, 14.7, 0, TAU, { step: 12 * DEG });
      for (let i = 0; i < 3; i++) b.cyl(polar(1.9, i * 2.094, R.flange + 0.9), polar(0.2, i * 2.094, 17.6), 0.05, { seg: 6 });
    }));
    return { setRods, lidParts };
  }

  function steamGenerator(L) {
    part('steamGen');
    const base = polar(7.5, L.sg * DEG, 0);
    const outer = [[1.7, 7.95], [1.7, 15.4], [2.2, 17.1], [2.2, 23.5]];
    for (let t = 15; t <= 75; t += 15) outer.push([2.2 * Math.cos(t * DEG), 23.5 + 1.3 * Math.sin(t * DEG)]);
    outer.push([0.42, 24.8], [0.42, 25.7]);
    const bottom = [[0, 5.6]];
    for (let t = -75; t <= 0; t += 15) bottom.push([1.7 * Math.cos(t * DEG), 7.3 + 1.7 * Math.sin(t * DEG)]);
    bottom.push([1.8, 7.35], [1.8, 7.95], [0, 7.95]);
    move(base[0], 0, base[2], () => {
      g('sg').lathe(bottom, 0, TAU, { step: 9 * DEG });
      for (const [x, z] of [[1.15, 1.15], [-1.15, 1.15], [1.15, -1.15], [-1.15, -1.15]]) g('frame').cyl([x, 0, z], [x, 6.6, z], 0.17, { seg: 8 });
      if (!L.open) {
        g('sg').lathe([...outer, [0, 25.7], [0, 7.95]], 0, TAU, { step: 9 * DEG });
        for (const [r, y] of [[1.7, 11.6], [2.2, 20.2]]) g('frame').annularSector(r, r + 0.2, y, y + 0.25, 0, TAU, { step: 12 * DEG });
        return;
      }
      // Cut open towards the viewer: the shell, then the wrapper, the tube bundle and the separators.
      const inner = outer.map(([r, y]) => [Math.max(0.3, r - 0.1), y - (y > 24 ? 0.1 : 0)]).reverse();
      at(rotY(-8 * DEG), () => {
        g('casing').lathe([...outer, ...inner], 58 * DEG, TAU - 58 * DEG, { cut0: true, cut1: true, step: 9 * DEG });
        // U-tubes: a fan of nested bends, up on the hot side and down on the cold.
        for (let row = 0; row < 9; row++) for (let k = -4; k <= 4; k++) {
          const r = 0.13 + row * 0.15, z = k * 0.17;
          if (Math.hypot(r, z) > 1.42 || z > 0.52) continue;
          const pts = [[-r, 7.95, z], [-r, 14.2, z]];
          for (let a = 150; a >= 30; a -= 30) pts.push([r * Math.cos(a * DEG), 14.2 + r * Math.sin(a * DEG), z]);
          pts.push([r, 14.2, z], [r, 7.95, z]);
          g('copper', 0.12).tube(pts, 0.045, { seg: 5, bend: 0.02 });
        }
        // What the bundle amounts to from far away, when single tubes are left out.
        for (const s of [-1, 1]) g('copper').box(s * 0.62, 11.1, -0.35, 1.0, 6.2, 1.1);
        g('copper').at(chain(translate(0, 14.2, -0.35), ALONG_Z), (b) => b.annularSector(0.12, 1.1, -0.5, 0.5, -90 * DEG, 90 * DEG, { step: 18 * DEG }));
        for (const y of [9.2, 10.5, 11.8, 13.1]) g('stainless').annularSector(0, 1.5, y, y + 0.03, 58 * DEG, TAU - 58 * DEG, { step: 12 * DEG }); // support plates
        for (const [x, z] of [[0, -0.2], [0.95, -0.55], [-0.95, -0.55], [0.1, -1.25], [0.85, 0.5], [-0.85, 0.5]]) {
          g('stainless').cyl([x, 17.4, z], [x, 20.2, z], 0.36, { seg: 14 });
          g('dark', 0.5).cyl([x, 20.2, z], [x, 20.24, z], 0.24, { seg: 12 });
        }
        g('stainless').annularSector(0, 2.0, 17.2, 17.32, 58 * DEG, TAU - 58 * DEG, { step: 12 * DEG });
        for (let i = -3; i <= 3; i++) g('vane').at(chain(translate(i * 0.42, 22, -0.4), rotY(0.5)), (b) => b.box(0, 0, 0, 0.05, 1.5, 1.5)); // dryers
        g('feedPipe').torusArc(1.75, 0.12, 16.9, 62 * DEG, TAU - 62 * DEG, { seg: 8, step: 10 * DEG }); // feedwater ring
      });
    }, L.open ? L.sg - 20 : 0);
  }

  function loops() {
    for (const L of LOOPS) {
      steamGenerator(L);
      const d = Math.sign(L.rcp - L.sg);
      part('rcp');
      const p = polar(8.6, L.rcp * DEG, 0);
      move(p[0], 0, p[2], () => {
        g('stainless').lathe([[0, 4.4], [0.7, 4.4], [1.1, 4.7], [1.3, 5.2], [1.3, 5.8], [1.1, 6.4], [0.78, 6.7], [0.78, 8.0], [0, 8.0]], 0, TAU, { step: 12 * DEG });
        g('machineBlue').lathe([[0, 8.0], [1.12, 8.0], [1.12, 8.3], [0.95, 8.42], [0.95, 11.6], [1.06, 11.7], [1.06, 12.15], [0.6, 12.45], [0, 12.45]], 0, TAU, { step: 12 * DEG, smooth: 30 });
        for (let i = 0; i < 12; i++) g('dark', 0.3).box(0.97 * Math.sin(i * 0.5236), 10, 0.97 * Math.cos(i * 0.5236), 0.05, 2.9, 0.05);
        for (let i = 0; i < 3; i++) g('frame').cyl(polar(1.25, i * 2.094 + 0.5, 0), polar(1.05, i * 2.094 + 0.5, 5), 0.14, { seg: 8 });
      });
      part('loops');
      const hot = L.open || L.sg === -45 ? 3.2 : 2.6; // the front hot legs stop at the cut
      g('pipe').tube([polar(hot, L.hot * DEG, R.nozzle), polar(6.5, (L.sg + (L.hot - L.sg) * 0.12) * DEG, R.nozzle)], 0.47, { seg: 14 });
      g('pipe').tube([polar(7.5, (L.sg + d * 7) * DEG, 6.3), polar(7.6, (L.sg + d * 8) * DEG, 3), polar(8.6, L.rcp * DEG, 3), polar(8.6, L.rcp * DEG, 4.6)], 0.5, { seg: 14, bend: 1.1 });
      g('pipe').tube([polar(7.5, L.rcp * DEG, 5.7), polar(5.6, (L.rcp + (L.cold - L.rcp) * 0.6) * DEG, R.nozzle), polar(2.6, L.cold * DEG, R.nozzle)], 0.44, { seg: 14, bend: 1.2 });
    }
    part('pressurizer');
    const pz = polar(8.8, 180 * DEG, 0);
    move(pz[0], 0, pz[2], () => {
      g('sg').lathe(capsule(1.15, 6, 19.65, 1.15, 15), 0, TAU, { step: 10 * DEG });
      g('frame').annularSector(0.95, 1.08, 0, 6.6, 0, TAU, { step: 15 * DEG });
      for (let i = 0; i < 14; i++) g('copper', 0.5).cyl(polar(0.7, i * 0.449, 5.3), polar(0.7, i * 0.449, 6.4), 0.05, { seg: 5 }); // heater ends
      g('pipe').tube([[0, 19.5, 0], [0, 20.6, 0], [2.4, 20.6, 0], [2.4, 15, 0]], 0.14, { seg: 8, bend: 0.5 });
      for (const x of [0.9, 1.6]) g('machine').cyl([x, 20.6, 0], [x, 21.5, 0], 0.2, { seg: 10 }); // relief and safety valves
    });
    g('pipe').tube([polar(8.8, 180 * DEG, 6.2), polar(8.8, 180 * DEG, 4.9), polar(6.2, 152 * DEG, 4.9), polar(5.4, 146 * DEG, 6.2)], 0.18, { seg: 10, bend: 0.6 });

    part('accumulator');
    for (const a of [38, -38, 58, -58]) {
      const p = polar(15.1, a * DEG, 0);
      move(p[0], 0, p[2], () => {
        g('tank').lathe(capsule(1.45, 1.15, 8.45, 1.45, 15), 0, TAU, { step: 10 * DEG });
        g('frame').annularSector(1.2, 1.3, 0, 1.9, 0, TAU, { step: 15 * DEG });
        for (const y of [2.65, 6.85]) g('frame', 0.2).annularSector(1.45, 1.49, y, y + 0.09, 0, TAU, { step: 15 * DEG });
      });
    }

    // Main steam: from the top of each generator, round the wall and out on the turbine side.
    part('steamLine');
    LOOPS.forEach((L, i) => {
      const out = [84, 78, 96, 102][i] * DEG, from = L.sg * DEG, to = L.sg > 0 ? out : out - TAU, y = 27 + (L.sg < 0 ? 0.95 : 0);
      const pts = [polar(7.5, from, 25.5), polar(7.5, from, y)];
      const n = Math.max(2, Math.ceil(Math.abs(to - from) / (14 * DEG)));
      for (let k = 1; k <= n; k++) pts.push(polar(11.2, from + ((to - from) * k) / n, y));
      const z = [-1, -3.4, 1.4, 3.8][i] * -1.5, end = [21.4, 9, z];
      pts.push(polar(11.2, out, 9), end);
      kit.route('steam', pts, 0.4);
      g('steamPipe').tube(pts, 0.4, { seg: 10, bend: 0.8 });
      g('hatch').cyl([19.0, 9, z], [20.7, 9, z], 0.75, { seg: 16 });
    });
    part('feedLine');
    LOOPS.forEach((L, i) => {
      const out = [84, 78, 96, 102][i] * DEG, from = L.sg * DEG, to = L.sg > 0 ? out : out - TAU, z = [-1, -3.4, 1.4, 3.8][i] * -1.5;
      const pts = [polar(9.65, from, 18.9)], n = Math.max(2, Math.ceil(Math.abs(to - from) / (14 * DEG)));
      for (let k = 0; k <= n; k++) pts.push(polar(11.4, from + ((to - from) * k) / n, 19.6 + (L.sg < 0 ? 0.6 : 0)));
      pts.push(polar(11.4, out, 4.6), [21.4, 4.6, z]);
      kit.route('feed', pts, 0.24);
      g('feedPipe').tube(pts, 0.24, { seg: 8, bend: 0.5 });
      g('hatch').cyl([19.0, 4.6, z], [20.7, 4.6, z], 0.5, { seg: 14 });
    });
  }

  function refuelling() {
    // A bridge that spans the cavity and the canal, with its mast. The sequence moves it.
    part('refuelMachine');
    const bridge = [
      instances('refuelBridge', 'crane', 1, (b) => {
        for (const x of [-0.55, 0.55]) b.box(x, R.deck1 + 1.9, 0, 0.35, 0.5, 5.8);
        for (const x of [-0.55, 0.55]) for (const z of [-2.6, 2.6]) b.box(x, R.deck1 + 0.9, z, 0.28, 1.6, 0.35);
        for (const z of [-2.6, 2.6]) b.box(0, R.deck1 + 0.25, z, 1.8, 0.3, 0.4);
      }),
      instances('refuelTrolley', 'machine', 1, (b) => {
        b.box(0, R.deck1 + 2.45, 0, 1.5, 0.5, 1.2).box(0.2, R.deck1 + 3, 0.2, 0.8, 0.7, 0.6);
        b.cyl([0, R.deck1 - 2.1, 0], [0, R.deck1 + 4.4, 0], 0.22, { seg: 12 });
      }),
    ];
    const mast = instances('refuelMast', 'stainless', 1, (b) => { b.cyl([0, 0, 0], [0, 6, 0], 0.15, { seg: 10 }); b.box(0, 0, 0, 0.24, 0.3, 0.24); });
    const place = (x, z, grip) => { // where the mast stands, and the height of its gripper
      bridge[0].set(0, translate(x, 0, 0));
      bridge[1].set(0, translate(x, 0, z));
      mast.set(0, translate(x, grip, z));
    };
    place(-8.4, 0, 15.4);

    part('cavity');
    const pool = instances('cavityWater', 'poolWater', 2, (b) => b.box(0, 0.5, 0, 1, 1, 1));
    const setLevel = (y) => { // height of the water's surface; below the floor of each basin there is none
      const box = (floor, x, z, w, d) => (y > floor ? chain(translate(x, floor, z), scale(w, y - floor, d)) : translate(0, -90, 0));
      pool.set(0, box(10.95, 0, 0.35, 7.4, 6.6));
      pool.set(1, box(7.42, -7.85, 0.02, 8.0, 2.52));
    };
    setLevel(0);

    // The polar crane's trolley and hook, which carry the lid.
    part('polarCrane');
    const trolley = instances('craneTrolley', 'crane', 1, (b) => { b.box(0, 37, 0, 3.2, 0.62, 3.9); b.cyl([-1.1, 37.7, 0], [1.1, 37.7, 0], 0.42, { seg: 14 }); });
    const hook = instances('craneHook', 'dark', 1, (b) => { for (const z of [0.22, -0.22]) b.cyl([0, 0, z], [0, 1, z], 0.04, { seg: 5 }); });
    const block = instances('craneBlock', 'crane', 1, (b) => { b.box(0, 0.5, 0, 0.8, 0.9, 0.8); b.cyl([0, -0.3, 0], [0, 0.1, 0], 0.12, { seg: 8 }); });
    const setHook = (x, y) => {
      trolley.set(0, translate(x, 0, 0));
      block.set(0, translate(x, y, 0));
      hook.set(0, chain(translate(x, y + 0.9, 0), scale(1, 36.6 - y, 1)));
    };
    setHook(5, 29);
    return { place, setLevel, setHook };
  }

  const moves = {};
  return {
    moves,
    steps: [
      ['Containment', () => { shells(); interior(); deck(); }],
      ['Reactor and coolant loops', () => { Object.assign(moves, vesselAndCore()); loops(); Object.assign(moves, refuelling()); person(6.8, R.deck1, -2, 60); person(-10.4, R.deck1, -4.6, 20); }],
    ],
  };
}

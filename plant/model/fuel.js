// The fuel handling end of the auxiliary building: the spent fuel pool and its
// racks, the canal where fuel arrives from the containment, and the cranes.
// The pool's front wall is cut away, so its water stands open to the viewer.

import { DEG, TAU, chain, translate, rotX, rotZ, scale, capsule } from './kit.js';
import { A } from './auxiliary.js';

export const F = {
  hall: 17.6, roof: 34, water: 17, sill: 9.8, // hall floor, roof, the water's surface, and the foot of the gateway between canal and pool
  pool: { x0: -44, x1: -29.4, z0: -9, z1: 3, floor: 5.5 },
  canal: { x0: -28.6, x1: -24.5, z0: -2.2, z1: 1.8, floor: 7.2 },
  pit: { x0: -49.2, x1: -45, z0: -3, z1: 3, floor: 5.5 },
  tube: { y: 8.5, z: 0 }, // the axis of the transfer tube
  cell: 0.29, rows: 4, cols: 6, // of the racks: cells across, and racks front to back and side to side
  slot: [-34.62, 2.66], // the empty cell that the refuelling sequence fills
};

export function buildFuel(kit) {
  const { part, g, at, move, block, rail, exchanger, pumpSet, person, instances, lamp, ladder } = kit;
  const { x1: xr, z0: zb, fuelX: xl } = A, { pool: P, canal: C, pit: K } = F;

  function hall() {
    part('auxBuilding');
    // Floor of the hall behind the pool, and the solid concrete round the water.
    block('concrete', xl, xr, 5, F.hall, P.z0 - 1.8, P.z0 - 0.05);
    block('concrete', xl, xr, F.hall - 0.8, F.hall, zb, P.z0 - 1.8);
    block('concrete', xl - 0.25, K.x0 - 0.05, 5, F.hall, P.z0, 3.4, 'Z');
    block('concrete', K.x0, K.x1, 5, F.hall, P.z0, K.z0 - 0.05);
    block('concrete', K.x1 + 0.05, P.x0 - 0.05, 5, F.hall, P.z0, 3.4, 'Z');
    block('concrete', P.x1 + 0.05, C.x0 - 0.05, 5, F.hall, P.z0, -1.0);
    block('concrete', P.x1 + 0.05, C.x0 - 0.05, 5, F.sill, -1.0, 3.4, 'Z'); // below the gate between the canal and the pool
    block('concrete', P.x1 + 0.05, C.x0 - 0.05, F.sill, F.hall, 0.6, 3.4, 'Z');
    block('concrete', C.x0, xr, 5, F.hall, P.z0, C.z0 - 0.05);
    block('concrete', C.x0, C.x1 + 0.05, 5, C.floor - 0.05, C.z0, 3.4, 'Z');
    block('concrete', C.x1 + 0.05, xr, 5, F.tube.y - 0.4, P.z0, 3.4, 'Z');
    block('concrete', C.x1 + 0.05, xr, F.tube.y + 0.4, F.hall, P.z0, 3.4, 'Z');
    block('concrete', xl, P.x1, 5, P.floor - 0.05, P.z0, 3.4, 'Z');
    // Walls and roof.
    block('siding', xl - 0.4, xl, A.roof + 0.7, F.roof, zb, 3, 'Z');
    block('concrete', xr - 0.6, xr, F.hall, 26, zb, 3, 'Z');
    block('siding', xr - 0.5, xr, 26, F.roof, zb, 3, 'Z');
    block('siding', xl, xr, F.hall, F.roof, zb - 0.5, zb);
    block('concrete', xl - 0.25, xl + 0.25, F.hall, A.roof, zb, 3, 'Z');
    block('roofing', xl - 0.6, xr + 0.3, F.roof, F.roof + 0.6, zb - 0.6, -6, 'Z');
    for (let z = -23; z < 0; z += 5.4) g('struct').box((xl + xr) / 2, F.roof - 0.45, z, xr - xl - 1, 0.7, 0.35);
    for (const x of [-46, -38, -30]) lamp(x, F.roof - 0.9, -12, 3);
    move(0, F.hall, 0, () => {
      rail([[-44.2, -9.3], [-29.2, -9.3]], 0);
      rail([[-49.5, 3.2], [-49.5, -3.4], [-44.6, -3.4]], 0);
      rail([[-28.9, -2.6], [-24.8, -2.6]], 0);
    });
    g('door').box(-26.5, F.hall + 1.6, zb + 0.1, 2.6, 3.2, 0.14);
  }

  function water() {
    part('fuelPool');
    const lining = (Q, y1) => { // stainless lining: floor, back and two sides
      block('poolWall', Q.x0 - 0.05, Q.x1 + 0.05, Q.floor - 0.05, Q.floor, Q.z0, Q.z1 + 0.3, 'Z');
      block('poolWall', Q.x0 - 0.05, Q.x1 + 0.05, Q.floor, y1, Q.z0 - 0.05, Q.z0);
      block('poolWall', Q.x0 - 0.05, Q.x0, Q.floor, y1, Q.z0, Q.z1 + 0.3, 'Z');
      return [Q.x1, y1, Q];
    };
    lining(P, F.hall);
    block('poolWall', P.x1, P.x1 + 0.05, P.floor, F.sill, P.z0, P.z1 + 0.3, 'Z');
    block('poolWall', P.x1, P.x1 + 0.05, F.sill, F.hall, P.z0, -1.0);
    block('poolWall', P.x1, P.x1 + 0.05, F.sill, F.hall, 0.6, P.z1 + 0.3, 'Z');
    lining(K, F.hall);
    block('poolWall', K.x1, K.x1 + 0.05, K.floor, F.hall, K.z0, K.z1 + 0.3, 'Z');
    lining(C, F.hall);
    block('poolWater', P.x0 + 0.01, P.x1 - 0.01, P.floor, F.water, P.z0 + 0.01, P.z1);
    block('poolWater', K.x0 + 0.01, K.x1 - 0.01, K.floor, F.water, K.z0 + 0.01, K.z1);
    block('poolWater', C.x0 + 0.01, C.x1 - 0.01, C.floor, F.water, C.z0 + 0.01, C.z1);
    block('poolWater', P.x1, C.x0, F.sill, F.water, -1, 0.6);
    // The gate that can shut the pool off from the canal, hung up beside its opening.
    g('stainless').box(-29, F.hall + 0.4, -1.6, 0.25, 0.8, 0.9);
    g('stainless').box(-29, F.water - 2.1, -1.35, 0.12, 5, 0.4);
    // Lights under water, along the back wall.
    for (let x = P.x0 + 1.5; x < P.x1; x += 2.9) g('lampWarm', 0.5).box(x, 12.2, P.z0 + 0.12, 0.5, 0.18, 0.1);

    part('transferTube');
    g('stainless').at(translate(0, F.tube.y, F.tube.z), (b) => {
      b.at(rotZ(-90 * DEG), (t) => {
        t.lathe([[0.36, -24.6], [0.42, -24.6], [0.42, -12.05], [0.36, -12.05]], 0, TAU, { step: 15 * DEG });
        for (const y of [-24.55, -18.3, -12.2]) t.annularSector(0.42, 0.62, y - 0.06, y + 0.06, 0, TAU, { step: 15 * DEG });
      });
    });
    for (const z of [-0.32, 0.32]) g('steel', 0.5).box(-18.6, F.tube.y - 0.62, F.tube.z + z, 19, 0.09, 0.1); // the track of its car
    move(-25.1, F.tube.y, F.tube.z, () => { g('machine').box(0, 1.0, 0, 0.3, 1.5, 1.0); g('rotor', 0.4).cyl([0, 1.7, 0], [0, 8, 0], 0.05, { seg: 6 }); }); // gate valve and its long stem
    for (const z of [-1.35, 0.95]) g('frame').box(-26.6, F.tube.y - 0.2, z, 2.4, 1.1, 0.12); // frame that tips the fuel upright
  }

  function racks() {
    part('fuelRacks');
    const n = 8, w = n * F.cell + 0.08, y0 = P.floor + 0.12, h = 4.35;
    const spots = [], tops = [], shown = [];
    for (let r = 0; r < F.rows; r++) for (let c = 0; c < F.cols; c++) {
      const cx = P.x0 + 0.42 + (c + 0.5) * w, cz = P.z1 - 0.2 - (r + 0.5) * w;
      if (cx + w / 2 > P.x1) continue;
      spots.push([cx, cz]);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = cx + (i - (n - 1) / 2) * F.cell, z = cz + (j - (n - 1) / 2) * F.cell;
        const front = r === 0 && j === n - 1;
        if (front) { F.slots.push([x, z]); shown.push([x, z]); } else if ((i * 7 + j * 3 + c * 5 + r) % 9) tops.push([x, z]);
      }
    }
    // Each rack is cut open in front, so its first row of cells can be seen from the side.
    const rack = instances('fuelRack', 'rack', spots.length, (b) => {
      b.box(0, 0.06, 0, w - 0.06, 0.12, w - 0.06);
      b.box(0, h / 2, -0.17, w - 0.06, h, w - 0.4);
      for (let i = 0; i <= n; i++) b.box((i - n / 2) * F.cell, h / 2, w / 2 - 0.19, 0.025, h, 0.32);
      for (const y of [0.9, 2.2, 3.5, h - 0.05]) b.box(0, y, w / 2 - 0.05, w - 0.06, 0.07, 0.03);
    });
    spots.forEach(([x, z], i) => rack.set(i, translate(x, y0, z)));
    const cap = instances('fuelTops', 'fuel', tops.length, (b) => b.box(0, 0, 0, 0.2, 0.16, 0.2), { fine: 0.25 });
    tops.forEach(([x, z], i) => cap.set(i, translate(x, y0 + h + 0.05, z)));
    // The nearest empty cell to the chosen place is kept free for the refuelling sequence.
    let best = 0;
    shown.forEach(([x, z], i) => { if (Math.hypot(x - F.slot[0], z - F.slot[1]) < Math.hypot(shown[best][0] - F.slot[0], shown[best][1] - F.slot[1])) best = i; });
    F.slot = shown[best];
    F.slotFloor = y0 + 0.14;
    const stored = shown.filter((_, i) => i !== best && i % 7 !== 3);
    const spent = instances('spentFuel', 'fuel', stored.length, (b) => { b.box(0, 1.98, 0, 0.2, 3.8, 0.2); b.box(0, 3.98, 0, 0.2, 0.14, 0.2); });
    stored.forEach(([x, z], i) => spent.set(i, translate(x, F.slotFloor, z)));
  }

  function machines() {
    part('poolBridge');
    const y = F.hall;
    g('struct').box((K.x1 + C.x0) / 2, y - 0.2, 3.5, C.x0 - K.x1 + 1, 0.4, 0.3); // beam that stands in for the pool's cut-away edge
    for (const z of [P.z0 - 0.5, 3.5]) g('steel').box((P.x0 + C.x1) / 2 - 0.25, y + 0.06, z, C.x1 - P.x0 + 0.9, 0.12, 0.12);
    const bridge = instances('poolBridge', 'crane', 1, (b) => {
      for (const x of [-0.85, 0.85]) b.box(x, y + 0.7, -2.95, 0.22, 0.5, 13.2);
      b.box(0, y + 0.98, -2.95, 1.6, 0.06, 13.2);
      for (const z of [P.z0 - 0.5, 3.5]) b.box(0, y + 0.28, z, 2.2, 0.32, 0.36);
      for (const x of [-0.8, 0.8]) for (let z = -9.4; z <= 3.6; z += 1.625) b.cyl([x, y + 1, z], [x, y + 2.05, z], 0.03, { seg: 4 });
      for (const x of [-0.8, 0.8]) for (const h of [1.5, 2.05]) b.cyl([x, y + h, -9.4], [x, y + h, 3.6], 0.025, { seg: 4 });
      for (const z of [-9.2, 3.4]) for (const x of [-0.8, 0.8]) b.box(x, y + 2.6, z, 0.16, 3.4, 0.16);
      b.box(0, y + 4.3, -2.9, 0.3, 0.34, 13);
    });
    const hoist = instances('poolHoist', 'machine', 1, (b) => { b.box(0, y + 3.85, 0, 0.7, 0.6, 0.9); });
    const tool = instances('poolTool', 'stainless', 1, (b) => { b.cyl([0, 0, 0], [0, 9.4, 0], 0.07, { seg: 8 }); b.box(0, 0.05, 0, 0.24, 0.3, 0.24); b.cyl([0, 9.4, 0], [0, 12, 0], 0.02, { seg: 4 }); });
    const setBridge = (x, z, grip) => { bridge.set(0, translate(x, 0, 0)); hoist.set(0, translate(x, 0, z)); tool.set(0, translate(x, grip, z)); };
    setBridge(-40.4, -3, 10.9);

    part('newFuel');
    move(-41, F.hall, -20.4, () => { // new assemblies standing in an open rack
      for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) if ((i * 5 + j) % 11 !== 4) g('fuel').box(i * 0.75 - 3.4, 2.1, j * 0.75 - 1.1, 0.2, 4, 0.2);
      for (const h of [0.1, 1.4, 2.8, 4]) for (let i = 0; i <= 10; i++) g('steel', 0.5).box(i * 0.75 - 3.775, h, 0, 0.07, 0.08, 3.1);
      for (const h of [0.1, 1.4, 2.8, 4]) for (let j = 0; j <= 4; j++) g('steel', 0.5).box(0, h, j * 0.75 - 1.5, 7.6, 0.08, 0.07);
      for (const x of [-3.8, 0, 3.8]) for (const z of [-1.55, 1.55]) g('frame').box(x, 2.1, z, 0.14, 4.2, 0.14);
    });

    part('caskCrane');
    for (const x of [xl + 0.75, xr - 1.1]) g('struct').box(x, 28.4, (zb + 3) / 2, 0.8, 1, 3 - zb);
    move(0, 0, 0.4, () => {
      for (const z of [-1.5, 1.5]) g('crane').box((xl + xr) / 2, 29.9, z, xr - xl - 1.2, 1.5, 0.55);
      for (const x of [xl + 0.9, xr - 1.2]) g('crane').box(x, 29.2, 0, 0.8, 0.5, 4.2);
      g('crane').box(-47.1, 31, 0, 3, 0.8, 3.4);
      g('dark').cyl([-48, 31.7, 0], [-46.2, 31.7, 0], 0.5, { seg: 14 });
      g('crane').box(xr - 4, 28.4, 2.2, 1.8, 2.2, 1.6); // the operator's cab
    });

    const ropes = instances('caskRopes', 'dark', 1, (b) => { for (const z of [-0.25, 0.25]) b.cyl([0, 0, z], [0, 1, z], 0.045, { seg: 5 }); });
    const hook = instances('caskHook', 'crane', 1, (b) => { b.box(0, 0, 0, 1, 1, 0.9); b.box(0, -0.7, 0, 0.35, 0.6, 0.35); });
    const yoke = instances('caskYoke', 'steel', 1, (b) => { b.box(0, 0, 0, 3.1, 0.34, 0.4); for (const x of [-1.42, 1.42]) b.box(x, -0.9, 0, 0.14, 1.9, 0.4); });

    part('transferCask');
    const cask = instances('transferCask', 'casing', 1, (b) => b.lathe([[0, 0], [1.25, 0], [1.25, 5.1], [0.92, 5.1], [0.92, 5.0], [0, 5.0]], 0, TAU, { step: 10 * DEG }));
    const bands = instances('caskBands', 'frame', 1, (b) => {
      for (const h of [0.5, 2.5, 4.6]) b.annularSector(1.25, 1.34, h, h + 0.16, 0, TAU, { step: 15 * DEG });
      for (const s of [-1, 1]) b.cyl([s * 1.2, 4.1, 0], [s * 1.5, 4.1, 0], 0.16, { seg: 10 });
    });
    /** Height of the cask's foot, and of the crane's hook; lifted together once the hook is down on it. */
    const setCask = (foot, hookY) => {
      cask.set(0, translate(-47.1, foot, 0.2)); bands.set(0, translate(-47.1, foot, 0.2));
      yoke.set(0, translate(-47.1, hookY - 1, 0.4)); hook.set(0, translate(-47.1, hookY, 0.4));
      ropes.set(0, chain(translate(-47.1, hookY + 0.4, 0.4), scale(1, 30.6 - hookY, 1)));
    };
    setCask(K.floor, 22.4);

    part('poolCooling');
    move(0, 5, 0, () => {
      move(-47, 0, 9.4, () => pumpSet('machineBlue', 0.6));
      move(-43.4, 0, 9.4, () => pumpSet('machineBlue', 0.6));
      move(-37.4, 1.05, 9.8, () => exchanger('sg', 0.5, 5, { saddles: 0.45, nozzle: 'coolPipe' }));
      move(-31.4, 1.05, 9.8, () => exchanger('sg', 0.5, 5, { saddles: 0.45, nozzle: 'coolPipe' }));
      g('pipe').tube([[-46.7, 1.5, 9.4], [-46.7, 2.1, 9.4], [-40.4, 2.1, 9.4], [-40.4, 1.05, 9.8], [-39.8, 1.05, 9.8]], 0.13, { seg: 8, bend: 0.3 });
      g('pipe').tube([[-28.9, 1.05, 9.8], [-27, 1.05, 9.8], [-27, 1.05, 4.4], [-27, 12.6, 4.4], [-30.2, 12.6, 4.4], [-30.2, 12.6, 2.4], [-30.2, 9.6, 2.4]], 0.13, { seg: 8, bend: 0.35 });
      g('pipe').tube([[-49, 1, 10.4], [-49, 1, 4.6], [-44.4, 1, 4.6], [-44.4, 10.8, 4.6], [-43.4, 10.8, 4.6], [-43.4, 10.8, 2.4]], 0.13, { seg: 8, bend: 0.35 });
      move(-34.4, 0, 6.6, () => kit.tank('stainless', 0.45, 1.5, { legs: 0.5, cap: 0.25, bands: false }));
    });
    person(-36, F.hall, -10.6, 170);
    person(-31.8, F.hall, -12, 200);
    person(-41.4, 5, 7.4, 40);
    person(-45.4, F.hall, -5.6, 90);
    return { setBridge, setCask };
  }

  function followed() {
    // One assembly that travels from the core to the rack, and the car that takes it through the wall.
    part('core');
    const load = instances('followedFuel', 'hotFuel', 1, (b) => { b.box(0, 1.9, 0, 0.2, 3.66, 0.2); b.box(0, -0.02, 0, 0.2, 0.1, 0.2); b.box(0, 3.86, 0, 0.2, 0.14, 0.2); });
    part('transferTube');
    const car = instances('fuelCar', 'frame', 1, (b) => { b.box(0, -0.42, 0, 4.3, 0.12, 0.5); for (const x of [-1.8, 1.8]) for (const z of [-0.26, 0.26]) b.cyl([x, -0.5, z - 0.04], [x, -0.5, z + 0.04], 0.1, { seg: 8 }); });
    const basket = instances('fuelBasket', 'steel', 1, (b) => { for (const x of [-0.15, 0.15]) for (const z of [-0.15, 0.15]) b.box(x, 2, z, 0.04, 4.1, 0.04); for (const h of [0.05, 1.4, 2.7, 4]) for (const s of [-0.15, 0.15]) b.box(0, h, s, 0.34, 0.05, 0.03).box(s, h, 0, 0.03, 0.05, 0.34); });
    return {
      /** Foot of the assembly, and its tilt from upright towards -X in radians. */
      setFuel: (x, y, z, tilt = 0) => load.set(0, chain(translate(x, y, z), rotZ(tilt))),
      /** Middle of the car; and where the basket on it hinges, with its tilt: 90 degrees lies flat. */
      setCar(x, hingeX = x + 2, hingeY = F.tube.y, tilt = 90 * DEG) {
        car.set(0, translate(x, F.tube.y, F.tube.z));
        basket.set(0, chain(translate(hingeX, hingeY, F.tube.z), rotZ(tilt)));
      },
    };
  }

  F.slots = [];
  const moves = {};
  return { moves, steps: [['Fuel handling', () => { hall(); water(); racks(); Object.assign(moves, machines(), followed()); moves.setFuel(-26.6, -60, 0); moves.setCar(-26.6); }]] };
}

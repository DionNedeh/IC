// The auxiliary building: pumps, tanks and heat exchangers that look after the
// reactor's water, stand by for an accident, and deal with waste and air. Its
// front wall is cut away, and one bay of rooms shows on each of five levels.

import { DEG, TAU, chain, translate, rotY, rotZ, ALONG_X, ALONG_Z, capsule } from './kit.js';

export const A = {
  x0: -76, x1: -24, z0: -26, z1: 12, back: -4, // the rooms run from `back` to the cut at z1
  floors: [-12, -4, 5, 14, 22], roof: 30, // of the left-hand part; the fuel hall takes the right of the top three
  fuelX: -50,
};

export function buildAuxiliary(kit) {
  const { route, part, g, at, move, block, rail, tank, exchanger, standingExchanger, pumpSet, standingPump, valve, cabinets, person, lamp, stairs, ladder } = kit;
  const { x0, x1, z0, z1, back } = A, zm = 6;

  function building() {
    part('auxBuilding');
    const slab = (y, a, b) => block('concrete', a, b, y - 0.6, y, z0, z1, 'Z');
    block('concrete', x0 - 1, x1 + 0.4, -14.1, -12, z0, z1, 'Z'); // base slab
    slab(-4, x0, x1);
    slab(5, x0, x1);
    slab(14, x0, A.fuelX);
    slab(22, x0, A.fuelX);
    block('roofing', x0 - 0.6, A.fuelX, A.roof, A.roof + 0.7, z0 - 0.6, z1 - 6, 'Z');
    block('concrete', x0 - 0.6, A.fuelX, A.roof + 0.7, A.roof + 1.5, z0 - 0.6, z0, '');
    block('concrete', x0 - 0.6, x0, A.roof, A.roof + 1.5, z0, z1 - 6, 'Z');
    // Outer walls, and the wall behind the rooms.
    block('concrete', x0 - 0.8, x0, -12, A.roof, z0, z1, 'Z');
    block('concrete', x0 - 0.8, x1, -12, A.roof, z0 - 0.8, z0);
    block('concrete', x1 - 0.5, x1, -12, 5, back, z1, 'Z');
    for (const [y0, y1, a, b] of [[-12, -4.6, x0, x1], [-4, 4.4, x0, x1], [5, 13.4, x0, A.fuelX], [14, 21.4, x0, A.fuelX], [22, 30, x0, A.fuelX]]) block('roomWall', a, b, y0, y1, back - 0.5, back);
    // Walls between the rooms.
    const walls = [[-12, -4.6, [-63, -50, -37]], [-4, 4.4, [-63.5, -51, -39]], [5, 13.4, [-64.6, -58.4, A.fuelX]], [14, 21.4, [-66.8, -57.4, A.fuelX]], [22, 30, [-59, A.fuelX]]];
    for (const [y0, y1, xs] of walls) for (const x of xs) block('concrete', x - 0.25, x + 0.25, y0, y1, back, z1, 'Z');
    for (const [y0, y1, xs] of walls) for (const x of [x0, ...xs.filter((v) => v > x0 && v !== A.fuelX)]) {
      // A steel door in the back wall of each room, a cable tray and a light.
      g('door').box(x + 2, y0 + 1.1, back + 0.05, 1.05, 2.2, 0.1);
      g('frame', 0.3).box(x + 2, y0 + 1.15, back + 0.02, 1.25, 2.35, 0.08);
      g('lampGreen', 0.2).box(x + 2, y0 + 2.5, back + 0.08, 0.4, 0.16, 0.06);
    }
    for (const [y, a, b] of [[-5.4, x0, x1 - 1], [3.6, x0, x1 - 1], [12.6, x0, A.fuelX], [20.6, x0, A.fuelX], [29.2, x0, A.fuelX]]) {
      for (const [dy, z] of [[0, back + 0.5], [-0.45, back + 0.5]]) g('steel', 0.4).box((a + b) / 2, y + dy, z, b - a - 0.4, 0.12, 0.55);
      for (let x = a + 3; x < b - 1; x += 6.5) lamp(x, y + 0.55, 5.5);
    }
    move(x0 + 0.6, 0, 9.4, () => ladder(0, 0, 5, 14, 90));
    for (const [x, y, w] of [[-72, 31.2, 4], [-64, 31.2, 3]]) g('duct').box(x, y + 0.4, -16, w, 1.6, 3); // plant on the roof
    
  }

  function lowest() {
    move(0, -12, 0, () => {
      part('sprayPump');
      for (const x of [-72.4, -67]) {
        move(x, 0, zm, () => standingPump('machine', 0.95, 4.6));
        g('boratePipe').tube([[x + 2, 0.83, zm], [x + 2.7, 0.83, zm], [x + 2.7, 6.2, zm - 5], [x + 2.7, 6.2, back + 1]], 0.26, { seg: 10, bend: 0.6 });
        g('boratePipe').tube([[x - 2, 0.83, zm], [x - 2.4, 0.83, zm], [x - 2.4, 0.83, back + 0.2]], 0.32, { seg: 10, bend: 0.5 });
      }
      move(-64.8, 6.2, back + 1, () => valve(0.26));
      part('rhrPump');
      for (const x of [-59.8, -53.6]) {
        move(x, 0, zm, () => standingPump('machineBlue', 0.85, 4.2));
        g('pipe').tube([[x + 1.8, 0.76, zm], [x + 2.4, 0.76, zm], [x + 2.4, 5.4, zm - 1], [x + 2.4, 5.4, back + 1.6], [-44, 5.4, back + 1.6]], 0.28, { seg: 10, bend: 0.6 });
        g('pipe').tube([[x - 1.8, 0.76, zm], [x - 2.2, 0.76, zm], [x - 2.2, 0.76, back + 0.2]], 0.34, { seg: 10, bend: 0.5 });
        move(x - 2.2, 0.76, 0.6, () => valve(0.3), 90);
      }
      part('rhrHx');
      for (const x of [-46.8, -41.2]) {
        move(x, 0, zm, () => standingExchanger('sg', 0.82, 5.4));
        g('coolPipe').tube([[x + 1.2, 2.8, zm], [x + 2, 2.8, zm], [x + 2, 2.8, back + 1], [x + 2, 7.2, back + 1]], 0.24, { seg: 10, bend: 0.6 });
        g('coolPipe').tube([[x + 1.2, 5.2, zm], [x + 1.5, 5.2, zm], [x + 1.5, 5.2, back + 2.2], [x + 1.5, 7.2, back + 2.2]], 0.24, { seg: 10, bend: 0.6 });
      }
      part('siPump');
      for (const z of [1.2, 7]) move(-31.4, 0, z, () => {
        const p = pumpSet('machine', 0.95, { stages: 8 });
        g('boratePipe').tube([[p.discharge[0], p.discharge[1], 0], [p.discharge[0], 5.6, 0], [6.4, 5.6, 0]], 0.13, { seg: 8, bend: 0.4 });
        g('pipe').tube([p.suction, [p.suction[0], p.suction[1], 1.6], [5.6, p.suction[1], 1.6], [5.6, 3.4, 1.6], [6.4, 3.4, 1.6]], 0.2, { seg: 8, bend: 0.4 });
      });
      person(-62, 0, 9, -30);
      person(-38.6, 0, 9.6, 50);
    });
    // The lines that these pumps push water through, into the containment.
    part('sprayPump');
    g('boratePipe').tube(route('spray', [[-73, -5.8, back + 1], [-26, -5.8, back + 1], [-26, 2, back + 1], [-19.4, 2, back + 1]], 0.22), 0.22, { seg: 10, bend: 0.8 });
    part('rhrPump');
    g('pipe').tube(route('rhr', [[-44, -6.6, back + 1.6], [-27.4, -6.6, back + 1.6], [-27.4, 1, back + 1.6], [-19.2, 1, back + 1.6]], 0.28), 0.28, { seg: 10, bend: 0.8 });
    part('siPump');
    g('boratePipe').tube(route('injection', [[-25, -6.4, 1.2], [-25, 0, 1.2], [-19.1, 0.2, 1.2]], 0.13), 0.13, { seg: 8, bend: 0.5 });
  }

  function second() {
    move(0, -4, 0, () => {
      part('ccwPump');
      for (const z of [-0.6, 3.8, 8.2]) move(-70, 0, z, () => {
        const p = pumpSet('machineBlue', 0.95, { stages: 1 });
        g('coolPipe').tube([p.discharge, [p.discharge[0], 5.6, 0], [6.8, 5.6, 0]], 0.28, { seg: 12, bend: 0.6 });
        g('coolPipe').cyl(p.suction, [p.suction[0], p.suction[1], 1.7], 0.3, { seg: 12 });
      });
      g('coolPipe').tube([[-63.2, 5.6, -0.6], [-63.2, 5.6, 9]], 0.4, { seg: 14 });
      part('ccwHx');
      for (const z of [0, 6.2]) move(-57.2, 2.1, z, () => {
        exchanger('sg', 1.15, 9.6, { saddles: 0.9, nozzle: 'coolPipe' });
        g('coolPipe').tube([[-2.69, 1.7, 0], [-2.69, 3.5, 0], [-6, 3.5, 0]], 0.3, { seg: 12, bend: 0.6 });
        g('feedPipe').tube([[4.9, 0, 0], [5.4, 0, 0], [5.4, 0, -2.2]], 0.34, { seg: 12, bend: 0.4 });
      });
      part('chargingPump');
      for (const [x, z, st] of [[-45, -0.4, 9], [-45, 4.2, 9], [-45, 8.8, 3]]) move(x, 0, z, () => {
        const p = pumpSet('machine', 0.85, { stages: st });
        g('boratePipe').tube([p.discharge, [p.discharge[0], 4.8, 0], [4.8, 4.8, 0], [4.8, 4.8, -0.8]], 0.1, { seg: 8, bend: 0.4 });
      });
      g('boratePipe').tube([[-40.2, 4.8, 8.2], [-40.2, 4.8, back + 0.6], [-40.2, 6.6, back + 0.6], [-28.6, 6.6, back + 0.6], [-19.3, 6.6, back + 0.6]], 0.12, { seg: 8, bend: 0.5 });
      part('afwMotor');
      for (const z of [-1, 3.4]) move(-34.6, 0, z, () => {
        const p = pumpSet('machineBlue', 0.85, { stages: 6 });
        g('feedPipe').tube([p.discharge, [p.discharge[0], 5, 0], [6.2, 5, 0]], 0.13, { seg: 8, bend: 0.4 });
      });
      part('afwTurbine');
      move(-34.4, 0, 8.4, () => {
        const p = pumpSet('machineBlue', 1, { stages: 7, driver: 'steam' });
        // A small steam turbine in place of the motor, with its throttle valve and exhaust.
        at(chain(translate(-1.9, 1.2, 0), ALONG_X), () => g('casing').lathe([[0, -0.7], [0.4, -0.7], [0.5, -0.45], [0.95, -0.4], [0.95, 0.35], [0.5, 0.45], [0.4, 0.7], [0, 0.7]], 0, TAU, { step: 18 * DEG }));
        g('steamPipe').tube([[-2, 1.8, 0], [-2, 3.2, 0], [-3.4, 3.2, 0], [-3.4, 5.6, 0], [-3.4, 5.6, -6]], 0.16, { seg: 10, bend: 0.4 });
        move(-2.6, 3.2, 0, () => valve(0.16, { mat: 'crane' }));
        g('steamPipe').tube([[-1.4, 1.7, -0.3], [-1.4, 4.4, -0.3], [-1.4, 4.4, -4.4]], 0.26, { seg: 12, bend: 0.5 });
        g('frame').box(-1.9, 0.75, 0, 1.2, 0.7, 1.1);
        g('feedPipe').tube([p.discharge, [p.discharge[0], 5, 0], [6, 5, 0]], 0.17, { seg: 8, bend: 0.4 });
      });
      part('feedLine'); // auxiliary feedwater joins the feed lines beyond the containment
      g('feedPipe').tube([[-28.4, 5, -1], [-28.4, 5, 8.4]], 0.17, { seg: 8 });
      g('feedPipe').tube([[-28.4, 5, 2], [-25.6, 5, 2], [-25.6, 6.4, 2], [-19.3, 6.4, 2]], 0.17, { seg: 8, bend: 0.5 });
      person(-65.2, 0, 10.4, 200);
      person(-40.2, 0, 10.6, 20);
      part('auxBuilding');
      move(-61.6, 0, 11, () => cabinets(3, { w: 0.7, h: 1.9, d: 0.5 }));
    });
  }

  function third() {
    move(0, 5, 0, () => {
      part('gasTanks');
      for (const [x, z] of [[-73.4, 7], [-69.3, 7], [-73.4, 1.6], [-69.3, 1.6]]) move(x, 0, z, () => tank('tank', 1.45, 5.6, { legs: 1, cap: 0.9 }));
      g('duct').tube([[-73.4, 7.6, 7], [-73.4, 7.6, -1.6], [-66, 7.6, -1.6]], 0.09, { seg: 8, bend: 0.4 });
      g('duct').tube([[-69.3, 7.4, 7], [-69.3, 7.4, -1.6]], 0.09, { seg: 8 });
      g('machine').box(-66, 0.9, 7.2, 1.5, 1.4, 2.6); // gas compressor
      g('rotor').cyl([-66, 1.8, 6.4], [-66, 1.8, 8], 0.35, { seg: 14 });
      part('volumeTank');
      move(-62.4, 0, 4.6, () => {
        tank('casing', 1.3, 5.2, { legs: 1.2, cap: 1 });
        g('boratePipe').tube([[0, 6.6, 0], [0, 7.4, 0], [2.8, 7.4, 0], [2.8, 7.4, -3]], 0.12, { seg: 8, bend: 0.4 });
        g('boratePipe').tube([[0, 1, 0], [0, 0.4, 0], [2.6, 0.4, 0], [2.6, 0.4, -4]], 0.16, { seg: 8, bend: 0.4 });
      });
      g('oilPipe').cyl([-60, 0, 8.4], [-60, 1.7, 8.4], 0.12, { seg: 8 }); // gas bottles for its hydrogen blanket
      for (let i = 0; i < 4; i++) g('fire', 0.4).cyl([-61.8 + i * 0.36, 0.05, 9.6], [-61.8 + i * 0.36, 1.6, 9.6], 0.14, { seg: 10 });
      part('purification');
      for (const x of [-57, -54.9]) move(x, 0, 6.8, () => {
        tank('stainless', 0.72, 2.6, { legs: 0.7, cap: 0.45, bands: false });
        g('boratePipe').tube([[0, 3.4, 0], [0, 4.1, 0], [0, 4.1, -5]], 0.09, { seg: 8, bend: 0.3 });
      });
      for (const x of [-57, -54.9]) move(x, 0, 2.2, () => tank('stainless', 0.72, 2.6, { legs: 0.7, cap: 0.45, bands: false }));
      move(-57, 0, 10, () => { tank('stainless', 0.36, 1.3, { legs: 0.5, cap: 0.2, bands: false }); });
      block('concrete', -58.1, -54, 0, 1.15, 8.2, 8.5, ''); // shield wall in front of the resin
      part('letdownHx');
      g('boratePipe').tube(route('letdown', [[-19.3, -2.2, -2.6], [-49.6, -2.2, -2.6], [-49.6, 1.1, -2.6], [-52, 1.1, -2.6], [-52, 1.1, 0.4]], 0.12), 0.12, { seg: 8, bend: 0.4 });
      for (const y of [1.3, 3.1, 4.9]) move(-52, y, 3.2, () => at(rotY(90 * DEG), () => exchanger('sg', 0.36, 5.4, { nozzle: 'boratePipe' })));
      move(-52, 0, 3.2, () => { for (const z of [-1.7, 1.7]) for (const x of [-0.55, 0.55]) g('frame').box(x, 2.8, z, 0.12, 5.6, 0.12); for (const y of [0.85, 2.65, 4.45]) for (const z of [-1.7, 1.7]) g('frame').box(0, y, z, 1.1, 0.12, 0.16); });
      person(-60.2, 0, 10.2, -10);
    });
  }

  function fourth() {
    move(0, 14, 0, () => {
      part('wasteTanks');
      for (const [x, z] of [[-73.3, 6.4], [-69.5, 6.4], [-73.3, 1.2], [-69.5, 1.2]]) move(x, 0, z, () => tank('stainless', 1.55, 4.4, { cap: 0.35 }));
      g('pipe').tube([[-73.3, 5.2, 6.4], [-73.3, 6, 6.4], [-67.4, 6, 6.4]], 0.1, { seg: 8, bend: 0.3 });
      part('wasteTreatment');
      move(-64.6, 0, 5, () => { // evaporator, with its condenser and separator on a skid
        g('frame').box(0, 0.12, 0, 3.6, 0.24, 4.4);
        g('casing').lathe(capsule(0.72, 0.5, 5.4, 0.6, 22.5), 0, TAU, { step: 15 * DEG });
        move(1.5, 0.2, 0.6, () => standingExchanger('sg', 0.38, 3));
        g('steamPipe').tube([[0, 5.3, 0], [0, 6, 0], [1.5, 6, 0.6], [1.5, 4, 0.6]], 0.2, { seg: 10, bend: 0.4 });
        for (const z of [-1.4, 1.7]) g('machine').cyl([-1.3, 0.6, z], [-0.3, 0.6, z], 0.3, { seg: 12 });
      });
      for (const [x, z] of [[-60.9, 7], [-59.2, 7], [-60.9, 4.4], [-59.2, 4.4]]) move(x, 0, z, () => tank('stainless', 0.6, 2.2, { legs: 0.6, cap: 0.35, bands: false }));
      move(-60, 0, 10.4, () => cabinets(3, { w: 0.75, h: 2, d: 0.5, mat: 'desk' }));
      part('boricTank');
      for (const z of [1.2, 7]) move(-54.9, 0, z, () => tank('sg', 1.7, 4.7, { cap: 0.4 }));
      g('boratePipe').tube([[-54.9, 5.5, 1.2], [-54.9, 6.2, 1.2], [-51.2, 6.2, 1.2], [-51.2, 6.2, -3]], 0.1, { seg: 8, bend: 0.3 });
      part('wasteDrums');
      for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) if (!(i > 3 && k)) {
        g('drum', 0.9).cyl([-56.6 + i * 0.66, k * 0.92, 10.9], [-56.6 + i * 0.66, 0.88 + k * 0.92, 10.9], 0.29, { seg: 12 });
        g('drum', 0.9).cyl([-56.6 + i * 0.66, k * 0.92, 10.2], [-56.6 + i * 0.66, 0.88 + k * 0.92, 10.2], 0.29, { seg: 12 });
      }
      g('crane').box(-51.6, 0.6, 10.4, 1.3, 1.2, 1.2); // a shielded box
      person(-67.6, 0, 9.6, 160);
    });
  }

  function fifth() {
    move(0, 22, 0, () => {
      part('airFilters');
      for (const z of [0.4, 6]) { // long filter housings, each ending at a fan
        g('ahu').box(-70, 1.6, z, 8.4, 2.9, 2.8);
        for (let i = 0; i < 6; i++) g('door', 0.9).box(-73.3 + i * 1.32, 1.4, z + 1.42, 0.86, 1.9, 0.08);
        for (let i = 0; i < 7; i++) g('frame', 0.3).box(-74 + i * 1.32, 1.6, z + 1.41, 0.1, 2.9, 0.06);
        g('machine').at(chain(translate(-64.2, 1.7, z), ALONG_Z), (b) => b.cyl([0, -0.7, 0], [0, 0.7, 0], 1.35, { seg: 22 }));
        g('duct').box(-65.7, 2.1, z, 0.9, 1.6, 1.7);
        g('machineBlue').cyl([-64.2, 1.7, z + 0.8], [-64.2, 1.7, z + 2], 0.42, { seg: 14 });
        g('duct').box(-63.7, 4.6, z, 1.3, 3.5, 1.3);
      }
      g('duct').box(-61.4, 6.4, 3, 1.5, 1.3, 9);
      g('duct').box(-61.4, 6.4, -3.2, 1.5, 1.3, 4);
      part('ccwSurge');
      for (const z of [1, 6.4]) move(-54.6, 3, z, () => {
        at(ALONG_X, () => g('tank').lathe(capsule(1.15, -2.9, 2.9, 0.7, 22.5), 0, TAU, { step: 12 * DEG }));
        for (const x of [-1.8, 1.8]) { g('frame').box(x, -1.9, 0, 0.3, 2.2, 1.9); }
        g('coolPipe').tube([[0.6, -1, 0], [0.6, -2.6, 0], [0.6, -2.6, -3]], 0.16, { seg: 8, bend: 0.4 });
        g('glass', 0.8).cyl([-2.2, -1, 1.1], [-2.2, 1, 1.1], 0.06, { seg: 6 }); // level gauge
      });
      person(-60.6, 0, 9.4, -20);
      part('auxBuilding');
      rail([[-75.6, 11.7], [-50.4, 11.7]], 0);
    });
    // Ducts across the roofs to the vent stack beside the containment.
    part('airFilters');
    g('duct').box(-61.4, 32, -8, 1.8, 1.5, 6.4);
    g('duct').box(-56, 32, -11, 12.6, 1.5, 1.8);
    part('plantVent');
    g('duct').box(-49.8, 33.8, -11, 1.8, 5, 1.8);
    g('duct').box(-39, 35.6, -14.5, 22, 1.5, 1.8);
    g('duct').box(-48.9, 35.6, -12.7, 1.8, 1.5, 4.2);
    move(-28, 0, -18, () => {
      g('casing').cyl([0, 34, 0], [0, 59, 0], 1.25, { seg: 24 });
      g('duct').box(0, 35.6, 1.9, 1.8, 1.5, 3.4);
      for (const y of [40, 46, 52, 58]) g('frame', 0.5).annularSector(1.25, 1.4, y, y + 0.2, 0, TAU, { step: 15 * DEG });
      move(0, 0, 1.5, () => ladder(0, 0, 36, 58));
      g('lampRed', 0.3).box(0, 59.2, 0, 0.3, 0.35, 0.3);
      g('machine').box(1.6, 36.4, 0.6, 1, 1.6, 1.2); // radiation monitor
    });
  }

  return { moves: {}, steps: [['Auxiliary building', () => { building(); lowest(); second(); third(); }], ['Waste and ventilation', () => { fourth(); fifth(); }]] };
}

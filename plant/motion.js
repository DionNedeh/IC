// What moves on the whole-plant page: the coloured flows that a stop can switch
// on, a reactor trip, and the two timed sequences, a loss of off-site power and
// the way of one fuel assembly from the core to storage.

import { DEG, clamp, lerp, smoothstep, translate } from '../src/math.js';
import { createFlows } from './flows.js';
import { R, FOLLOWED } from './model/reactor.js';
import { F } from './model/fuel.js';
import { focusFor } from './scene.js';
import { PART_ID } from './parts.js';

const RODS_UP = 0.06; // how far the rods reach into the core at power

export const BLACKOUT = { length: 27, starts: [0, 4, 8.5, 13, 18, 22.5], seek: [1.2, 6.6, 11.4, 16.6, 21.2, 26] };
export const REFUELLING = { length: 40, starts: [0, 6, 11, 18, 26, 34], seek: [4.4, 10.4, 16.4, 23.4, 32, 39] };

/** Integral over time of a quantity that eases from 1 to `low` between t0 and t1: how far a slowing pump or shaft has turned. */
export function runDown(t, t0, t1, low) {
  const mid = clamp(t, t0, t1), x = (mid - t0) / (t1 - t0);
  const eased = (t1 - t0) * (x * x * x - (x * x * x * x) / 2); // integral of smoothstep
  return Math.min(t, t0) + (mid - t0) - (1 - low) * eased + Math.max(0, t - t1) * low;
}

const wave = (t, from, to, edge = 0.8) => smoothstep(from, from + edge, t) * (1 - smoothstep(to - edge, to, t));

export function animate({ renderer, built, handles, cam = () => ({ dist: 60 }) }) {
  const { moves } = built, flows = createFlows(built.routes);
  const byName = Object.fromEntries(built.moving.map((e) => [e.name, e]));
  const upload = (...names) => { for (const n of names) renderer.updateInstances(handles[n], byName[n].matrices); };

  // ---- things that take a pose ----------------------------------------------
  const pose = { rods: RODS_UP, shaft: 0, fuel: 0 };
  function setRods(depth) {
    if (pose.rods === depth) return;
    pose.rods = depth;
    moves.setRods(depth);
    upload('controlRods');
  }
  function setShaft(angle) {
    if (pose.shaft === angle) return;
    pose.shaft = angle;
    moves.setShaft(angle);
    upload('hpRotor', 'lpRotor', 'genRotor');
  }

  // ---- particles ------------------------------------------------------------
  const PLUME_AT_REST = 40; // the moment the cloud over the tower is frozen at while nothing moves
  let clock = PLUME_AT_REST, towerHidden = false, drawn = {};
  function draw(shown) {
    drawn = shown;
    const count = flows.update(clock, shown, { plume: !towerHidden, dist: cam().dist });
    renderer.setPoints(flows.data, count, flows.through);
  }
  renderer.setPoints(flows.data, flows.update(clock));

  /** A set of flows that a stop can switch on. `spin` turns the turbine as well. */
  function flowToggle(labels, legend, groups, { spin = false, layer } = {}) {
    let fade = 0, phase = 0;
    return {
      labels, legend, layer,
      update(dt, on) {
        if (!on && fade <= 0) return false;
        fade = on ? Math.min(1, fade + dt * 1.6) : Math.max(0, fade - dt * 2.2);
        phase += dt;
        clock += dt;
        if (spin) setShaft((pose.shaft + dt * 5 * fade) % (2 * Math.PI));
        renderer.flowTime = clock;
        draw(fade > 0 ? Object.fromEntries(groups.map((g) => [g, { phase, alpha: fade }])) : {});
        if (fade <= 0 && spin) renderer.invalidateShadows();
        return true;
      },
      reset() {
        fade = phase = 0;
        clock = PLUME_AT_REST;
        setShaft(0);
        draw({});
      },
    };
  }

  const scram = { t: 0 }; // the rods dropping into the core, and being drawn out again
  const rodDrop = {
    labels: ['Drop the control rods', 'Draw the rods out'],
    update(dt, on, instant) {
      const goal = Number(on);
      if (scram.t === goal) return false;
      scram.t = clamp(scram.t + (instant ? 1 : dt / (on ? 1.1 : 3.4)) * (on ? 1 : -1), 0, 1);
      setRods(lerp(RODS_UP, 1, on ? Math.min(1, scram.t ** 1.7 * 1.0) : smoothstep(0, 1, scram.t)));
      if (scram.t === goal) renderer.invalidateShadows();
      return true;
    },
    reset() { scram.t = 0; setRods(RODS_UP); renderer.invalidateShadows(); },
  };

  // ---- the grid fails -------------------------------------------------------
  function blackout(t, amount, fade) {
    const live = 1 - smoothstep(0.9, 1.8, t); // power to the grid
    const trip = clamp((t - 4.3) / 1.2, 0, 1);
    setRods(lerp(RODS_UP, 1, trip ** 1.7) * amount + RODS_UP * (1 - amount));
    setShaft(((amount ? runDown(t, 4.6, 14, 0.02) : 0) * 5) % (2 * Math.PI));
    clock = PLUME_AT_REST + t;
    renderer.flowTime = clock;
    if (!fade) { draw({}); clock = PLUME_AT_REST; return; }
    const pumps = runDown(t, 1.2, 9, 0.16), a = (v) => v * fade;
    draw({
      power: { phase: t, alpha: a(live) },
      grid: { phase: t, alpha: a(live) },
      loops: { phase: pumps, alpha: a(1 - smoothstep(24.5, 26.5, t) * 0.5) },
      steam: { phase: runDown(t, 4.6, 7, 0), alpha: a(1 - smoothstep(4.8, 6.8, t)) },
      feed: { phase: runDown(t, 1.2, 5, 0), alpha: a(1 - smoothstep(2.4, 5, t)) },
      standby: { phase: t - 8.5, alpha: a(smoothstep(9.2, 10, t)), reach: smoothstep(9.2, 12.4, t) },
      fumes: { phase: t, alpha: a(smoothstep(8.6, 9.6, t)) },
      auxFeed: { phase: t - 13, alpha: a(smoothstep(13.2, 14, t)), reach: smoothstep(13.2, 16, t) },
      relief: { phase: t, alpha: a(wave(t, 13.8, 26.5)) },
      residual: { phase: t - 22.5, alpha: a(smoothstep(22.8, 23.6, t)), reach: smoothstep(22.8, 25.4, t) },
    });
  }

  // ---- changing the fuel ----------------------------------------------------
  const core = [FOLLOWED[0] * R.pitch, 3.2, FOLLOWED[1] * R.pitch];
  const lift = 11.1; // height the foot is raised to, clear of the vessel's flange and still deep under water
  const frame = { x: -7.9, y: F.tube.y - 0.6 }, out = { x: -26.3, y: F.tube.y - 0.6 }; // where the assembly stands up on either side
  const carIn = frame.x - 2, carOut = -26.7;
  // Most machines stand still while another moves. Remember the last pose
  // of each, so even on a backward seek only the ones that move need new
  // matrices, uploads and bounds.
  function machine(move, ...names) {
    let last;
    return (...args) => {
      if (last && args.length === last.length && args.every((v, i) => v === last[i])) return;
      move(...args);
      upload(...names);
      last = args;
    };
  }
  const setLid = machine((x, y) => {
    const m = translate(x, y, 0);
    for (const e of moves.lidParts) e.set(0, m);
  }, ...moves.lidParts.map((e) => e.name));
  const setHook = machine(moves.setHook, 'craneTrolley', 'craneHook', 'craneBlock');
  const setLevel = machine(moves.setLevel, 'cavityWater');
  const setFuel = machine(moves.setFuel, 'followedFuel');
  const place = machine(moves.place, 'refuelBridge', 'refuelTrolley', 'refuelMast');
  const setCar = machine(moves.setCar, 'fuelCar', 'fuelBasket');
  const setBridge = machine(moves.setBridge, 'poolBridge', 'poolHoist', 'poolTool');
  const setCask = machine(moves.setCask, 'transferCask', 'caskBands', 'caskYoke', 'caskHook', 'caskRopes');

  /** Where the followed assembly is at time t, as the foot's position and its tilt. */
  function fuelAt(t) {
    const s = (a, b) => smoothstep(a, b, t), z = F.tube.z;
    if (t < 12.6) return { at: core, tilt: 0 };
    if (t < 15.6) return { at: [core[0], lerp(core[1], lift, s(12.8, 15.4)), core[2]], tilt: 0 };
    if (t < 18.4) { const k = s(15.6, 17.8); return { at: [lerp(core[0], frame.x, k), lift, lerp(core[2], z, k)], tilt: 0 }; }
    if (t < 20) return { at: [frame.x, lerp(lift, frame.y, s(18.4, 19.8)), z], tilt: 0 };
    if (t < 21.6) { const k = s(20, 21.5); return { at: [frame.x, lerp(frame.y, F.tube.y, k), z], tilt: 90 * k, car: carIn }; }
    if (t < 25.6) { const x = lerp(carIn, carOut, s(21.7, 25.4)); return { at: [x + 2, F.tube.y, z], tilt: 90, car: x }; }
    if (t < 27.4) { const k = s(25.7, 27.2); return { at: [lerp(carOut + 2, out.x, k), lerp(F.tube.y, out.y, k), z], tilt: 90 * (1 - k), car: carOut }; }
    if (t < 28.8) return { at: [out.x, lerp(out.y, 10.15, s(27.4, 28.7)), z], tilt: 0, car: carOut };
    if (t < 31.6) { const k = s(28.8, 31.4), kz = s(30, 31.4); return { at: [lerp(out.x, F.slot[0], k), 10.15, lerp(z, F.slot[1], kz)], tilt: 0, car: carOut }; }
    return { at: [F.slot[0], lerp(10.15, F.slotFloor, s(31.6, 33.4)), F.slot[1]], tilt: 0, car: carOut };
  }
  let refuelled = false;
  function refuelling(t, amount) {
    if (!amount && !refuelled) return;
    refuelled = amount > 0;
    if (!refuelled) t = 0;
    const s = (a, b) => smoothstep(a, b, t);
    // The lid: hook down, lift, trolley across, set down on the deck.
    const up = s(1.2, 3.4) * 9.4 - s(4.6, 5.6) * 1.85, across = s(3.2, 4.8) * 7.6;
    setLid(across, up);
    const hookDown = s(0, 1.1), lidTop = 17.6;
    setHook(lerp(5 * (1 - s(0, 0.7)), 7.6, s(3.2, 4.8)), lerp(29, lidTop + 0.5, hookDown) + up);
    // The water that covers everything that follows.
    setLevel(lerp(7.3, 18, s(6, 10.6)));
    // The assembly, and the machines that hold it.
    const fuel = fuelAt(t), [x, y, z] = fuel.at, held = t > 11 && t < 20.2, returning = s(20.2, 22);
    setFuel(x, y, z, fuel.tilt * DEG);
    if (held) place(lerp(-8.4, x, s(11, 12.2)), lerp(0, z, s(11, 12.2)), lerp(15.4, y + 4, s(11.8, 12.7)));
    else if (t >= 20.2) place(frame.x, F.tube.z, lerp(frame.y + 4, 15.4, returning));
    else place(-8.4, 0, 15.4);
    const carX = fuel.car ?? carIn;
    if (t > 28.8) setCar(carOut);
    else if (fuel.car !== undefined || t > 18.4) setCar(carX, x, y, t < 20 ? 0 : fuel.tilt * DEG);
    else setCar(carIn, frame.x, frame.y, 0);
    if (t > 26 && t < 34.6) {
      const k = s(26, 27.3);
      setBridge(lerp(-40.4, x, k), lerp(-3, z, k), t > 33.4 ? lerp(y + 4, 11.4, s(33.5, 34.5)) : lerp(10.9, y + 4, s(27, 27.6)));
    } else if (t >= 34.6) setBridge(x, z, 11.4);
    else setBridge(-40.4, -3, 10.9);
    // Years later: the cask, lifted out of its pit.
    const lowered = s(34.4, 35.8), raised = s(36, 39) * 10.5;
    setCask(F.pit.floor + raised, lerp(22.4, F.pit.floor + 6, lowered) + raised);
    pose.fuel = t;
  }
  refuelled = true;
  refuelling(0, 0); // everything to its place at rest

  const LEGEND = { primary: ['primary', 'Reactor water'], steam: ['steam-white', 'Steam'], water: ['water', 'Returning water'], cooling: ['cooling', 'Cooling water'], power: ['power', 'Electricity'], borated: ['borated', 'Borated water'], air: ['air', 'Air'] };
  const legend = (...keys) => keys.map((k) => LEGEND[k]);
  return {
    toggles: {
      energy: flowToggle(['Show the energy flow', 'Hide the energy flow'], legend('primary', 'steam', 'water', 'cooling', 'power'), ['loops', 'steam', 'exhaust', 'feed', 'cooling', 'tower', 'power', 'grid'], { spin: true }),
      loops: flowToggle(['Show the two waters', 'Hide the two waters'], legend('primary', 'steam', 'water'), ['loops', 'steam', 'feed']),
      steam: flowToggle(['Let steam flow', 'Stop the flow'], legend('steam'), ['steam'], { spin: true }),
      turbine: flowToggle(['Turn the turbine', 'Stop the turbine'], legend('steam'), ['steam', 'exhaust'], { spin: true }),
      condense: flowToggle(['Show steam and cooling water', 'Hide steam and cooling water'], [LEGEND.steam, ['water', 'Condensate'], LEGEND.cooling], ['exhaust', 'cooling'], { spin: true }),
      feed: flowToggle(['Show the feedwater', 'Hide the feedwater'], legend('water'), ['feed']),
      generator: flowToggle(['Turn the generator', 'Stop the generator'], legend('power'), ['power'], { spin: true }),
      grid: flowToggle(['Show the current', 'Hide the current'], legend('power'), ['power', 'grid']),
      tower: flowToggle(['Show water and air', 'Hide water and air'], legend('cooling', 'air'), ['tower', 'cooling']),
      intake: flowToggle(['Show the river water', 'Hide the river water'], legend('cooling'), ['intake']),
      letdown: flowToggle(['Follow the cleaning stream', 'Hide the cleaning stream'], [LEGEND.primary, ['borated', 'Cooled and cleaned']], ['letdown']),
      emergency: flowToggle(['Show emergency cooling', 'Hide emergency cooling'], legend('borated', 'water'), ['emergency', 'auxFeed']),
      rods: rodDrop,
    },
    sequences: {
      blackout: { ...BLACKOUT, legend: legend('primary', 'steam', 'water', 'power'), apply: blackout },
      refuelling: { ...REFUELLING, legend: [['water', 'Borated water'], ['glow', 'Used fuel']], apply: refuelling },
    },
    beforeFrame(m) {
      renderer.setFocus(m.target, focusFor(m.dist));
      const hidden = !!renderer.hidden?.[PART_ID.towerShell];
      if (hidden !== towerHidden) { towerHidden = hidden; draw(drawn); }
    },
    state: () => ({ pose: { ...pose }, points: renderer.pointCount ?? 0 }),
  };
}

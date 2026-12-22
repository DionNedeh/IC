// The ice condenser page: its model, its text and what moves in it, handed to
// the application shell in app.js.

import { startApp } from './app.js';
import { createPlant, MATERIALS, PARTS, PART_ID, DIM, BASKET_LOD_PIXELS } from './plant.js';
import { createFlow, createCooling } from './flow.js';
import * as content from './content.js';
import { STEP_STARTS, STEP_SEEK, SEQUENCE_LENGTH } from './content.js';
import { PART_DETAIL, STOP_DETAIL } from './detail.js';
import { CHAPTERS, GLOSSARY } from './handbook.js';
import { iceHeatWidget } from './iceheat.js';
import { PRESETS, doorPoseAt } from './tour.js';
import { clamp, smoothstep } from './math.js';

function animate({ renderer, built, handles, playTo }) {
  const flow = createFlow(), coolingFlow = createCooling();

  const doorPose = [0, 0, 0];
  function setDoors(pose, settled) {
    if (pose.every((v, i) => v === doorPose[i])) return;
    built.setDoors(...pose);
    const groups = [built.doors.lower, built.doors.mid, built.doors.top];
    groups.forEach((group, i) => {
      if (pose[i] !== doorPose[i]) renderer.updateInstances(handles[group.name], group.matrices);
      doorPose[i] = pose[i];
    });
    if (settled) renderer.invalidateShadows();
  }
  let poolDepth = 0; // meltwater depth last written, in metres
  function setPool(depth) {
    if (poolDepth === depth) return;
    poolDepth = depth;
    built.setWater(depth);
    renderer.updateInstances(handles.meltwater, built.water.matrices);
  }

  /** A close-up of one set of doors swinging open or shut. */
  function doorToggle(set, name, seconds) {
    let amount = 0;
    return {
      labels: [`Open ${name} doors`, `Close ${name} doors`],
      layer: 'iceStructure',
      update(dt, open, instant) {
        const target = Number(open);
        if (amount === target) return false;
        const delta = instant ? 1 : dt / seconds;
        amount = clamp(amount + (open ? delta : -delta), 0, 1);
        setDoors(doorPoseAt(0, 0, set, amount), amount === target);
        return true;
      },
      reset() {
        amount = 0;
        setDoors([0, 0, 0], true);
      },
    };
  }

  const cooling = { t: 0, fade: 0 }; // sprays and air return
  return {
    toggles: {
      inletDoors: doorToggle('inlet', 'inlet', 1.05),
      deckDoors: doorToggle('deck', 'deck', 1.65),
      cooling: {
        labels: ['Show sprays and air return', 'Hide sprays and air return'],
        legend: [['water', 'Spray'], ['air', 'Air return']],
        update(dt, on) {
          if (!on && cooling.fade <= 0) return false;
          cooling.fade = on ? Math.min(1, cooling.fade + dt * 1.5) : Math.max(0, cooling.fade - dt * 2);
          cooling.t += dt;
          renderer.setPoints(coolingFlow.data, cooling.fade > 0 ? coolingFlow.update(cooling.t, cooling.fade) : 0);
          return true;
        },
        reset() {
          Object.assign(cooling, { t: 0, fade: 0 });
          renderer.setPoints(coolingFlow.data, 0);
        },
      },
    },
    sequences: {
      pipeBreak: {
        length: SEQUENCE_LENGTH, starts: STEP_STARTS, seek: STEP_SEEK,
        legend: [['steam', 'Steam'], ['vapor', 'Cooled flow'], ['water', 'Meltwater']],
        apply(t, amount, fade) {
          setDoors(doorPoseAt(t, amount), false);
          setPool(Math.round(smoothstep(4.5, SEQUENCE_LENGTH, t) * 0.7 * amount * 200) / 200);
          renderer.flowTime = t;
          renderer.setPoints(flow.data, fade > 0 ? flow.update(t, fade) : 0);
        },
      },
    },
    /** Picks the basket level of detail from how wide a basket is on screen. */
    beforeFrame(m) {
      const pxPerMetre = (m.proj[5] * renderer.height) / 2; // at a distance of one metre
      const rAxis = Math.hypot(m.pos[0], m.pos[2]);
      const dRadial = Math.max(0, Math.abs(rAxis - 15.4) - 1.9);
      const dVertical = Math.max(0, m.pos[1] - (DIM.yBasket0 + DIM.basketH), DIM.yBasket0 - m.pos[1]);
      const width = (2 * DIM.basketR * pxPerMetre) / Math.max(1, Math.hypot(dRadial, dVertical));
      let lod = handles.baskets.lod;
      // 10% of hysteresis either way so the level does not flicker at a boundary.
      while (lod > 0 && width >= BASKET_LOD_PIXELS[lod - 1] * 1.1) lod--;
      while (lod < BASKET_LOD_PIXELS.length - 1 && width < BASKET_LOD_PIXELS[lod] * 0.9) lod++;
      renderer.setLod(handles.baskets, lod);
    },
    beforePart(key) {
      // The pool exists only during the pipe-break sequence, so show how it ends.
      if (key === 'meltwater' && !poolDepth) playTo('pipeBreak', SEQUENCE_LENGTH);
    },
    stats: () => [`Baskets     detail level ${handles.baskets.lod + 1} of ${handles.baskets.levels.length}`],
    state: () => ({ basketLod: handles.baskets.lod, doorPose: [...doorPose], poolDepth, cooling: { ...cooling } }),
  };
}

startApp({
  hook: '__ice',
  model: { create: createPlant, MATERIALS, PARTS, PART_ID },
  text: { ...content, PART_DETAIL, STOP_DETAIL, CHAPTERS, GLOSSARY, widgets: { iceHeat: iceHeatWidget } },
  presets: PRESETS,
  frame: { width: 33, height: 35.5 },
  limits: { pan: [[-30, 0, -30], [30, 58, 30]], dist: [9, 330], beyond: 420 },
  // The building, plus the outdoor tank and chillers that stand to its +X side.
  scene: { bounds: [[-23, -1.6, -27], [34, 62, 23]], ground: -1.5, floor: { ring: 23.7 } },
  animate,
});

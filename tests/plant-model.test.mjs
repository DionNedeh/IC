// Checks on the whole-plant model and on what moves in it.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createModel, MATERIALS } from '../plant/model/index.js';
import { PARTS } from '../plant/parts.js';
import { CORE, RODS, R } from '../plant/model/reactor.js';
import { F } from '../plant/model/fuel.js';
import { SCENE } from '../plant/scene.js';
import { animate, runDown, BLACKOUT, REFUELLING } from '../plant/motion.js';
import { createFlows, COLOURS } from '../plant/flows.js';
import { STOP_MOTION } from '../plant/views.js';
import * as shaders from '../src/shaders.js';

const model = createModel();
for (const [, fn] of model.steps) fn();
const built = model.finish();

test('every mesh is well formed, in a known material, and every part is in the model', () => {
  const used = new Set(), names = new Set();
  for (const { name, material, mesh, matrices } of built.parts) {
    assert.ok(!names.has(name), `two batches are called "${name}"`);
    names.add(name);
    assert.ok(MATERIALS[material], `${name} uses unknown material "${material}"`);
    const verts = mesh.pos.length / 3;
    assert.ok(verts > 0 && mesh.nrm.length === mesh.pos.length && mesh.flag.length === verts && mesh.idx.length % 3 === 0, `${name} is consistent`);
    assert.ok(mesh.pos.every(Number.isFinite) && mesh.idx.every((i) => i < verts), `${name} positions and indices`);
    for (let i = 0; i < verts; i++) assert.ok(Math.abs(Math.hypot(mesh.nrm[i * 3], mesh.nrm[i * 3 + 1], mesh.nrm[i * 3 + 2]) - 1) < 1e-3, `${name} normal ${i}`);
    for (let t = 0; t < mesh.idx.length; t += 3) assert.ok(mesh.flag[mesh.idx[t]] === mesh.flag[mesh.idx[t + 1]] && mesh.flag[mesh.idx[t]] === mesh.flag[mesh.idx[t + 2]], `${name} triangle ${t / 3} mixes flags`);
    if (matrices) assert.ok(matrices.every(Number.isFinite), `${name} matrices`);
    for (const f of mesh.flag) used.add(Math.floor(f / 2));
  }
  for (let id = 1; id < PARTS.length; id++) assert.ok(used.has(id), `part "${PARTS[id][0]}" has no geometry`);
  assert.ok(Math.max(...used) < PARTS.length);
});

test('the model stays within its budget', () => {
  assert.ok(built.triangles > 300e3 && built.triangles < 760e3, `${built.triangles} triangles`);
  assert.ok(built.parts.length < 200, `${built.parts.length} batches`);
});

test('what casts a shadow lies inside the bounds that the shadow maps are fitted to', () => {
  const [low, high] = SCENE.bounds;
  for (const { name, material, mesh, matrices } of built.parts) {
    const { shadow, alpha = 1 } = MATERIALS[material];
    if (matrices || shadow === false || alpha < 1 || material === 'earth') continue;
    for (let i = 0; i < mesh.pos.length; i++) {
      const v = mesh.pos[i], k = i % 3;
      if (k === 0 && v > high[0]) break; // the transmission line runs on to the horizon
      assert.ok(v >= low[k] - 1.5 && v <= high[k] + 1.5, `${name} reaches ${'xyz'[k]} = ${v.toFixed(1)}`);
    }
  }
});

test('the core has its 193 assemblies and an even pattern of 53 control rod clusters', () => {
  assert.equal(CORE.length, 193);
  assert.equal(RODS.length, 53);
  const at = new Set(RODS.map(([x, z]) => `${x},${z}`));
  for (const [x, z] of RODS) for (const [a, b] of [[-x, z], [x, -z], [z, x]]) assert.ok(at.has(`${a || 0},${b || 0}`), `rod at ${x}, ${z} has its mirror images`);
});

test('surface patterns above 9 exist only in the part of the shader that this page switches on', () => {
  const site = shaders.MAIN_FS.slice(shaders.MAIN_FS.indexOf('#ifdef SITE'));
  for (const [name, { type = 0 }] of Object.entries(MATERIALS)) {
    if (type > 9) assert.ok(site.includes(`uType == ${type})`), `${name} uses pattern ${type}`);
  }
});

/** Stands in for the renderer: remembers what it was given. */
function stage() {
  const seen = { points: 0, uploads: new Set(), shadows: 0 };
  const renderer = {
    hidden: new Uint8Array(128),
    updateInstances(name, m) { assert.ok(m.every(Number.isFinite), `${name} pose`); seen.uploads.add(name); },
    setPoints(data, count) { seen.points = count; seen.data = data; },
    invalidateShadows() { seen.shadows++; }, setFocus() {},
  };
  const handles = Object.fromEntries(built.parts.map((p) => [p.name, p.name]));
  return { seen, motion: animate({ renderer, built, handles, cam: () => ({ dist: 100 }) }) };
}
const poses = () => built.moving.map((e) => Float32Array.from(e.matrices));

test('every animation runs, shows something, and puts the model back', () => {
  const { seen, motion } = stage(), rest = poses(), quiet = seen.points;
  assert.ok(quiet > 0, 'the cloud over the tower is there at rest');
  for (const { toggle, sequence } of Object.values(STOP_MOTION)) assert.ok(toggle ? motion.toggles[toggle] : motion.sequences[sequence], `${toggle ?? sequence} exists`);
  for (const [id, toggle] of Object.entries(motion.toggles)) {
    let shown = 0;
    for (let i = 0; i < 40; i++) { toggle.update(0.05, true, false); shown = Math.max(shown, seen.points); }
    if (id === 'rods') assert.equal(motion.state().pose.rods, 1, 'the rods are in');
    else assert.ok(shown > quiet + 50, `${id} shows particles`);
    for (let i = 0; i < 200 && toggle.update(0.05, false, false); i++);
    assert.equal(toggle.update(0.05, false, false), false, `${id} comes to rest`);
    toggle.reset();
    assert.deepEqual(poses(), rest, `${id} leaves the model as it was`);
    assert.equal(seen.points, quiet, `${id} leaves no particles behind`);
  }
  for (const [id, sequence] of Object.entries(motion.sequences)) {
    for (let t = 0; t <= sequence.length; t += 0.25) sequence.apply(t, 1, 1);
    assert.notDeepEqual(poses(), rest, `${id} moves something`);
    sequence.apply(0, 0, 0);
    assert.deepEqual(poses(), rest, `${id} puts the model back`);
    assert.equal(seen.points, quiet, `${id} leaves no particles behind`);
  }
});

test('the followed fuel assembly moves smoothly, stays under water and ends in its rack', () => {
  const { motion } = stage(), fuel = built.moving.find((e) => e.name === 'followedFuel'), length = 3.93;
  let last = null;
  for (let t = 0; t <= REFUELLING.length; t += 0.05) {
    motion.sequences.refuelling.apply(t, 1, 1);
    const m = fuel.matrices, foot = [m[12], m[13], m[14]], head = [foot[0] + m[4] * length, foot[1] + m[5] * length, foot[2] + m[6] * length];
    if (last) assert.ok(Math.hypot(...foot.map((v, i) => v - last[i])) < 0.75, `jump at ${t.toFixed(2)} s`);
    last = foot;
    if (t > 12.6) assert.ok(Math.max(foot[1], head[1]) < (foot[0] > -20 ? 18 : F.water) - 2.8, `${t.toFixed(2)} s: too near the surface`);
  }
  assert.ok(Math.hypot(last[0] - F.slot[0], last[2] - F.slot[1]) < 1e-3 && Math.abs(last[1] - F.slotFloor) < 1e-3);
  motion.sequences.refuelling.apply(0, 0, 0);
  assert.ok(R.flange < 11.1, 'the assembly clears the flange of the vessel');
});

test('refuelling leaves stationary machines alone and restores their poses on a backward seek', () => {
  const { motion, seen } = stage(), { apply } = motion.sequences.refuelling;
  const rest = poses();
  apply(8, 1, 1);
  seen.uploads.clear();
  apply(9, 1, 1);
  assert.deepEqual([...seen.uploads], ['cavityWater'], 'only the water rises');
  const filling = poses();
  apply(38, 1, 1);
  seen.uploads.clear();
  apply(38, 1, 1);
  assert.equal(seen.uploads.size, 0, 'same pose twice');
  apply(9, 1, 1);
  assert.deepEqual(poses(), filling);
  assert.ok(seen.uploads.has('transferCask') && seen.uploads.has('followedFuel'));
  apply(0, 0, 0);
  assert.deepEqual(poses(), rest);
});

test('a slowing pump runs on for the right distance', () => {
  assert.equal(runDown(1, 2, 6, 0), 1);
  assert.ok(Math.abs(runDown(6, 2, 6, 0) - 4) < 1e-9, 'half of the run-down time, on average');
  assert.ok(Math.abs(runDown(10, 2, 6, 0.5) - (2 + 3 + 2)) < 1e-9);
  for (let t = 0; t < BLACKOUT.length; t += 0.5) assert.ok(runDown(t + 0.5, 4, 9, 0.1) > runDown(t, 4, 9, 0.1));
});

test('streams have a colour, and stay where the plant is', () => {
  const flows = createFlows(built.routes);
  for (const s of flows.streams) {
    assert.ok(COLOURS[s.colour] && s.length > 0 && s.dots.length > 0, `${s.group} stream`);
    for (const p of s.points) assert.ok(p.every(Number.isFinite) && p[1] > -13 && p[1] < 70, `${s.group} passes ${p}`);
  }
  const groups = Object.fromEntries(flows.streams.map((s) => [s.group, { phase: 3, alpha: 1 }]));
  const n = flows.update(3, { ...groups, tower: { phase: 3, alpha: 1 } }, { dist: 300 });
  assert.ok(n > 4000 && n * 8 <= flows.data.length, `${n} points fit the buffer`);
  assert.ok(flows.data.subarray(0, n * 8).every(Number.isFinite));
});

test('each particle follows its own path even when others wrap around or overtake it', () => {
  const flows = createFlows(built.routes);
  const groups = Object.fromEntries(flows.streams.map((s) => [s.group, { phase: 23.5, alpha: 1 }]));
  const update = () => flows.update(3, groups, { plume: false });
  const count = update(), forward = flows.data.slice(0, count * 8);
  for (const stream of flows.streams) stream.dots.reverse();
  assert.equal(update(), count);
  let start = 0;
  for (const { dots } of flows.streams) {
    for (let i = 0; i < dots.length; i++) {
      const a = (start + i) * 8, b = (start + dots.length - 1 - i) * 8;
      assert.deepEqual(flows.data.subarray(a, a + 8), forward.subarray(b, b + 8));
    }
    start += dots.length;
  }
});

// Checks that "go to this part" really shows the part, for every part of the
// whole plant, in the way views.test.mjs does for the ice condenser page.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createModel, MATERIALS } from '../plant/model/index.js';
import { PARTS, PART_ID } from '../plant/parts.js';
import { PART_VIEWS, STOP_VIEWS } from '../plant/views.js';
import { DEG } from '../src/math.js';
import { worldTriangles, eyeOf, drawIds } from './raster.mjs';

const SIZE = 96, halfTan = Math.tan(15 * DEG) * 0.83; // the clear square described in views.test.mjs
const LOW = [-215, -14, -235], HIGH = [420, 170, 165], NEAR = 6, FAR = 900; // `limits` in plant/main.js

const model = createModel();
for (const [, fn] of model.steps) fn();
const built = model.finish();
const clear = (p) => (MATERIALS[p.material].alpha ?? 1) < 1; // glass and pool water hide nothing
const scene = worldTriangles(built.parts, clear);
const throughRiver = worldTriangles(built.parts, (p) => clear(p) || p.material === 'river');

test('every part and every stop has a view, within the limits of the controls', () => {
  assert.deepEqual(Object.keys(PART_VIEWS).sort(), PARTS.slice(1).map(([key]) => key).sort());
  for (const [key, view] of [...Object.entries(PART_VIEWS), ...Object.entries(STOP_VIEWS)]) {
    const { az, el, dist, target } = view;
    assert.ok(Number.isFinite(az) && el > -6 && el < 86, `${key} view angles`);
    assert.ok(dist === 'fit' || (dist >= NEAR && dist <= FAR), `${key} distance`);
    assert.ok(target.every((v, i) => v >= LOW[i] && v <= HIGH[i]), `${key} target`);
    if (dist !== 'fit') assert.ok(eyeOf(view)[1] > -11.5, `${key} is seen from above the floor`);
  }
});

test('every part can be seen from its view, near the middle and at a useful size', () => {
  const failed = [];
  for (const [key] of PARTS.slice(1)) {
    const ids = drawIds(key === 'discharge' ? throughRiver : scene, PART_VIEWS[key], { size: SIZE, halfTan });
    let n = 0, x = 0, y = 0;
    ids.forEach((id, i) => { if (id === PART_ID[key]) { n++; x += i % SIZE; y += Math.floor(i / SIZE); } });
    const cover = n / ids.length, off = n ? Math.hypot(x / n / SIZE - 0.5, y / n / SIZE - 0.5) : 1;
    if (cover < 0.01 || cover > 0.7 || off > 0.3) failed.push(`${key}: ${(cover * 100).toFixed(1)}% of the view, ${(off * 100).toFixed(0)}% off centre`);
  }
  assert.deepEqual(failed, []);
});

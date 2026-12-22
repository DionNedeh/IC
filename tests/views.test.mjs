// Checks that "go to this part" really shows the part. Each view is drawn with
// the small rasteriser in raster.mjs, so moving geometry in front of a part, or
// moving the part itself, fails here instead of leaving a view of nothing.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createPlant, PARTS, PART_ID } from '../src/plant.js';
import { PART_VIEWS } from '../src/content.js';
import { DEG } from '../src/math.js';
import { worldTriangles, eyeOf, drawIds } from './raster.mjs';

// stopView() in main.js scales every distance so that a square of this many
// view heights around the target stays clear of the tour card and the controls,
// as long as those leave a strip at least a fifth of the window's height. The
// views are judged inside that square.
const FOV = 30 * DEG, CLEAR_SQUARE = 0.83;
const halfTan = Math.tan(FOV / 2) * CLEAR_SQUARE;
const SIZE = 96;

const plant = createPlant();
for (const [, fn] of plant.steps) fn();
const built = plant.finish();
const dry = worldTriangles(built.parts);
built.setWater(0.7); // the pool as it stands at the end of the pipe-break sequence
const wet = worldTriangles(built.parts);

const resolved = (view) => ({ ...view, dist: view.dist === 'fit' ? 35.5 / halfTan : view.dist });

/** Share of the square a part covers, and how far its visible centre is from the middle. */
function visibility(key) {
  const ids = drawIds(key === 'meltwater' ? wet : dry, resolved(PART_VIEWS[key]), { size: SIZE, halfTan });
  let n = 0, x = 0, y = 0;
  ids.forEach((id, i) => {
    if (id !== PART_ID[key]) return;
    n++;
    x += i % SIZE;
    y += Math.floor(i / SIZE);
  });
  return { cover: n / ids.length, off: n ? Math.hypot(x / n / SIZE - 0.5, y / n / SIZE - 0.5) : 1 };
}

test('every identifiable part has a view, within the limits of the controls', () => {
  assert.deepEqual(Object.keys(PART_VIEWS).sort(), PARTS.slice(1).map(([key]) => key).sort());
  for (const [key, { az, el, dist, target }] of Object.entries(PART_VIEWS)) {
    assert.ok(Number.isFinite(az) && el > -6 && el < 86, `${key} view angles`);
    assert.ok(dist === 'fit' || (dist >= 9 && dist <= 330), `${key} distance is within the zoom limits`);
    const [x, y, z] = target;
    assert.ok(Math.abs(x) <= 30 && Math.abs(z) <= 30 && y >= 0 && y <= 58, `${key} target is within the pan limits`);
    assert.ok(eyeOf(resolved(PART_VIEWS[key]))[1] > 0, `${key} is seen from above the ground`);
  }
});

test('every part can be seen from its view, near the middle and at a useful size', () => {
  for (const [key, name] of PARTS.slice(1)) {
    const { cover, off } = visibility(key);
    assert.ok(cover > 0.01 && cover < 0.6, `${name} (${key}) covers ${(cover * 100).toFixed(2)}% of its view`);
    assert.ok(off < 0.25, `${name} (${key}) is ${(off * 100).toFixed(0)}% of the frame away from the middle of its view`);
  }
});

test('the framing assumed here is the one the page uses', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /const FOV = 30 \* DEG;/);
  assert.match(main, /v\.dist \* Math\.max\(1, 0\.83 \/ view\.usableW, 0\.86 \/ view\.usableH\)/);
});

test('the rasteriser hides what is behind something else, and clips what is behind the camera', () => {
  // Two squares facing the camera, part 2 nearer and smaller, and a third behind the eye.
  const square = (h, z) => [-h, -h, z, h, -h, z, h, h, z, -h, -h, z, h, h, z, -h, h, z];
  const scene = { pos: new Float32Array([...square(2, 0), ...square(1, 5), ...square(9, 30)]), id: new Uint8Array([1, 1, 2, 2, 3, 3]), count: 6 };
  const view = { az: 0, el: 0, dist: 20, target: [0, 0, 0] };
  const count = (ids, id) => ids.reduce((n, v) => n + (v === id), 0);
  const options = { size: 100, halfTan: 0.2 }; // 8 m across at the target, 6 m across at the nearer square
  const ids = drawIds(scene, view, options);
  assert.equal(ids[50 * 100 + 50], 2, 'the nearer square wins');
  assert.equal(ids[50 * 100 + 28], 1, 'the farther one shows around it');
  assert.equal(ids[0], 0, 'and nothing shows outside both');
  assert.equal(count(ids, 3), 0, 'nothing behind the eye is drawn');
  assert.ok(Math.abs(count(ids, 1) + count(ids, 2) - 2500) <= 100, 'the farther square spans half the frame each way');
  assert.equal(count(drawIds(scene, view, { ...options, only: 1 }), 1), count(ids, 1) + count(ids, 2), 'alone, it is not hidden');
});

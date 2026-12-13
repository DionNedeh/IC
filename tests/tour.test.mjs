import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cameraFlight, doorPoseAt, placeLabels } from '../src/tour.js';
import { createFlow, createCooling } from '../src/flow.js';
import { PART_ID, ANCHORS } from '../src/plant.js';
import { STOPS, LABEL_PARTS, VIEW_LABELS } from '../src/content.js';
import { DEG } from '../src/math.js';

test('camera flights follow the shorter arc, end exactly, and can start mid-flight', () => {
  const a = { az: 175 * DEG, el: 0, tx: 0, ty: 12, tz: 0, dist: 21 };
  const b = { az: -175 * DEG, el: 0.2, tx: 4, ty: 24, tz: 1, dist: 145 };
  const flight = cameraFlight(a, b);
  const cam = { ...a };
  flight.at(0, cam);
  assert.deepEqual(cam, a);
  for (let i = 1; i <= 60; i++) {
    flight.at(flight.duration * i / 60, cam);
    assert.ok(cam.az >= a.az && cam.az <= 185 * DEG + 1e-9);
    assert.ok(cam.dist > 0 && Number.isFinite(cam.dist));
    if (i === 30) {
      const next = cameraFlight(cam, a);
      assert.deepEqual(next.at(0, {}), cam);
      assert.deepEqual(next.at(next.duration, {}), a);
    }
  }
  assert.deepEqual(flight.at(2 * flight.duration, cam), flight.end);
  assert.ok(Math.abs(cam.az - 185 * DEG) < 1e-9);
  assert.equal(cam.dist, b.dist);
});

test('inlet and deck close-ups are independent and reversible', () => {
  assert.deepEqual(doorPoseAt(0, 0, 'inlet', 1), [1, 0, 0]);
  assert.deepEqual(doorPoseAt(0, 0, 'deck', 1), [0, 1, 1]);
  for (const mode of ['inlet', 'deck']) {
    assert.deepEqual(doorPoseAt(0, 0, mode, 0), [0, 0, 0]);
    const mid = doorPoseAt(0, 0, mode, 0.5);
    if (mode === 'deck') assert.ok(mid[1] > mid[2] && mid[2] > 0);
    assert.ok(mid.every((v) => v >= 0 && v < 1));
  }
  assert.deepEqual(doorPoseAt(3, 1), [1, 0, 0]);
  assert.deepEqual(doorPoseAt(8, 1), [1, 1, 1]);
  assert.deepEqual(doorPoseAt(8, 0), [0, 0, 0]);
});

test('stepping backwards reproduces both animations in place with bounded opacity', () => {
  for (const flow of [createFlow(), createCooling()]) {
    const buffer = flow.data;
    flow.update(5.25);
    const before = buffer.slice();
    flow.update(11);
    flow.update(5.25);
    assert.equal(flow.data, buffer);
    assert.deepEqual(buffer, before);
    let falls = 0, clouds = 0;
    for (let i = 0; i < buffer.length; i += 8) {
      assert.ok(buffer[i + 6] >= 0 && buffer[i + 6] <= 1);
      if (buffer[i + 7] < 0) falls++;
      if (buffer[i + 7] > 0) clouds++;
    }
    assert.ok(falls && clouds);
    flow.update(5.25, 0);
    for (let i = 6; i < buffer.length; i += 8) assert.equal(buffer[i], 0);
  }
});

test('labels keep their order, separation and viewport bounds', () => {
  const column = [550, 7, 470, 540, 4].map((y) => ({ y }));
  placeLabels(column, 80, 490, 42);
  for (const [i, c] of column.entries()) {
    assert.ok(c.labelY >= 80 && c.labelY <= 490);
    if (i) assert.ok(c.y >= column[i - 1].y && c.labelY >= column[i - 1].labelY + 42);
  }
});

test('all labels except spaces link to identifiable parts', () => {
  const spaces = new Set(['lower', 'upper', 'dome', 'lowerPlenum']);
  const sets = [...STOPS.map((s) => s.callouts), ...Object.values(VIEW_LABELS)];
  for (const labels of sets) for (const [key] of labels) {
    assert.ok(ANCHORS[key], key);
    if (!spaces.has(key)) assert.ok(PART_ID[LABEL_PARTS[key] || key] > 0, key);
  }
});

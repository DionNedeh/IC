// Checks the renderer's bookkeeping: that sorting geometry into clusters loses
// nothing, and that what is skipped could not have been seen.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Builder } from '../src/geometry.js';
import { createPlant } from '../src/plant.js';
import { packNormal, packVertices, clusterMesh, clusterInstances, hasMirror, frustum, boxVisible, boxDistance } from '../src/batch.js';
import { TAU, DEG, mul, perspective, lookAt, xfPoint4, translate, scale } from '../src/math.js';

const plant = createPlant();
for (const [, fn] of plant.steps) fn();
const built = plant.finish();
const meshes = built.parts.flatMap((p) => p.lods ?? [p.mesh]);

/** One string for each triangle, whatever order its corners are listed in. */
const triangles = (idx) => {
  const all = [];
  for (let t = 0; t < idx.length; t += 3) all.push([idx[t], idx[t + 1], idx[t + 2]].join());
  return all.sort();
};

test('clusters hold every triangle once, inside their boxes, with their parts named', () => {
  for (const mesh of meshes) {
    const { idx, clusters } = clusterMesh(mesh);
    assert.deepEqual(triangles(idx), triangles(mesh.idx));
    let at = 0;
    for (const c of clusters) {
      assert.equal(c.start, at, 'clusters follow one another');
      at += c.count;
      for (let i = c.start; i < c.start + c.count; i++) {
        const v = idx[i];
        for (let k = 0; k < 3; k++) assert.ok(mesh.pos[v * 3 + k] >= c.box[k] && mesh.pos[v * 3 + k] <= c.box[k + 3]);
        assert.ok(c.parts.includes(mesh.flag[v] >> 1));
      }
    }
    assert.equal(at, idx.length);
  }
});

test('a lathe shares smooth rings while keeping every corner of a sharp edge', () => {
  // The two vertical segments meet smoothly, then turn through a right angle.
  const profile = [[1, 0], [1, 1], [1, 2], [2, 2]], options = { closed: false, step: 2 * DEG };
  const joined = new Builder().lathe(profile, 0, TAU, options).toMesh();
  const builder = new Builder();
  for (let s = 1; s < profile.length; s++) builder.lathe([profile[s - 1], profile[s]], 0, TAU, options);
  const separate = builder.toMesh();
  assert.equal(separate.flag.length - joined.flag.length, 181, 'exactly one ring is shared');
  assert.deepEqual(joined.open, separate.open);
  const corners = (mesh) => Array.from(mesh.idx, (v) => [
    ...mesh.pos.subarray(v * 3, v * 3 + 3), ...mesh.nrm.subarray(v * 3, v * 3 + 3), mesh.flag[v],
  ]);
  assert.deepEqual(corners(joined), corners(separate));
});

test('triangles face the way their normals point, however they were made', () => {
  const b = new Builder();
  b.at(scale(-1, 1, 1), (m) => m.box(3, 0, 0, 1, 2, 3)).cyl([0, 0, 0], [0, 2, 0], 1).tube([[0, 0, 0], [4, 0, 0], [4, 4, 0]], 0.3);
  for (const mesh of [...meshes, b.toMesh()]) {
    const { pos, nrm, idx } = mesh;
    for (let t = 0; t < idx.length; t += 3) {
      const [a, c, d] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3];
      const u = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[d + k] - pos[a + k]);
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const facing = n.reduce((sum, x, k) => sum + x * (nrm[a + k] + nrm[c + k] + nrm[d + k]), 0);
      assert.ok(facing >= -1e-9, 'a triangle faces against its normals');
    }
  }
});

test('only closed solids lose their back faces', () => {
  const open = (fn) => { const b = new Builder(); fn(b); return [...new Set(b.toMesh().open)]; };
  const circle = [[1, 0], [2, 0], [2, 1], [1, 1]];
  assert.deepEqual(open((b) => b.box(0, 0, 0, 1, 1, 1)), [0]);
  assert.deepEqual(open((b) => b.cyl([0, 0, 0], [0, 1, 0], 1)), [0]);
  assert.deepEqual(open((b) => b.lathe(circle)), [0]);
  assert.deepEqual(open((b) => b.lathe(circle, 0, 1)), [0], 'a partial sweep is capped');
  assert.deepEqual(open((b) => b.torusArc(3, 0.2, 0, 0, TAU)), [0]);
  assert.deepEqual(open((b) => b.cyl([0, 0, 0], [0, 1, 0], 1, { caps: false })), [1]);
  assert.deepEqual(open((b) => b.lathe(circle, 0, TAU, { closed: false })), [1]);
  assert.deepEqual(open((b) => b.lathe(circle, 0, 1, { caps: false })), [1]);
  assert.deepEqual(open((b) => b.torusArc(3, 0.2, 0, 0, 1)), [1]);
  assert.deepEqual(open((b) => b.flatQuad([0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0])), [1]);
});

test('closed solids really are closed: every edge is shared by two faces that agree', () => {
  // Vertices are compared by position, because faces do not share them.
  const b = new Builder();
  const ring = [[1, 0], [2, 0], [2.5, 1], [1, 1]], plan = [[20, 0], [22, 0], [22, 1], [20, 2]];
  b.box(9, 0, 0, 1, 2, 3).cyl([0, 0, 0], [1, 2, 0], 1, { r1: 0.4 }).tube([[0, 9, 0], [4, 9, 0], [4, 12, 0]], 0.3)
    .lathe(ring, 0.2, 2).annularSector(5, 6, 0, 1, 0, 1).prismXZ(plan, 0, 1);
  // Listed the other way round, a profile or a plan must still make a solid that faces outwards.
  b.at(translate(0, 40, 0), () => b.lathe(ring.toReversed(), 0.2, 2)).at(translate(0, 50, 0), () => b.prismXZ(plan.toReversed(), 0, 1));
  const { pos, idx, open } = b.toMesh();
  assert.ok(open.every((v) => v === 0));
  const at = (i) => [0, 1, 2].map((k) => Math.round(pos[i * 3 + k] * 1e4)).join(), edges = new Map();
  for (let t = 0; t < idx.length; t += 3) for (let k = 0; k < 3; k++) {
    const from = at(idx[t + k]), to = at(idx[t + (k + 1) % 3]);
    if (from === to) continue;
    edges.set(`${from}>${to}`, (edges.get(`${from}>${to}`) ?? 0) + 1);
  }
  let loose = 0;
  for (const [edge, n] of edges) if ((edges.get(edge.split('>').reverse().join('>')) ?? 0) !== n) loose++;
  assert.equal(loose, 0, `${loose} of ${edges.size} edges are not matched`);
  // The volume enclosed by outward-facing triangles is positive, solid by solid.
  for (const make of [(m) => m.lathe(ring, 0, 1), (m) => m.lathe(ring.toReversed(), 0, 1), (m) => m.prismXZ(plan, 0, 1), (m) => m.prismXZ(plan.toReversed(), 0, 1),
    (m) => m.box(0, 0, 0, 1, 1, 1), (m) => m.cyl([0, 0, 0], [0, 0, 2], 1), (m) => m.annularSector(1, 2, 0, 1, 0, 1), (m) => m.tube([[0, 0, 0], [3, 0, 0]], 1)]) {
    const m = new Builder();
    make(m);
    const mesh = m.toMesh(), v = (i) => mesh.pos.subarray(i * 3, i * 3 + 3);
    let volume = 0;
    for (let t = 0; t < mesh.idx.length; t += 3) {
      const [p, q, r] = [v(mesh.idx[t]), v(mesh.idx[t + 1]), v(mesh.idx[t + 2])];
      volume += (p[0] * (q[1] * r[2] - q[2] * r[1]) + p[1] * (q[2] * r[0] - q[0] * r[2]) + p[2] * (q[0] * r[1] - q[1] * r[0])) / 6;
    }
    assert.ok(volume > 0.1, `${make} encloses ${volume}`);
  }
});

test('packing keeps normals to a tenth of a degree and positions exactly', () => {
  const unpack = (v) => [0, 10, 20].map((s) => { const c = (v >> s) & 1023; return Math.max(-1, (c > 511 ? c - 1024 : c) / 511); });
  for (let i = 0; i < 500; i++) {
    const a = i * 2.4, y = 1 - (2 * i + 1) / 500, r = Math.sqrt(1 - y * y), n = [r * Math.cos(a), y, r * Math.sin(a)];
    const p = unpack(packNormal(...n)), l = Math.hypot(...p);
    const angle = Math.acos(Math.min(1, (n[0] * p[0] + n[1] * p[1] + n[2] * p[2]) / l)) / DEG;
    assert.ok(angle < 0.12, `${angle}° off`);
  }
  const mesh = meshes[0], { shape, bytes } = packVertices(mesh);
  assert.equal(bytes, (mesh.pos.length / 3) * 20);
  const flags = new Uint16Array(shape.buffer);
  for (let i = 0; i < mesh.flag.length; i++) {
    assert.deepEqual([shape[i * 4], shape[i * 4 + 1], shape[i * 4 + 2]], [...mesh.pos.subarray(i * 3, i * 3 + 3)]);
    assert.equal(flags[i * 8 + 6], mesh.flag[i]);
  }
});

test('a box with a visible corner is never skipped', () => {
  let kept = 0, skipped = 0;
  for (let az = 0; az < 360; az += 30) {
    const eye = [60 * Math.sin(az * DEG), 20, 60 * Math.cos(az * DEG)];
    const vp = mul(perspective(30 * DEG, 1.6, 1, 500), lookAt(eye, [0, 10, 0], [0, 1, 0])), planes = frustum(vp);
    for (const mesh of meshes) for (const { box } of clusterMesh(mesh).clusters) {
      let inside = false;
      for (let c = 0; c < 8; c++) {
        const [x, y, z, w] = xfPoint4(vp, [box[c & 1 ? 3 : 0], box[c & 2 ? 4 : 1], box[c & 4 ? 5 : 2]]);
        inside ||= w > 0 && Math.abs(x) <= w && Math.abs(y) <= w && Math.abs(z) <= w;
      }
      const visible = boxVisible(planes, box);
      if (inside) assert.ok(visible, 'a cluster in view was skipped');
      if (visible) kept++; else skipped++;
    }
    if (az > 60) break; // enough directions; the model is round
  }
  assert.ok(kept > 100 && skipped > 100, `${kept} kept, ${skipped} skipped`);
});

test('groups of instances are bounded where they stand, and mirrors are noticed', () => {
  const matrices = new Float32Array(16 * 100);
  for (let i = 0; i < 100; i++) matrices.set(translate(i, 0, 0), i * 16);
  const groups = clusterInstances([0, 0, 0, 1, 2, 3], matrices);
  assert.deepEqual(groups.map((g) => [g.start, g.count, ...g.box]), [[0, 81, 0, 0, 0, 81, 2, 3], [81, 19, 81, 0, 0, 100, 2, 3]]);
  assert.equal(hasMirror(matrices), false);
  matrices.set(scale(-1, 1, 1), 16);
  assert.equal(hasMirror(matrices), true);
  const bounds = groups[0].box;
  clusterInstances([0, 0, 0, 1, 2, 3], matrices, groups);
  assert.equal(groups[0].box, bounds, 'the bounds are reused when the instances move');
  assert.deepEqual([...bounds], [-1, 0, 0, 81, 2, 3]);
  matrices.set(translate(1, 0, 0), 16);
  clusterInstances([0, 0, 0, 1, 2, 3], matrices, groups);
  assert.deepEqual([...bounds], [0, 0, 0, 81, 2, 3], 'the box can shrink again');
  assert.equal(boxDistance([0, 0, 0, 1, 1, 1], [0.5, 0.5, 0.5]), 0);
  assert.equal(boxDistance([0, 0, 0, 1, 1, 1], [4, 5, 1]), 5);
});

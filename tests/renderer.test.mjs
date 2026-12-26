// Trace what the renderer submits. Actual pixel comparisons need a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Renderer } from '../src/renderer.js';
import { Builder } from '../src/geometry.js';
import { m4, translate } from '../src/math.js';

const cam = { view: m4(), proj: m4(), pos: [0, 0, 1] };

function stage() {
  const draws = [], resolves = [];
  let program, target;
  // Give resources distinct identities. Record only the commands of interest.
  const gl = new Proxy({
    getParameter: () => 4,
    getProgramParameter: () => true,
    checkFramebufferStatus: () => gl.FRAMEBUFFER_COMPLETE,
    useProgram(p) { program = p; },
    bindFramebuffer(binding, fbo) { if (binding !== gl.READ_FRAMEBUFFER) target = fbo; },
    blitFramebuffer() { resolves.push(target); },
    drawArrays() { draws.push(program); },
    drawElementsInstanced() { draws.push(program); },
  }, {
    get(obj, key) {
      if (key in obj) return obj[key];
      if (key.startsWith('create')) return () => ({});
      return key === key.toUpperCase() ? key : () => {};
    },
  });
  const renderer = new Renderer({ width: 32, height: 32, getContext: () => gl });
  renderer.resize(32, 32);
  const calls = (name) => draws.filter((p) => p === renderer.progs[name].p).length;
  return { renderer, draws, resolves, calls };
}

test('moving frames resolve directly, refinement blends, and a covered view needs only the final pass', () => {
  const { renderer: r, draws, resolves, calls } = stage();
  r.render(cam, { reset: true });
  assert.equal(resolves[0], r.targets.acc);
  assert.equal(calls('copy'), 0);
  r.render(cam);
  assert.equal(resolves[1], r.targets.res);
  assert.equal(calls('copy'), 1);
  draws.length = 0;
  r.present();
  assert.equal(r.sample, 2);
  assert.equal(resolves.length, 2);
  assert.equal(draws.length, 1);
  assert.equal(draws[0], r.progs.final.p);
  r.render(cam, { scale: 0.5 });
  assert.equal(r.sample, 1);
  assert.equal(resolves[2], r.targets.acc);
  assert.equal(calls('copy'), 0);
  r.resize(64, 32);
  draws.length = 0;
  r.present();
  assert.equal(draws.length, 0, 'the old picture is gone after a resize');
});

test('a hidden cluster can reappear in a batch that stayed visible', () => {
  const { renderer: r } = stage();
  r.setMaterials({ steel: { base: '#ffffff' } });
  const context = { pid: 1 }, b = new Builder(context);
  b.box(0, 0, 0, 0.5, 0.5, 0.5);
  context.pid = 2;
  // An open sheet and a closed box always occupy separate clusters.
  b.flatQuad([-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]);
  r.addMesh({ name: 'two parts', material: 'steel', mesh: b.toMesh() });
  for (const [hidden, triangles] of [[[], 14], [[1], 2], [[2], 12], [[1, 2], 0], [[], 14]]) {
    r.setHidden(hidden);
    r.pick(cam, 0, 0, 1, 1);
    assert.equal(r.pickStats.triangles, triangles);
  }
});

test('only visible opaque parts contribute to picking and the see-through highlight', () => {
  const { renderer: r, draws, calls } = stage();
  r.setMaterials({ metal: { base: '#ffffff' }, glass: { base: '#ffffff', alpha: 0.2 } });
  for (const [id, material, x] of [[1, 'metal', 0], [2, 'glass', 0], [3, 'metal', 5]]) {
    const mesh = new Builder({ pid: id }).box(0, 0, 0, 0.5, 0.5, 0.5).toMesh();
    r.addMesh({ name: String(id), material, mesh, matrices: translate(x, 0, 0) });
  }
  for (const [id, hidden, visible] of [[1, [], 1], [2, [], 0], [3, [], 0], [1, [1], 0], [1, [], 1]]) {
    draws.length = 0;
    r.setHidden(hidden);
    r.selected = id;
    r.render(cam, { reset: true });
    r.pick(cam, 0, 0, 1, 1);
    assert.equal(calls('ghost'), visible);
    assert.equal(calls('flat'), visible);
    assert.equal(calls('pick'), hidden.length ? 0 : 1);
  }
});

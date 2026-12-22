// A small software rasteriser, so the tests can ask what a camera really sees.
// It draws part ids instead of colours into a square, low-resolution buffer
// with a depth test. Like the page, it draws both sides of every surface.

import { DEG, clamp, lookAt } from '../src/math.js';

const NEAR_FRACTION = 0.012; // as in matrices() in app.js

/** Flattens a built plant into world-space triangles, using the coarsest level of detail. `skip(part)` leaves batches out, such as glass. */
export function worldTriangles(parts, skip = () => false) {
  const chosen = parts.filter((p) => !skip(p)).map((p) => ({ mesh: p.lods ? p.lods.at(-1) : p.mesh, matrices: p.matrices }));
  const total = chosen.reduce((n, { mesh, matrices }) => n + (mesh.idx.length / 3) * (matrices ? matrices.length / 16 : 1), 0);
  const pos = new Float32Array(total * 9), id = new Uint8Array(total);
  let t = 0;
  for (const { mesh, matrices } of chosen) {
    for (let k = 0; k < (matrices ? matrices.length : 16); k += 16) {
      for (let i = 0; i < mesh.idx.length; i++) {
        const v = mesh.idx[i], x = mesh.pos[v * 3], y = mesh.pos[v * 3 + 1], z = mesh.pos[v * 3 + 2];
        const o = t * 9 + (i % 3) * 3;
        for (let r = 0; r < 3; r++) {
          pos[o + r] = matrices
            ? matrices[k + r] * x + matrices[k + 4 + r] * y + matrices[k + 8 + r] * z + matrices[k + 12 + r]
            : [x, y, z][r];
        }
        if (i % 3 === 2) id[t++] = Math.floor(mesh.flag[v] / 2);
      }
    }
  }
  return { pos, id, count: total };
}

/** Where the camera stands for a view given in degrees and metres. */
export function eyeOf({ az, el, dist, target }) {
  const a = az * DEG, e = el * DEG;
  return [
    target[0] + dist * Math.cos(e) * Math.sin(a),
    target[1] + dist * Math.sin(e),
    target[2] + dist * Math.cos(e) * Math.cos(a),
  ];
}

/**
 * Draws the scene from a view and returns the part id at each pixel, row by row
 * from the top. `halfTan` is the tangent of half the field of view. With `only`
 * set, just that part is drawn, as if nothing stood in front of it.
 */
export function drawIds(scene, view, { size = 96, halfTan, only = -1 }) {
  const ids = new Uint8Array(size * size), depth = new Float32Array(size * size); // depth holds 1 / distance
  const m = lookAt(eyeOf(view), view.target, [0, 1, 0]);
  const near = clamp(view.dist * NEAR_FRACTION, 0.15, 2.5);
  const { pos, id, count } = scene;
  const half = size / 2, f = half / halfTan;
  const poly = new Float64Array(12), corner = new Float64Array(9);

  for (let t = 0; t < count; t++) {
    if (only >= 0 && id[t] !== only) continue;
    let behind = 0;
    for (let i = 0; i < 3; i++) {
      const o = t * 9 + i * 3, x = pos[o], y = pos[o + 1], z = pos[o + 2];
      corner[i * 3] = m[0] * x + m[4] * y + m[8] * z + m[12];
      corner[i * 3 + 1] = m[1] * x + m[5] * y + m[9] * z + m[13];
      const d = -(m[2] * x + m[6] * y + m[10] * z + m[14]);
      corner[i * 3 + 2] = d;
      if (d < near) behind++;
    }
    if (behind === 3) continue;
    // Clip against the near plane, which leaves three or four corners.
    let n = 0;
    for (let i = 0; i < 3; i++) {
      const a = i * 3, b = ((i + 1) % 3) * 3, da = corner[a + 2], db = corner[b + 2];
      if (da >= near) {
        poly[n * 3] = corner[a]; poly[n * 3 + 1] = corner[a + 1]; poly[n * 3 + 2] = da; n++;
      }
      if ((da >= near) !== (db >= near)) {
        const k = (near - da) / (db - da);
        poly[n * 3] = corner[a] + (corner[b] - corner[a]) * k;
        poly[n * 3 + 1] = corner[a + 1] + (corner[b + 1] - corner[a + 1]) * k;
        poly[n * 3 + 2] = near;
        n++;
      }
    }
    for (let i = 0; i < n; i++) {
      const w = 1 / poly[i * 3 + 2];
      poly[i * 3] = half + poly[i * 3] * w * f;
      poly[i * 3 + 1] = half - poly[i * 3 + 1] * w * f;
      poly[i * 3 + 2] = w;
    }
    for (let i = 1; i + 1 < n; i++) fill(0, i * 3, i * 3 + 3, id[t]);
  }
  return ids;

  function fill(a, b, c, part) {
    const ax = poly[a], ay = poly[a + 1], bx = poly[b], by = poly[b + 1], cx = poly[c], cy = poly[c + 1];
    const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (area === 0) return;
    const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx) - 0.5)), x1 = Math.min(size - 1, Math.floor(Math.max(ax, bx, cx) - 0.5));
    const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy) - 0.5)), y1 = Math.min(size - 1, Math.floor(Math.max(ay, by, cy) - 0.5));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5;
        const u = ((cx - bx) * (py - by) - (cy - by) * (px - bx)) / area;
        const v = ((ax - cx) * (py - cy) - (ay - cy) * (px - cx)) / area;
        const w = 1 - u - v;
        if (u < 0 || v < 0 || w < 0) continue;
        const d = u * poly[a + 2] + v * poly[b + 2] + w * poly[c + 2]; // 1 / distance is linear on screen
        const o = y * size + x;
        if (d > depth[o]) { depth[o] = d; ids[o] = part; }
      }
    }
  }
}

// How the renderer's geometry is stored and which of it is worth drawing.
//
// Each material of the model is one batch. Its triangles are sorted into small
// clusters of neighbours, and every cluster knows its bounding box and the parts
// it holds. A pass then draws only the clusters its camera or its light can see,
// joining clusters that follow one another into a single draw call. Clusters of
// closed solids are kept apart from open sheets, so that the back faces of the
// solids, which can never be seen, are not drawn either.
//
// Nothing here touches WebGL, so the tests can check it.

const CLUSTER = 2400; // a cluster is split until it has no more triangles than this ...
const SMALLEST = 3; // ... or is no longer than this, in metres
const INSTANCES = 81; // instances to a cluster: one bay of ice baskets

/** Packs a unit vector into 32 bits, 10 to a component (INT_2_10_10_10_REV). */
export function packNormal(x, y, z) {
  const q = (v) => Math.round(Math.max(-1, Math.min(1, v)) * 511) & 1023;
  return (q(x) | (q(y) << 10) | (q(z) << 20)) >>> 0;
}

/**
 * The vertex data as uploaded, 20 bytes a vertex: position and part flag in one
 * buffer, which is all that the depth, shadow and picking passes read, and the
 * normal in another.
 */
export function packVertices({ pos, nrm, flag }) {
  const count = pos.length / 3;
  const shape = new ArrayBuffer(count * 16), f = new Float32Array(shape), u = new Uint16Array(shape);
  const normals = new Uint32Array(count);
  for (let i = 0; i < count; i++) {
    f[i * 4] = pos[i * 3];
    f[i * 4 + 1] = pos[i * 3 + 1];
    f[i * 4 + 2] = pos[i * 3 + 2];
    u[i * 8 + 6] = flag[i];
    normals[i] = packNormal(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]);
  }
  return { shape: f, normals, bytes: shape.byteLength + normals.byteLength };
}

function emptyBox(box = new Float32Array(6)) {
  box[0] = box[1] = box[2] = Infinity;
  box[3] = box[4] = box[5] = -Infinity;
  return box;
}
function growBox(box, x, y, z) {
  if (x < box[0]) box[0] = x;
  if (y < box[1]) box[1] = y;
  if (z < box[2]) box[2] = z;
  if (x > box[3]) box[3] = x;
  if (y > box[4]) box[4] = y;
  if (z > box[5]) box[5] = z;
}

/**
 * Sorts a mesh's triangles into clusters. Returns the reordered index list and
 * the clusters, in the order they lie in it: { start, count, box, parts, open }.
 */
export function clusterMesh({ pos, flag, idx, open }) {
  const total = idx.length / 3;
  // Small batches never need a split, so they need no centroids either.
  const centre = total > CLUSTER ? new Float32Array(idx.length) : null;
  if (centre) for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    for (let k = 0; k < 3; k++) centre[t + k] = (pos[a + k] + pos[b + k] + pos[c + k]) / 3;
  }
  const order = new Uint32Array(total);
  const out = pos.length / 3 < 65536 ? new Uint16Array(idx.length) : new Uint32Array(idx.length);
  const clusters = [];
  function partition(from, to) {
    const bounds = emptyBox();
    for (let i = from; i < to; i++) {
      const t = order[i] * 3;
      growBox(bounds, centre[t], centre[t + 1], centre[t + 2]);
    }
    const x = bounds[3] - bounds[0], y = bounds[4] - bounds[1], z = bounds[5] - bounds[2];
    if (Math.max(x, y, z) <= SMALLEST) return from;
    const axis = x >= y && x >= z ? 0 : y >= z ? 1 : 2;
    const middle = (bounds[axis] + bounds[axis + 3]) / 2;
    let a = from, b = to - 1;
    while (a <= b) {
      if (centre[order[a] * 3 + axis] < middle) a++;
      else { const held = order[a]; order[a] = order[b]; order[b--] = held; }
    }
    return a;
  }
  function split(from, to, isOpen) {
    if (from === to) return;
    if (to - from > CLUSTER) {
      const a = partition(from, to);
      if (a > from && a < to) {
        split(from, a, isOpen);
        split(a, to, isOpen);
        return;
      }
    }
    const box = emptyBox(), parts = new Set();
    for (let i = from; i < to; i++) {
      const t = order[i] * 3;
      // All three corners of a triangle carry the same part flag.
      parts.add(flag[idx[t]] >> 1);
      for (let k = 0; k < 3; k++) {
        const v = idx[t + k];
        out[i * 3 + k] = v;
        growBox(box, pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]);
      }
    }
    clusters.push({ start: from * 3, count: (to - from) * 3, box, parts: [...parts], open: isOpen });
  }
  let closed = 0, end = total;
  for (let t = 0; t < total; t++) if (open?.[t] ?? 1) order[--end] = t; else order[closed++] = t;
  split(0, closed, false);
  split(closed, total, true);
  return { idx: out, clusters };
}

/** Refit the instance groups' bounding boxes in place as the model moves. */
export function clusterInstances(box, matrices, groups = []) {
  const m = matrices, total = matrices.length / 16;
  for (let g = 0; g * INSTANCES < total; g++) {
    const start = g * INSTANCES, count = Math.min(INSTANCES, total - start);
    const group = (groups[g] ||= { start, count, box: new Float32Array(6) });
    const bounds = emptyBox(group.box);
    for (let i = start * 16; i < (start + count) * 16; i += 16) {
      for (let c = 0; c < 8; c++) {
        const x = box[c & 1 ? 3 : 0], y = box[c & 2 ? 4 : 1], z = box[c & 4 ? 5 : 2];
        growBox(bounds,
          m[i] * x + m[i + 4] * y + m[i + 8] * z + m[i + 12],
          m[i + 1] * x + m[i + 5] * y + m[i + 9] * z + m[i + 13],
          m[i + 2] * x + m[i + 6] * y + m[i + 10] * z + m[i + 14]);
      }
    }
  }
  return groups;
}

/** True if any instance is mirrored, which turns its triangles inside out. */
export function hasMirror(matrices) {
  for (let i = 0; i < matrices.length; i += 16) {
    const [a, b, c, , d, e, f, , g, h, k] = matrices.subarray(i, i + 11);
    if (a * (e * k - f * h) - d * (b * k - c * h) + g * (b * f - c * e) < 0) return true;
  }
  return false;
}

/** The six planes of a view-projection matrix, pointing inwards, as 24 numbers. */
export function frustum(vp, out = new Float32Array(24)) {
  for (let i = 0; i < 6; i++) {
    const row = i >> 1, sign = i & 1 ? -1 : 1;
    for (let c = 0; c < 4; c++) out[i * 4 + c] = vp[c * 4 + 3] + sign * vp[c * 4 + row];
  }
  return out;
}

/** False only if the box lies wholly outside one of the planes. */
export function boxVisible(planes, box) {
  for (let i = 0; i < 24; i += 4) {
    const a = planes[i], b = planes[i + 1], c = planes[i + 2];
    if (a * box[a > 0 ? 3 : 0] + b * box[b > 0 ? 4 : 1] + c * box[c > 0 ? 5 : 2] + planes[i + 3] < 0) return false;
  }
  return true;
}

/** Distance from a point to a box, 0 inside it. */
export function boxDistance(box, p) {
  const d = (k) => Math.max(box[k] - p[k], 0, p[k] - box[k + 3]);
  return Math.hypot(d(0), d(1), d(2));
}

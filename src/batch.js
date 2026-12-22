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

const emptyBox = () => new Float32Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]);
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
  const centre = new Float32Array(total * 3);
  for (let t = 0; t < total; t++) {
    for (let k = 0; k < 3; k++) centre[t * 3 + k] = (pos[idx[t * 3] * 3 + k] + pos[idx[t * 3 + 1] * 3 + k] + pos[idx[t * 3 + 2] * 3 + k]) / 3;
  }
  const order = new Uint32Array(total);
  const out = pos.length / 3 < 65536 ? new Uint16Array(idx.length) : new Uint32Array(idx.length);
  const clusters = [];
  function split(from, to, isOpen) {
    if (from === to) return;
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = from; i < to; i++) for (let k = 0; k < 3; k++) {
      const v = centre[order[i] * 3 + k];
      if (v < lo[k]) lo[k] = v;
      if (v > hi[k]) hi[k] = v;
    }
    const size = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]];
    const axis = size[0] >= size[1] && size[0] >= size[2] ? 0 : size[1] >= size[2] ? 1 : 2;
    if (to - from > CLUSTER && size[axis] > SMALLEST) {
      const middle = (lo[axis] + hi[axis]) / 2;
      let a = from, b = to - 1;
      while (a <= b) {
        if (centre[order[a] * 3 + axis] < middle) a++;
        else { const held = order[a]; order[a] = order[b]; order[b--] = held; }
      }
      if (a > from && a < to) {
        split(from, a, isOpen);
        split(a, to, isOpen);
        return;
      }
    }
    const box = emptyBox(), parts = new Set();
    for (let i = from; i < to; i++) for (let k = 0; k < 3; k++) {
      const v = idx[order[i] * 3 + k];
      out[i * 3 + k] = v;
      growBox(box, pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]);
      parts.add(flag[v] >> 1);
    }
    clusters.push({ start: from * 3, count: (to - from) * 3, box, parts: [...parts], open: isOpen });
  }
  let closed = 0, end = total;
  for (let t = 0; t < total; t++) if (open?.[t] ?? 1) order[--end] = t; else order[closed++] = t;
  split(0, closed, false);
  split(closed, total, true);
  return { idx: out, clusters };
}

/** Bounding boxes of consecutive groups of instances of a mesh. */
export function clusterInstances(box, matrices, groups = []) {
  const total = matrices.length / 16;
  for (let g = 0; g * INSTANCES < total; g++) {
    const start = g * INSTANCES, count = Math.min(INSTANCES, total - start);
    const group = (groups[g] ||= { start, count, box: null });
    group.box = emptyBox();
    for (let i = start; i < start + count; i++) {
      const m = matrices.subarray(i * 16, i * 16 + 16);
      for (let c = 0; c < 8; c++) {
        const x = box[c & 1 ? 3 : 0], y = box[c & 2 ? 4 : 1], z = box[c & 4 ? 5 : 2];
        growBox(group.box, m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]);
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

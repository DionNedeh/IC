// Pure camera and timeline helpers. The UI supplies elapsed time in seconds.
import { DEG, TAU, clamp, lerp, smoothstep } from './math.js';

export const PRESETS = {
  front: { az: 0, el: 5, dist: 'fit', target: [0, 27, 0] },
  above: { az: 12, el: 78, dist: 'fit', target: [0, 18, 0] },
  exterior: { az: 157, el: 19, dist: 'fit', target: [0, 25, 0] },
};

export function cameraFlight(from, to) {
  // A fixed duration avoids the long tail of exponential interpolation. Keep
  // the target moving smoothly while the camera eases out of a close-up.
  const az = to.az + TAU * Math.round((from.az - to.az) / TAU);
  const orbit = Math.hypot(az - from.az, to.el - from.el);
  const shift = Math.hypot(to.tx - from.tx, to.ty - from.ty, to.tz - from.tz);
  const zoom = Math.abs(Math.log(to.dist / from.dist));
  const duration = clamp(0.52 + orbit * 0.25 + zoom * 0.19 + shift * 0.012, 0.52, 1.45);
  const lift = Math.min(1, orbit / (90 * DEG) + shift / 30) * Math.min(16, shift * 0.55);
  const start = { ...from }, end = { ...to, az };
  return {
    end, duration,
    at(elapsed, out) {
      if (elapsed >= duration) return Object.assign(out, end);
      const t = smoothstep(0, duration, elapsed);
      for (const key of ['az', 'el', 'tx', 'ty', 'tz']) out[key] = lerp(start[key], end[key], t);
      out.dist = start.dist * Math.pow(end.dist / start.dist, t) + 4 * lift * t * (1 - t);
      return out;
    },
  };
}

// Positions are absolute, so a backwards seek produces the same door pose.
// The local close-ups use the same hinges as the full sequence.
export function doorPoseAt(t, fade, demo, amount) {
  if (demo === 'inlet') return [smoothstep(0, 1, amount), 0, 0];
  if (demo === 'deck') return [0, smoothstep(0, 0.72, amount), smoothstep(0.28, 1, amount)];
  return [smoothstep(1.2, 2.4, t) * fade, smoothstep(4.6, 6.2, t) * fade, smoothstep(5.6, 7.4, t) * fade];
}

// Arrange one column of labels. Push neighbours apart, then pull the column
// back up from the lower edge without changing the anchors' vertical order.
export function placeLabels(column, top, bottom, gap) {
  column.sort((a, b) => a.y - b.y);
  const step = Math.min(gap, (bottom - top) / Math.max(1, column.length - 1));
  let y = top;
  for (const c of column) {
    c.labelY = Math.max(y, c.y);
    y = c.labelY + step;
  }
  y = bottom;
  for (let i = column.length - 1; i >= 0; i--) {
    column[i].labelY = Math.min(y, column[i].labelY);
    y = column[i].labelY - step;
  }
}

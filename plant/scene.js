// How the renderer should treat the whole-plant model: its extent, its ground,
// and how much of it the detailed shadow map covers.

import { clamp } from '../src/math.js';

export const SCENE = { bounds: [[-215, -15, -240], [260, 156, 170]], ground: 0, floor: { grid: 10, fade: [230, 420] } };

/** Radius of the area with detailed shadows, for a camera at this distance. */
export const focusFor = (dist) => clamp(dist * 0.62, 24, 260);

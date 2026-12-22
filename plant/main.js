// The whole-plant page: its model, its text and what moves in it, handed to the
// application shell that it shares with the ice condenser page.

import { startApp } from '../src/app.js';
import { el, icon } from '../src/dom.js';
import { createModel, MATERIALS } from './model/index.js';
import { PARTS, PART_ID, PART_AREA, AREAS } from './parts.js';
import { SCENE } from './scene.js';
import { animate } from './motion.js';
import * as content from './content.js';

startApp({
  hook: '__plant',
  model: { create: createModel, MATERIALS, PARTS, PART_ID, groups: AREAS, groupOf: PART_AREA },
  text: content,
  presets: content.PRESETS,
  frame: { width: 150, height: 92 },
  limits: { pan: [[-215, -14, -235], [420, 170, 165]], dist: [6, 900], beyond: 1100 },
  scene: SCENE,
  shader: { defines: ['SITE'] }, // the surfaces only this page has
  partLinks: (key) => (key === 'iceCondenser' ? [el('a', { class: 'page-link', href: '../' }, 'The ice condenser page', icon('next'))] : []),
  animate,
});

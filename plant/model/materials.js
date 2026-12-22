// Materials of the whole-plant model, on top of those it shares with the ice
// condenser model. `type` selects a surface pattern in src/shaders.js; types 10
// and up are compiled in only for this page. `alpha` below 1 is see-through.

import { MATERIALS as SHARED } from '../../src/materials.js';

export const MATERIALS = {
  ...SHARED,
  ground: { base: '#162634', rough: 0.9, type: 5, shadow: false },
  river: { base: '#0a3850', rough: 0.55, type: 14, shadow: false },
  earth: { base: '#22323f', cut: '#3b5163', rough: 0.95, type: 15 },
  road: { base: '#26384a', rough: 0.95, shadow: false },
  shell: { base: '#8f979c', cut: '#cbd7dc', rough: 0.9, type: 12 }, // cooling tower
  cladding: { base: '#4c6a7f', cut: '#9fc0d0', rough: 0.55, coat: 0.2, type: 10 },
  siding: { base: '#8396a3', cut: '#cbd7dc', rough: 0.6, coat: 0.15, type: 10 },
  duct: { base: '#a3adb5', rough: 0.45, metal: 0.6 },
  roofing: { base: '#36444f', cut: '#9fb2bf', rough: 0.9 },
  steel: { base: '#4a5964', rough: 0.55, metal: 0.4 },
  grating: { base: '#55636e', rough: 0.7, metal: 0.3 },
  poolWall: { base: '#a9b6bd', cut: '#cbd7dc', rough: 0.35, metal: 0.5 }, // stainless lining on concrete
  poolWater: { base: '#1487c4', rough: 0.08, coat: 0.6, type: 4, alpha: 0.42, emis: [0.004, 0.05, 0.1] },
  glass: { base: '#7fb6cc', rough: 0.05, coat: 1, alpha: 0.2 },
  fuel: { base: '#a8bcc6', rough: 0.35, metal: 0.8, type: 11, emis: [0.005, 0.05, 0.1] },
  hotFuel: { base: '#a8d4ea', rough: 0.35, metal: 0.5, type: 11, emis: [0.05, 0.42, 0.8] },
  rack: { base: '#5f7480', rough: 0.45, metal: 0.7 },
  casing: { base: '#7f95a3', cut: '#c3dbe6', rough: 0.4, coat: 0.45 },
  rotor: { base: '#b9c2c8', rough: 0.28, metal: 1 },
  blade: { base: '#cfd6da', rough: 0.3, metal: 0.95 },
  machine: { base: '#2f7f78', rough: 0.42, coat: 0.5 }, // painted pumps and drives
  machineBlue: { base: '#2f6c9c', rough: 0.42, coat: 0.5 },
  engine: { base: '#4d7a4a', rough: 0.45, coat: 0.45 },
  copper: { base: '#c0713a', rough: 0.35, metal: 1 },
  porcelain: { base: '#8a5138', rough: 0.25, coat: 0.8 },
  bus: { base: '#d5dade', rough: 0.35, metal: 0.9 },
  transformer: { base: '#73858f', rough: 0.5, coat: 0.3 },
  steamPipe: { base: '#d8d2c4', rough: 0.5, metal: 0.3 },
  feedPipe: { base: '#3f86b8', rough: 0.4, coat: 0.5 },
  coolPipe: { base: '#1f9c8d', rough: 0.4, coat: 0.5 },
  boratePipe: { base: '#8a7fb8', rough: 0.4, coat: 0.5 },
  oilPipe: { base: '#a9853a', rough: 0.4, coat: 0.5 },
  fire: { base: '#a8322a', rough: 0.45, coat: 0.5 },
  cask: { base: '#b9c0c4', cut: '#dbe4e8', rough: 0.85, type: 1 },
  drum: { base: '#c99a2b', rough: 0.45, coat: 0.4 },
  desk: { base: '#3b4a56', rough: 0.6 },
  roomWall: { base: '#93a3ae', rough: 0.85, emis: [0.016, 0.024, 0.032] }, // the far wall of a deep room, faintly lit so that things stand out against it
  floorTile: { base: '#66757f', rough: 0.6 },
  board: { base: '#24323d', rough: 0.45, type: 16 }, // panels of instruments and lamps
  screen: { base: '#0d2430', rough: 0.2, emis: [0.05, 0.3, 0.42] },
  lampGreen: { base: '#1c5a34', rough: 0.4, emis: [0.05, 0.9, 0.3] },
  lampRed: { base: '#5a1c1c', rough: 0.4, emis: [1.3, 0.12, 0.06] },
  lampWarm: { base: '#e8dcc0', rough: 0.4, emis: [1.1, 0.95, 0.7] },
  fill: { base: '#6f93a0', cut: '#a8d2df', rough: 0.7, type: 13 },
  tubes: { base: '#b98c5a', cut: '#b98c5a', rough: 0.35, metal: 0.8, type: 13 },
  screenMesh: { base: '#5f7885', rough: 0.5, metal: 0.4, alpha: 0.45, shadow: false },
  mesh: { base: '#8fa3b0', rough: 0.6, alpha: 0.16, shadow: false },
  fence: { base: '#7d8b96', rough: 0.5, metal: 0.6 },
};

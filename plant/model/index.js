// Assembles the whole-plant model.

import { createKit } from './kit.js';
import { MATERIALS } from './materials.js';
import { buildReactor } from './reactor.js';
import { buildAuxiliary } from './auxiliary.js';
import { buildFuel } from './fuel.js';
import { buildTurbine } from './turbine.js';
import { buildElectrical } from './electrical.js';
import { buildSite } from './site.js';

export { MATERIALS };

export function createModel() {
  const kit = createKit();
  const areas = [buildReactor(kit), buildAuxiliary(kit), buildFuel(kit), buildTurbine(kit), buildElectrical(kit), buildSite(kit)];
  const moves = {};
  return {
    steps: areas.flatMap((a) => a.steps),
    finish() {
      for (const a of areas) Object.assign(moves, a.moves);
      return { ...kit.finish(), moves };
    },
  };
}

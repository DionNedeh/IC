// Everything there is to read on the whole-plant page, put together from the
// text of each area and the views in views.js.

import { useSources } from '../src/cite.js';
import { SOURCES } from './sources.js';
import * as views from './views.js';
import * as reactor from './text/reactor.js';
import * as fuel from './text/fuel.js';
import * as auxiliary from './text/auxiliary.js';
import * as turbine from './text/turbine.js';
import * as electrical from './text/electrical.js';
import * as site from './text/site.js';

useSources(SOURCES); // what a citation such as 'wtsm-steam@7.1-3' refers to on this page

const areas = [reactor, fuel, auxiliary, turbine, electrical, site];
const gather = (name) => Object.assign({}, ...areas.map((a) => a[name]));

export const PART_INFO = {
  ...gather('INFO'),
};
export const PART_DETAIL = gather('DETAIL');
export const { PART_VIEWS, ANCHORS, LABEL_PARTS, VIEW_LABELS, LAYERS, PRESETS } = views;

/** The tour: the way the energy goes, then what looks after the plant, then its fuel and its surroundings. */
const ORDER = [
  'overview', 'energy', 'containment', 'core', 'steamgen', 'steam', 'turbine', 'condenser', 'feedwater', 'generator', 'grid', 'tower', 'riverside',
  'chemistry', 'emergency', 'controlroom', 'diesels', 'blackout', 'refuelling', 'pool', 'waste', 'site',
];
const LINKS = {
  overview: [['../', 'The ice condenser, up close']],
  containment: [['../', 'Open the ice condenser page']],
};
const text = gather('STOPS');
export const STOPS = ORDER.map((id) => {
  const { detail, ...stop } = text[id];
  return { id, ...stop, ...views.STOP_MOTION[id], ...(LINKS[id] && { links: LINKS[id] }), view: views.STOP_VIEWS[id], callouts: views.CALLOUTS[id] };
});
export const STOP_DETAIL = Object.fromEntries(ORDER.map((id) => [id, text[id].detail]));

const CHAPTER_ORDER = ['energy', 'core', 'primary', 'turbine', 'electricity', 'heatsink', 'auxiliary', 'safety', 'blackout', 'control', 'fuel', 'people', 'others'];
const chapters = Object.fromEntries(areas.flatMap((a) => a.CHAPTERS).map((c) => [c.id, c]));
export const CHAPTERS = CHAPTER_ORDER.map((id) => chapters[id]);
// The same term can come up in two areas. The first explanation is kept.
export const GLOSSARY = [...new Map(areas.flatMap((a) => a.GLOSSARY).reverse().map(([term, meaning]) => [term.toLowerCase(), [term, meaning]])).values()]
  .sort((a, b) => a[0].localeCompare(b[0]));

export const NOTE = 'For fun and education only, not an authoritative source. A representative plant: buildings are moved apart and cut open to show what is in them, and many sizes are approximate.';

export const ADVISORY = 'This cutaway is for fun and for education only. It is not an established or authoritative information source, and it must not be used for engineering, safety, security, operational or regulatory purposes. Every effort has been made to keep it accurate and to trace its figures to the public documents listed under Sources, but it is a simplified, representative model of no specific plant, the figures vary from unit to unit, and it may contain mistakes. Where accuracy matters, go to the sources.';

export { SOURCES };

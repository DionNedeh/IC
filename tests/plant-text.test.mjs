// Checks what there is to read on the whole-plant page, and that the page, its
// text and its views agree with one another.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PARTS, PART_ID, PART_AREA, AREAS } from '../plant/parts.js';
import * as content from '../plant/content.js';
import { STOP_MOTION } from '../plant/views.js';
import { BLACKOUT, REFUELLING } from '../plant/motion.js';
import { parseCite, citeUrl, citeLabel } from '../src/cite.js';
import { textChecks } from './text.mjs';

const { STOPS, STOP_DETAIL, PART_INFO, PART_DETAIL, ANCHORS, LABEL_PARTS, VIEW_LABELS, LAYERS, CHAPTERS, GLOSSARY, SOURCES, NOTE, ADVISORY } = content;
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const partKeys = PARTS.slice(1).map(([key]) => key);
const sequences = { blackout: BLACKOUT, refuelling: REFUELLING };
const text = textChecks({
  partKeys, stopIds: STOPS.map((s) => s.id), chapterIds: CHAPTERS.map((c) => c.id),
  isStep: (key) => { const [id, step] = String(key).split('/'); return step in (sequences[id]?.seek ?? {}); },
});

test('every part has a name, an area, a description and sourced detail', () => {
  assert.equal(PARTS[0][0], 'none', 'id 0 is reserved for "nothing"');
  assert.ok(PARTS.length <= 128, 'part ids index a 128-bit mask in the shaders');
  assert.equal(new Set(PARTS.map(([, name]) => name)).size, PARTS.length, 'no two parts share a name');
  assert.deepEqual(Object.keys(PART_INFO).sort(), [...partKeys].sort());
  for (const key of partKeys) {
    assert.ok(PART_AREA[key] in AREAS, `${key} belongs to an area`);
    text.checkText(PART_INFO[key], key, 60);
  }
  text.checkParts(PART_DETAIL);
});

test('every tour stop is complete, and has sourced detail', () => {
  for (const stop of STOPS) {
    text.checkText(stop.title, stop.id);
    assert.ok(stop.body.length && stop.figures.length >= 2 && stop.sources.length >= 2, `${stop.id} has text, figures and sources`);
    for (const p of stop.body) text.checkText(p, `${stop.id} body`, 40);
    for (const [value, label] of stop.figures) { text.checkText(value, `${stop.id} figure`, 1); text.checkText(label, `${stop.id} figure label`); }
    for (const id of stop.sources) text.used.add(parseCite(id).source.id);
    assert.ok(stop.callouts.length >= 4, `${stop.id} has labels`);
  }
  assert.deepEqual(Object.keys(STOP_MOTION).filter((id) => !STOPS.some((s) => s.id === id)), []);
  text.checkStops(STOP_DETAIL);
});

test('labels point at something, and belong to a part', () => {
  const lists = [...STOPS.map((s) => [s.id, s.callouts]), ...Object.entries(VIEW_LABELS)];
  for (const [where, labels] of lists) for (const [anchor, label] of labels) {
    assert.ok(ANCHORS[anchor]?.length === 3, `${where} uses unknown anchor "${anchor}"`);
    assert.ok(PART_ID[LABEL_PARTS[anchor] || anchor], `${where} label "${label}" belongs to no part`);
  }
  const used = new Set(lists.flatMap(([, labels]) => labels.map(([anchor]) => anchor)));
  for (const key of Object.keys(ANCHORS)) assert.ok(used.has(key), `anchor "${key}" is never used`);
});

test('sequences have a time for each step, in order and within the slider', () => {
  for (const [id, { length, starts, seek }] of Object.entries(sequences)) {
    const stop = STOPS.find((s) => s.sequence === id);
    assert.ok(stop && stop.steps.length === starts.length && seek.length === starts.length, `${id} steps match`);
    starts.forEach((t, i) => assert.ok(t <= seek[i] && seek[i] < (starts[i + 1] ?? length), `${id} step ${i}`));
  }
});

test('layers name real parts, and no part is in two layers', () => {
  const all = LAYERS.flatMap((l) => l.parts);
  assert.equal(new Set(all).size, all.length);
  for (const key of all) assert.ok(PART_ID[key], `layer part "${key}"`);
});

test('the handbook is complete, sourced and can be drawn', () => {
  text.checkHandbook({ CHAPTERS, GLOSSARY });
  text.checkDrawing(CHAPTERS, { links: 400, buttons: 25 });
});

test('sources are complete, all are used, and the README lists them', () => {
  const readme = read('../plant/README.md'), ids = new Set(), urls = new Set();
  for (const s of SOURCES) {
    assert.ok(s.id && !ids.has(s.id) && !urls.has(s.url), `source "${s.id}" is listed once`);
    ids.add(s.id); urls.add(s.url);
    for (const key of ['short', 'title', 'publisher', 'note']) text.checkText(s[key], `source ${s.id} ${key}`);
    assert.match(s.url, /^https:\/\/\S+$/);
    assert.ok(text.used.has(s.id), `source "${s.id}" is never cited`);
    assert.ok(readme.includes(`(${s.url})`), `plant/README.md does not link source "${s.id}"`);
  }
  assert.match(ADVISORY, /not an established or authoritative information source/);
  assert.match(NOTE, /education/);
});

test('a printed page number becomes a label, and a link where the page of the PDF is known', () => {
  assert.equal(citeLabel('wtsm-steam@7.1-3'), 'Training manual 7.1, p. 7.1-3');
  const { source } = parseCite('wtsm-steam@7.1-3');
  assert.equal(citeUrl('wtsm-steam@7.1-3'), source.first ? `${source.url}#page=${source.first + 2}` : source.url);
  assert.match(citeLabel('wbn-ufsar5@Table 5.1-1, sheet 1'), /, Table 5\.1-1, sheet 1$/);
});

test('both pages have every element that the shared code looks up, and lead to each other', () => {
  const home = read('../index.html'), plant = read('../plant/index.html');
  const ids = (html) => [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(ids(plant).filter((id) => id !== 'link-home'), ids(home).filter((id) => id !== 'link-plant'));
  assert.match(home, /<a id="link-plant" class="page-link" href="plant\/"/);
  assert.match(plant, /<a id="link-home" class="page-link" href="\.\.\/"/);
  const views = [...plant.matchAll(/data-view="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(views.sort(), ['tour', ...Object.keys(content.PRESETS)].sort());
  const css = read('../css/style.css'), motion = read('../plant/motion.js');
  for (const [, name] of motion.matchAll(/\['([a-z-]+)', '[A-Z]/g)) assert.ok(css.includes(`.legend .${name}::before`), `legend colour "${name}"`);
});

// Checks the in-depth text: that every statement carries a source that exists,
// with a page that exists, and that every link inside the page leads somewhere.
// Whether a page really says what the text says is not something a test can
// tell; the README says how that was checked.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PARTS } from '../src/plant.js';
import { STOPS, SOURCES, STEP_SEEK } from '../src/content.js';
import { PART_DETAIL, STOP_DETAIL } from '../src/detail.js';
import { CHAPTERS, GLOSSARY } from '../src/handbook.js';
import { parseCite, citeUrl, citeLabel } from '../src/cite.js';
import { logPosition, timeLabel, exactTime } from '../src/charts.js';
import { textChecks } from './text.mjs';
import { iceHeat, iceHeatWidget, COOK_ICE, FULL_POWER } from '../src/iceheat.js';

const partKeys = PARTS.slice(1).map(([key]) => key);
const stopIds = STOPS.map((s) => s.id);
const chapterIds = CHAPTERS.map((c) => c.id);
const text = textChecks({
  partKeys, stopIds, chapterIds, isStep: (key) => key in STEP_SEEK, widgets: { iceHeat: iceHeatWidget },
});
const { used, checkCites } = text;

test('every part has sourced detail, and its links lead somewhere', () => text.checkParts(PART_DETAIL));
test('every tour stop has sourced detail and a chapter to read on in', () => text.checkStops(STOP_DETAIL));
test('the handbook is complete: every block is a known kind, sourced, and its links work', () => text.checkHandbook({ CHAPTERS, GLOSSARY }));
test('every block can be drawn, with all of its text, and its buttons say where they lead', () => text.checkDrawing(CHAPTERS, { links: 500, buttons: 20 }));

test('no source is listed without being used', () => {
  checkCites(COOK_ICE.cite, 'ice heat');
  checkCites(FULL_POWER.cite, 'ice heat');
  for (const stop of STOPS) for (const id of stop.sources) used.add(id);
  // General reading, offered as such in the note beside it.
  const background = ['wtsm', 'wtsm-eccs', 'vessel-notice'];
  for (const { id } of SOURCES) assert.ok(used.has(id) || background.includes(id), `source "${id}" is never cited`);
});

test('citations become links to the page they name', () => {
  assert.equal(citeUrl('mcguire-ufsar:92'), 'https://www.nrc.gov/docs/ML2030/ML20309A729.pdf#page=92');
  assert.equal(citeLabel('mcguire-ufsar:92'), 'McGuire UFSAR ch. 6, p. 92');
  assert.doesNotMatch(citeUrl('loviisa'), /#/);
  for (const bad of ['nowhere:3', 'mcguire-ufsar:0', 'mcguire-ufsar:x', 'mcguire-ufsar:']) assert.throws(() => parseCite(bad), bad);
});

test('time is placed and written sensibly on a logarithmic axis', () => {
  assert.equal(logPosition(0, 1, 100), 0);
  assert.equal(logPosition(10, 1, 100), 0.5);
  assert.equal(logPosition(1e6, 1, 100), 1);
  const written = { 0: '0', 0.05: '0.05 s', 10: '10 s', 300: '5 min', 3600: '1 h', 5283: '1 h 28 min', 7199: '2 h', 172800: '2 days' };
  for (const [t, text] of Object.entries(written)) assert.equal(timeLabel(Number(t)), text);
  assert.deepEqual([0.5, 90, 300, 3628, 5283.4].map(exactTime), ['0.5 s', '90 s', '5 min', '1 h 28 s', '1 h 28 min 3.4 s']);
});

test('the ice calculator reproduces the figure it is based on', () => {
  const h = iceHeat(COOK_ICE.lb);
  assert.ok(Math.abs(h.btu - COOK_ICE.btu) < 1);
  assert.ok(Math.abs(h.tonnes - 998) < 1);
  // 262 Btu/lb: 144 to melt a pound of ice, and the rest to warm the water.
  assert.ok(h.btu / COOK_ICE.lb > 144 && h.btu / COOK_ICE.lb < 144 + 180);
  assert.ok(Math.abs(iceHeat(2 * COOK_ICE.lb).btu / h.btu - 2) < 1e-9);
});

test('element ids used by the handbook exist', () => {
  const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const html = read('../index.html');
  const ids = [...read('../src/reader.js').matchAll(/\$\('([^']+)'\)/g)].map((m) => m[1]);
  assert.ok(ids.length > 5);
  for (const id of ids) assert.ok(html.includes(`id="${id}"`), `reader.js looks up #${id}, which is not in index.html`);
});

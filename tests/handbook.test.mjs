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
import { drawBlock } from '../src/blocks.js';
import { iceHeat, iceHeatWidget, COOK_ICE, FULL_POWER } from '../src/iceheat.js';

const partKeys = PARTS.slice(1).map(([key]) => key);
const stopIds = STOPS.map((s) => s.id);
const chapterIds = CHAPTERS.map((c) => c.id);
const used = new Set();

function checkCites(cites, where) {
  const list = Array.isArray(cites) ? cites : [cites];
  assert.ok(list.length > 0 && list.every((c) => typeof c === 'string'), `${where} has no source`);
  assert.equal(new Set(list).size, list.length, `${where} cites the same page twice`);
  for (const cite of list) {
    const { source, page } = parseCite(cite);
    used.add(source.id);
    if (page) {
      assert.ok(source.pages, `${where} cites a page of "${source.id}", which has no page count`);
      assert.ok(page <= source.pages, `${where} cites page ${page} of "${source.id}", which has ${source.pages}`);
    } else assert.ok(!source.pages, `${where} cites "${source.id}" without a page`);
  }
}
function checkText(text, where, min = 3) {
  assert.ok(typeof text === 'string' && text.trim() === text && text.length >= min, `${where} is missing or has stray spaces`);
  assert.doesNotMatch(text, /<[a-z]|\bundefined\b|\bTODO\b| {2}/, `${where} has markup or leftovers in it`);
}
function checkMore(more, where) {
  for (const [heading, text, cites] of more) {
    checkText(heading, `${where} heading`);
    checkText(text, `${where} "${heading}"`, 40);
    checkCites(cites, `${where} "${heading}"`);
  }
  assert.equal(new Set(more.map(([heading]) => heading)).size, more.length, `${where} repeats a heading`);
}
function checkShow([kind, key, label], where) {
  checkText(label, `${where} button`);
  if (kind === 'part') assert.ok(partKeys.includes(key), `${where} shows unknown part "${key}"`);
  else if (kind === 'stop') assert.ok(stopIds.includes(key), `${where} shows unknown stop "${key}"`);
  else assert.ok(kind === 'step' && key in STEP_SEEK, `${where} shows unknown ${kind} "${key}"`);
}

test('every part has sourced detail, and its links lead somewhere', () => {
  assert.deepEqual(Object.keys(PART_DETAIL).sort(), [...partKeys].sort());
  for (const [key, { specs, more, related, read }] of Object.entries(PART_DETAIL)) {
    assert.ok(more.length > 0, `${key} has nothing in depth`);
    for (const [label, value, cites] of specs) {
      checkText(label, `${key} specification label`);
      checkText(value, `${key} "${label}"`, 1);
      checkCites(cites, `${key} "${label}"`);
    }
    checkMore(more, key);
    assert.ok(related.length > 0 && new Set(related).size === related.length, `${key} has no related parts, or repeats one`);
    for (const other of related) assert.ok(partKeys.includes(other) && other !== key, `${key} is related to "${other}"`);
    assert.ok(chapterIds.includes(read), `${key} points to unknown chapter "${read}"`);
  }
});

test('every tour stop has sourced detail and a chapter to read on in', () => {
  assert.deepEqual(Object.keys(STOP_DETAIL).sort(), [...stopIds].sort());
  for (const [id, { more, read }] of Object.entries(STOP_DETAIL)) {
    assert.ok(more.length > 0, `${id} has nothing in depth`);
    checkMore(more, id);
    assert.ok(chapterIds.includes(read), `${id} points to unknown chapter "${read}"`);
  }
});

/** One check for each kind of block the reader can draw. */
const BLOCKS = {
  h: (b, where) => checkText(b.h, where),
  p: (b, where) => { checkText(b.p, where, 40); checkCites(b.cite, where); },
  note: (b, where) => checkText(b.note, where, 20),
  list: (b, where) => b.list.forEach(([text, cite], i) => { checkText(text, `${where} item ${i}`, 10); checkCites(cite, `${where} item ${i}`); }),
  figures: (b, where) => b.figures.forEach(([value, label, cite]) => { checkText(value, where, 1); checkText(label, where); checkCites(cite, `${where} "${label}"`); }),
  show: (b, where) => b.show.forEach((target) => checkShow(target, where)),
  widget: (b, where) => assert.equal(b.widget, 'iceHeat', where),
  table: ({ table: { caption, head, rows } }, where) => {
    checkText(caption, where);
    assert.ok(rows.length > 1, `${where} has rows`);
    let cited = 0;
    for (const row of rows) {
      assert.equal(row.length, head.length, `${where} row "${row[0]}" does not match the heading`);
      for (const cell of row) {
        const [text, cite] = Array.isArray(cell) ? cell : [cell];
        checkText(text, `${where} row "${row[0]}"`, 1);
        if (cite) { checkCites(cite, `${where} row "${row[0]}"`); cited++; }
      }
    }
    assert.ok(cited >= rows.length, `${where} has fewer sources than rows`);
  },
  bars: ({ bars: { title, series, rows } }, where) => {
    checkText(title, where);
    for (const row of rows) {
      checkText(row.label, where, 2);
      assert.equal(row.values.length, series?.length ?? 1, `${where} "${row.label}" has a value for each series`);
      for (const d of row.values) if (d) { assert.ok(d.v > 0, where); checkText(d.text, where, 1); checkCites(d.cite, `${where} "${row.label}"`); }
    }
  },
  stack: ({ stack: { title, series, rows } }, where) => {
    checkText(title, where);
    for (const row of rows) {
      assert.equal(row.parts.length, series.length, `${where} "${row.label}" has a part for each series`);
      assert.ok(row.parts.every(([v, text]) => v >= 0 && text), where);
      checkCites(row.cite, `${where} "${row.label}"`);
    }
  },
  line: ({ line: { title, points, from, to, max, cite, limit, marks } }, where) => {
    checkText(title, where);
    checkCites(cite, where);
    points.forEach(([t, v], i) => {
      assert.ok(t >= from && t <= to && v >= 0 && v <= max, `${where} point ${i} is outside the axes`);
      if (i) assert.ok(t > points[i - 1][0], `${where} point ${i} goes back in time`);
    });
    assert.ok(limit.v <= max, where);
    for (const m of marks) assert.ok(points.some(([t, v]) => t === m.t && v === m.v), `${where} mark "${m.label}" is not on the line`);
  },
  timeline: ({ timeline: { title, events, from, to } }, where) => {
    checkText(title, where);
    events.forEach((event, i) => {
      checkText(event.title, where);
      checkText(event.text, `${where} "${event.title}"`, 20);
      checkCites(event.cite, `${where} "${event.title}"`);
      if (event.show) checkShow(event.show, where);
      assert.ok(event.t <= to && from > 0, `${where} "${event.title}" is off the axis`);
      if (i) assert.ok(event.t >= events[i - 1].t, `${where} "${event.title}" is out of order`);
    });
  },
};

test('the handbook is complete: every block is a known kind, sourced, and its links work', () => {
  assert.equal(new Set(chapterIds).size, chapterIds.length, 'chapter ids are unique');
  assert.ok(!chapterIds.includes('glossary'), '"glossary" is taken');
  for (const chapter of CHAPTERS) {
    checkText(chapter.title, chapter.id);
    checkText(chapter.lead, `${chapter.id} lead`, 40);
    assert.ok(chapter.blocks.length > 3, `${chapter.id} has text`);
    chapter.blocks.forEach((b, i) => {
      const [kind, ...extra] = Object.keys(b).filter((k) => k !== 'cite');
      assert.ok(kind in BLOCKS && !extra.length, `${chapter.id} block ${i} is not of one known kind: ${Object.keys(b)}`);
      BLOCKS[kind](b, `${chapter.id} block ${i} (${kind})`);
    });
  }
  const terms = GLOSSARY.map(([term]) => term);
  assert.equal(new Set(terms).size, terms.length, 'no term is defined twice');
  assert.deepEqual(terms, [...terms].sort((a, b) => a.localeCompare(b, 'en')), 'the glossary is in order');
  for (const [term, meaning] of GLOSSARY) { checkText(term, 'term', 2); checkText(meaning, term, 15); }
});

/** Just enough of a document to draw into: a tree of elements with attributes, listeners and text. */
class Node {
  constructor(tag) { Object.assign(this, { tag, attributes: {}, listeners: {}, childNodes: [], value: '', classList: { toggle() {} } }); }
  append(...nodes) { this.childNodes.push(...nodes); }
  appendChild(node) { this.append(node); return node; }
  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name === 'value') this.value = String(value);
  }
  addEventListener(type, fn) { this.listeners[type] = fn; }
  get textContent() { return this.childNodes.map((c) => (c instanceof Node ? c.textContent : String(c))).join(''); }
  set textContent(text) { this.childNodes = [text]; }
  all(tag) { return this.childNodes.flatMap((c) => (c instanceof Node ? [...(c.tag === tag ? [c] : []), ...c.all(tag)] : [])); }
}

/** Every piece of text and every citation in a block's data, wherever it sits. */
function contents(value, key = '') {
  if (key === 'cite') return [];
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => contents(v, k));
  return [];
}

test('every block can be drawn, with all of its text, and its buttons say where they lead', () => {
  globalThis.document = { createElement: (tag) => new Node(tag), createElementNS: (ns, tag) => new Node(tag) };
  try {
    let links = 0, buttons = 0;
    for (const chapter of CHAPTERS) {
      chapter.blocks.forEach((b, i) => {
        const where = `${chapter.id} block ${i}`, shown = [];
        const node = drawBlock(b, (...target) => shown.push(target), { iceHeat: iceHeatWidget });
        const text = node.textContent;
        assert.doesNotMatch(text, /undefined|NaN|\[object/, where);
        for (const a of node.all('a')) { links++; assert.match(a.attributes.href, /^https:\/\/[^ ]+$/, where); }
        if (b.p || b.note || b.h) assert.ok(text.startsWith(b.p ?? b.note ?? b.h), where);
        else if (b.table || b.list || b.figures) {
          // Citations are strings of their own here, so leave those out.
          for (const s of contents(b)) if (!/^[a-z0-9-]+(:\d+)?$/.test(s)) assert.ok(text.includes(s), `${where} does not show "${s}"`);
        } else if (b.bars) for (const row of b.bars.rows) for (const d of row.values) if (d) assert.ok(text.includes(d.text), `${where} does not show "${d.text}"`);
        const wanted = (b.show ?? b.timeline?.events.map((e) => e.show).filter(Boolean) ?? []).map(([kind, key]) => [kind, key]);
        for (const button of node.all('button')) if (button.className === 'show-link') button.listeners.click();
        assert.deepEqual(shown, wanted, `${where} buttons`);
        buttons += wanted.length;
      });
    }
    assert.ok(links > 500 && buttons > 20, `${links} links and ${buttons} buttons`);
    assert.throws(() => drawBlock({ paragraph: 'x' }));
  } finally {
    delete globalThis.document;
  }
});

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

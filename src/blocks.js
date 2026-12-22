// Draws the blocks a handbook chapter is made of. Finding and moving between
// chapters is reader.js's business; keeping the drawing apart from it lets the
// tests draw every chapter without a browser.

import { el, icon } from './dom.js';
import { citeLine, citeMarks } from './cite.js';
import { barChart, lineChart, stackedChart, timelineChart } from './charts.js';

function cell(value, tag = 'td') {
  if (Array.isArray(value)) return el(tag, {}, value[0], citeMarks(value[1]));
  return el(tag, {}, value);
}

function table({ caption, head, rows }) {
  return el('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': caption },
    el('table', {}, el('caption', {}, caption),
      el('thead', {}, el('tr', {}, ...head.map((h) => el('th', { scope: 'col' }, h)))),
      el('tbody', {}, ...rows.map(([first, ...rest]) => {
        const lead = cell(first, 'th');
        lead.setAttribute('scope', 'row');
        return el('tr', {}, lead, ...rest.map((c) => cell(c)));
      }))));
}

/**
 * One element for one block. `leave(kind, key)` is called by buttons that show something on the model;
 * `widgets` holds the page's own interactive blocks by name.
 */
export function drawBlock(b, leave, widgets = {}) {
  if (b.h) return el('h3', {}, b.h);
  if (b.p) return el('p', {}, b.p, ' ', citeLine(b.cite));
  if (b.note) return el('p', { class: 'note' }, b.note);
  if (b.list) return el('ul', {}, ...b.list.map(([text, cite]) => el('li', {}, text, ' ', citeLine(cite))));
  if (b.figures) {
    return el('div', { class: 'reader-figures' }, ...b.figures.map(([value, label, cite]) => el('div', {}, el('b', {}, value), el('span', {}, label, citeMarks(cite)))));
  }
  if (b.table) return table(b.table);
  if (b.bars) return barChart(b.bars);
  if (b.stack) return stackedChart(b.stack);
  if (b.line) return lineChart(b.line);
  if (b.timeline) return timelineChart(b.timeline, ([kind, key]) => leave(kind, key));
  if (widgets[b.widget]) return widgets[b.widget]();
  if (b.show) {
    return el('div', { class: 'show-links' }, ...b.show.map(([kind, key, label]) =>
      el('button', { type: 'button', class: 'show-link', onclick: () => leave(kind, key) }, icon('system'), label)));
  }
  throw new Error('Unknown handbook block: ' + Object.keys(b).join(', '));
}

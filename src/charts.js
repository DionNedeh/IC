// Charts for the handbook, built from ordinary elements so they wrap and scale
// with the text, work with a keyboard and read sensibly without styles. Every
// value drawn is also written out next to its mark, with its source.

import { el } from './dom.js';
import { citeMarks, citeLine } from './cite.js';

/** Position along a logarithmic axis, 0 to 1. Anything at or before `from` sits at the start. */
export function logPosition(t, from, to) {
  if (t <= from) return 0;
  return Math.min(1, Math.log(t / from) / Math.log(to / from));
}

/** 5 → "5 s", 600 → "10 min", 5283 → "1 h 28 min", 172800 → "2 days" */
export function timeLabel(t) {
  if (t === 0) return '0';
  if (t < 1) return `${+t.toFixed(2)} s`;
  if (t < 120) return `${+t.toFixed(1)} s`;
  if (t < 3600) return `${Math.round(t / 60)} min`;
  if (t < 172800) {
    const h = Math.floor(t / 3600), m = Math.round((t % 3600) / 60);
    return m ? (m === 60 ? `${h + 1} h` : `${h} h ${m} min`) : `${h} h`;
  }
  return `${+(t / 86400).toFixed(1)} days`;
}

/** The same to the second, for tables: 3628 → "1 h 28 s" */
export function exactTime(t) {
  if (t < 120) return timeLabel(t);
  const parts = [[Math.floor(t / 3600), 'h'], [Math.floor((t % 3600) / 60), 'min'], [+(t % 60).toFixed(1), 's']];
  return parts.filter(([n]) => n).map(([n, unit]) => `${n} ${unit}`).join(' ');
}

function chartFrame(chart, ...children) {
  return el('figure', { class: 'chart' }, el('figcaption', {}, el('b', {}, chart.title), chart.sub && el('span', {}, chart.sub)), ...children);
}

function seriesKey(series) {
  return el('div', { class: 'chart-key' }, ...series.map((name, i) => el('span', { class: 's' + (i + 1) }, name)));
}

/**
 * Horizontal bars from a common zero. Each row is { label, values: [{ v, text, cite }] },
 * one value per series, in the order of `series`.
 */
export function barChart(chart) {
  const max = chart.max ?? Math.max(...chart.rows.flatMap((r) => r.values.map((d) => d?.v ?? 0)));
  // The key tells series apart by colour, so each bar also carries its name for a screen reader.
  const name = (i) => chart.series?.length > 1 && el('span', { class: 'sr-only' }, chart.series[i] + ':');
  const rows = chart.rows.map((row) => el('div', { class: 'bar-row' },
    el('span', { class: 'bar-label' }, row.label),
    el('div', { class: 'bar-set' }, ...row.values.map((d, i) => d && el('div', { class: 'bar-line' },
      el('span', { class: `bar-mark s${i + 1}`, style: `width:${((d.v / max) * 72).toFixed(2)}%` }), name(i),
      el('span', { class: 'bar-value' }, d.text, citeMarks(d.cite)))))));
  return chartFrame(chart, chart.series?.length > 1 && seriesKey(chart.series), el('div', { class: 'bars' }, ...rows), chart.note && el('p', { class: 'note' }, chart.note));
}

/**
 * Events on a logarithmic time axis, with the full list underneath. Choosing a
 * dot or an entry marks both; `onShow` receives an event's `show` target.
 */
export function timelineChart(chart, onShow) {
  const { from, to, ticks, events } = chart;
  const dots = [], items = [];
  const mark = (index) => {
    dots.forEach((d, i) => d.setAttribute('aria-pressed', String(i === index)));
    items.forEach((d, i) => d.classList.toggle('on', i === index));
  };
  events.forEach((event, i) => {
    const x = logPosition(event.t, from, to) * 100;
    dots.push(el('button', {
      type: 'button', class: 'time-dot', style: `left:${x.toFixed(2)}%`, title: `${event.when ?? timeLabel(event.t)}: ${event.title}`,
      'aria-label': `${event.when ?? timeLabel(event.t)}: ${event.title}`, 'aria-pressed': 'false',
    }));
    items.push(el('li', {},
      el('span', { class: 'time' }, event.when ?? timeLabel(event.t)),
      el('div', {},
        el('b', {}, event.title),
        el('p', {}, event.text),
        citeLine(event.cite),
        event.show && el('button', { type: 'button', class: 'show-link', 'aria-label': `${event.show[2]}: ${event.title}`, onclick: () => { mark(i); onShow(event.show); } }, event.show[2]))));
  });
  const axis = el('div', { class: 'time-axis', role: 'group', 'aria-label': 'Events by time, on a logarithmic scale' },
    ...ticks.map(([t, label]) => el('span', { class: 'time-tick', style: `left:${(logPosition(t, from, to) * 100).toFixed(2)}%` }, label)),
    ...dots);
  // Dots crowd together on a narrow screen and cover each other. A click goes
  // to the one whose centre is nearest, whichever happens to lie on top.
  axis.addEventListener('click', (e) => {
    const away = (dot) => { const box = dot.getBoundingClientRect(); return Math.abs(e.clientX - (box.left + box.right) / 2); };
    const dot = e.detail ? dots.reduce((best, d) => (away(d) < away(best) ? d : best)) : e.target.closest('button');
    const i = dots.indexOf(dot);
    if (i < 0 || (e.detail && away(dot) > 24)) return;
    mark(i);
    dot.focus({ preventScroll: true });
    items[i].scrollIntoView({ block: 'nearest' });
  });
  return chartFrame(chart, axis, el('ol', { class: 'time-list' }, ...items), chart.note && el('p', { class: 'note' }, chart.note));
}

/** One bar per row, split into parts. Parts are [value, text] in the order of `series`. */
export function stackedChart(chart) {
  const total = (row) => row.parts.reduce((sum, [v]) => sum + v, 0);
  const max = Math.max(...chart.rows.map(total));
  const rows = chart.rows.map((row) => el('div', { class: 'stack-row' },
    el('div', { class: 'stack-label' }, el('b', {}, row.label), el('span', {}, row.total, citeMarks(row.cite))),
    el('div', { class: 'stack' }, ...row.parts.map(([v, text], i) => v > 0 && el('span', {
      class: 's' + (i + 1), style: `flex-basis:${((v / max) * 100).toFixed(2)}%`, title: `${chart.series[i]}: ${text}`,
    }, v / max > 0.07 && text)))));
  const table = el('details', { class: 'chart-data' }, el('summary', {}, 'The same numbers as a table'),
    el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, ''), ...chart.series.map((s) => el('th', { scope: 'col' }, s)))),
      el('tbody', {}, ...chart.rows.map((row) => el('tr', {}, el('th', { scope: 'row' }, row.label), ...row.parts.map(([, text]) => el('td', {}, text)))))));
  return chartFrame(chart, seriesKey(chart.series), el('div', { class: 'stacks' }, ...rows), chart.note && el('p', { class: 'note' }, chart.note), table);
}

const SVG = 'http://www.w3.org/2000/svg';

/** One line over a logarithmic time axis, with a reference level and a few named points. */
export function lineChart(chart) {
  const { from, to, max, points, limit, marks, unit } = chart;
  const x = (t) => logPosition(t, from, to) * 100, y = (v) => 100 - (v / max) * 100;
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', points.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(2)} ${y(v).toFixed(2)}`).join(''));
  svg.append(path);
  const read = el('div', { class: 'plot-read', 'aria-hidden': 'true', hidden: true }), line = el('span', { class: 'plot-cross', hidden: true });
  const plot = el('div', { class: 'plot' },
    ...chart.levels.map((v) => el('span', { class: 'plot-level', style: `top:${y(v)}%` }, String(v))),
    ...chart.ticks.map(([t, label]) => el('span', { class: 'plot-tick', style: `left:${x(t).toFixed(2)}%` }, label)),
    svg,
    el('span', { class: 'plot-limit', style: `top:${y(limit.v)}%` }, limit.label),
    ...marks.map((m) => el('span', { class: 'plot-mark' + (m.below ? ' below' : ''), style: `left:${x(m.t).toFixed(2)}%;top:${y(m.v).toFixed(2)}%` }, el('span', {}, m.label))),
    line, read);
  plot.addEventListener('pointermove', (e) => {
    const box = plot.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * 100;
    const [t, v] = points.reduce((best, p) => (Math.abs(x(p[0]) - at) < Math.abs(x(best[0]) - at) ? p : best));
    read.hidden = line.hidden = false;
    line.style.left = x(t) + '%';
    read.replaceChildren(el('b', {}, `${v} ${unit}`), timeLabel(t));
    read.style.cssText = x(t) > 70 ? `right:${100 - x(t) + 1.5}%` : `left:${x(t) + 1.5}%`;
  });
  plot.addEventListener('pointerleave', () => { read.hidden = line.hidden = true; });
  const table = el('details', { class: 'chart-data' }, el('summary', {}, 'The same numbers as a table'),
    el('table', {}, el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Time'), el('th', { scope: 'col' }, `${chart.quantity ?? 'Pressure'}, ${unit}`))),
      el('tbody', {}, ...points.map(([t, v]) => el('tr', {}, el('th', { scope: 'row' }, exactTime(t)), el('td', {}, String(v)))))));
  return chartFrame(chart, plot, chart.note && el('p', { class: 'note' }, chart.note), citeLine(chart.cite), table);
}

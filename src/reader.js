// The handbook: a full-screen reading view over the model. It is built from
// the page's chapters the first time it is opened, so it costs nothing until then.

import { el } from './dom.js';
import { drawBlock } from './blocks.js';

const $ = (id) => document.getElementById(id);
const MAX_RESULTS = 40;

/** Text as it is compared in a search: lower case, with the apostrophe a keyboard types. */
const plain = (text) => text.toLowerCase().replace(/’/g, "'");

/** The words inside an element, without its citations and buttons. */
function wordsOf(node) {
  const words = [], walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('.cites, .marks, button')) words.push(walk.currentNode.data);
  return words.join(' ').replace(/\s+/g, ' ').trim();
}
/** A table row with the column heading in front of each cell: "Design pressure; McGuire: 15 psig; ...". */
function rowWords(row) {
  const heads = row.closest('table').tHead.rows[0].cells;
  return [...row.cells].map((c, i) => (i && heads[i].textContent ? heads[i].textContent + ': ' : '') + wordsOf(c)).join('; ');
}

/**
 * `text` holds the page's CHAPTERS, GLOSSARY, PARTS, PART_INFO, PART_DETAIL and widgets.
 * `onShow(kind, key)` closes the handbook and shows a part or a tour stop.
 * `onMove(chapter)` reports the chapter being read, or null once it is closed.
 */
export function createReader({ CHAPTERS, GLOSSARY, PARTS, PART_INFO, PART_DETAIL, widgets }, onShow, onMove) {
  const root = $('reader'), body = $('reader-body'), toc = $('reader-toc'), search = $('reader-search'), results = $('reader-results');
  let built = false, scrollTop = 0, opener = null, index = [];

  function leave(kind, key) {
    toggle(false);
    onShow(kind, key);
  }

  function build() {
    built = true;
    const add = (where, text, go) => index.push({ where, text, go, title: plain(where), plain: plain(text) });
    const addChapter = (id, number, title, ...content) => {
      body.append(el('section', { id: 'read-' + id, tabindex: '-1', 'aria-labelledby': `read-${id}-title` },
        el('span', { class: 'chapter-number' }, number), el('h2', { id: `read-${id}-title` }, title), ...content));
      toc.append(el('button', { type: 'button', 'data-chapter': id, onclick: () => jump(id) }, el('span', {}, number), title));
    };
    CHAPTERS.forEach(({ id, title, lead, blocks }, i) => {
      addChapter(id, String(i + 1).padStart(2, '0'), title, el('p', { class: 'chapter-lead' }, lead), ...blocks.map((b) => drawBlock(b, leave, widgets)));
      // Everything there is to find: text, headings, notes, table rows and chart rows.
      for (const node of $('read-' + id).querySelectorAll('h3, p, li, caption, figcaption, .table-wrap tbody tr, .reader-figures > div, .bar-row, .stack-row')) {
        if (node.closest('[data-live]') || (node.matches('p') && node.closest('li'))) continue;
        add(title, node.matches('tr') ? rowWords(node) : wordsOf(node), () => jump(id, node));
      }
    });
    const terms = el('dl', { class: 'glossary' });
    for (const [term, meaning] of GLOSSARY) {
      const entry = el('div', {}, el('dt', {}, term), el('dd', {}, meaning));
      terms.append(entry);
      add('Glossary', `${term}: ${meaning}`, () => jump('glossary', entry));
    }
    addChapter('glossary', 'A–Z', 'Glossary', terms);
    for (const [key, name] of PARTS) {
      if (!PART_INFO[key]) continue;
      const { specs, more } = PART_DETAIL[key];
      for (const text of [PART_INFO[key], ...specs.map(([label, value]) => `${label}: ${value}`), ...more.map(([heading, t]) => `${heading}: ${t}`)]) {
        add('Part · ' + name, text, () => leave('part', key));
      }
    }

    // The chapter being read is the first of those crossing a band near the top.
    const crossing = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) crossing[e.isIntersecting ? 'add' : 'delete'](e.target);
      const first = [...body.children].find((section) => crossing.has(section));
      if (first) current(first.id.slice(5));
    }, { root: body, rootMargin: '-10% 0px -80% 0px' });
    for (const section of body.children) observer.observe(section);
  }

  function current(id) {
    for (const b of toc.children) b.setAttribute('aria-current', String(b.dataset.chapter === id));
    toc.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (!root.hidden) onMove(id);
  }

  /** Goes to a chapter, or to one element in it, and takes the focus there. */
  function jump(id, node) {
    clearSearch();
    const target = node ?? $('read-' + id);
    target.scrollIntoView({ block: node ? 'center' : 'start' });
    if (node) {
      node.tabIndex = -1;
      node.classList.add('found');
      setTimeout(() => node.classList.remove('found'), 2400);
    }
    target.focus({ preventScroll: true });
    current(id);
  }

  function clearSearch() {
    search.value = '';
    runSearch();
  }
  function runSearch() {
    const words = plain(search.value).split(/\s+/).filter(Boolean);
    const active = words.join('').length >= 2;
    results.hidden = !active;
    body.hidden = active;
    results.replaceChildren();
    $('reader-status').textContent = '';
    if (!active) return;
    // A word may match the title an entry stands under, but entries that hold
    // every word themselves come first.
    const own = (e) => words.every((w) => e.plain.includes(w));
    const found = index.filter((e) => words.every((w) => e.plain.includes(w) || e.title.includes(w)));
    found.sort((a, b) => own(b) - own(a));
    const count = found.length === 0 ? 'No matches. Try a shorter word.'
      : found.length > MAX_RESULTS ? `${found.length} matches. Showing the first ${MAX_RESULTS}; add a word to narrow it down.`
        : `${found.length} ${found.length === 1 ? 'match' : 'matches'}`;
    $('reader-status').textContent = count;
    results.append(el('p', { class: 'note' }, count));
    for (const entry of found.slice(0, MAX_RESULTS)) {
      const at = Math.max(0, entry.plain.indexOf(words.find((w) => entry.plain.includes(w)) ?? '') - 70);
      const snippet = (at ? '…' : '') + entry.text.slice(at, at + 230) + (entry.text.length > at + 230 ? '…' : '');
      results.append(el('button', { type: 'button', onclick: entry.go }, el('b', {}, entry.where), el('span', {}, snippet)));
    }
  }
  search.addEventListener('input', runSearch);

  function toggle(show = root.hidden, chapter) {
    if (show === !root.hidden && !chapter) return;
    if (!show) {
      clearSearch(); // brings the text back, and with it the place it was scrolled to
      scrollTop = body.scrollTop;
    } else if (root.hidden) opener = document.activeElement;
    root.hidden = !show;
    $('explorer').inert = show;
    $('btn-read').setAttribute('aria-expanded', String(show));
    if (!show) {
      onMove(null);
      return;
    }
    if (!built) build();
    clearSearch();
    if (chapter && $('read-' + chapter)) jump(chapter);
    else {
      body.scrollTop = scrollTop;
      $('btn-reader-close').focus();
    }
  }
  /** Closes the handbook and gives the focus back to whatever opened it. */
  function close() {
    toggle(false);
    opener?.focus();
    if (document.activeElement !== opener || opener === document.body) $('btn-read').focus();
  }
  /** Escape clears a search first, and closes the handbook when there is none. */
  function escape() {
    if (!search.value) close();
    else {
      clearSearch();
      search.focus();
    }
  }
  $('btn-reader-close').addEventListener('click', close);
  return { toggle, escape, isOpen: () => !root.hidden };
}

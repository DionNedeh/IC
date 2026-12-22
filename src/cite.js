// Citations. Every specification, in-depth paragraph and handbook block names
// where it came from as "source-id" or "source-id:page", where the page is a
// page of the PDF itself, not the number printed on it. Browsers open a PDF at
// a given page when the address ends in #page=N, so a citation is a link to the
// very page. The other form, "source-id@7.3-5", gives the number printed on the
// page. It opens the very page too where the source says on which page of the
// PDF the printed page 1 stands (`first`).

import { el } from './dom.js';

let byId = new Map();
/** Names the page's reference list. Its order gives the documents their numbers. */
export function useSources(sources) {
  byId = new Map(sources.map((s, i) => [s.id, { ...s, number: i + 1 }]));
}

/** Splits a citation into its source and page. Throws if the source is unknown. */
export function parseCite(cite) {
  const [, id, mark, place] = /^([^:@]+)(?:([:@])(.+))?$/.exec(cite) ?? [];
  const source = byId.get(id);
  if (!source) throw new Error(`Unknown source in citation "${cite}"`);
  if (mark === '@') {
    const number = /^(?:[A-Z]? ?[\d.]+-)?(\d+)$/.exec(place)?.[1]; // the 5 of 7.3-5
    return { source, page: source.first && number ? source.first + Number(number) - 1 : 0, printed: place };
  }
  if (mark && !/^[1-9]\d*$/.test(place)) throw new Error(`Bad page in citation "${cite}"`);
  return { source, page: place ? Number(place) : 0, printed: place };
}

export function citeUrl(cite) {
  const { source, page } = parseCite(cite);
  return page ? `${source.url}#page=${page}` : source.url;
}

export function citeLabel(cite) {
  const { source, printed } = parseCite(cite);
  return printed ? `${source.short}, ${placeLabel(printed)}` : source.short;
}
/** "p. 7.3-5", or as it stands where the place is a table, a figure or the like. */
const placeLabel = (printed) => (/^([A-Z]? ?[\d.]+-)?\d+$|^[ivx]+$|^[A-Z]\d?-\d+$/.test(printed) ? `p. ${printed}` : printed);

export function externalLink(url, text) {
  return el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, text);
}

const asList = (cites) => (Array.isArray(cites) ? cites : cites ? [cites] : []);

/** A line of citations in words, naming each document once: "McGuire UFSAR ch. 6, p. 37, 54 · ...". */
export function citeLine(cites) {
  const documents = new Map(), line = el('span', { class: 'cites' });
  for (const cite of asList(cites)) {
    const { source, printed } = parseCite(cite), known = documents.get(source.id);
    const link = externalLink(citeUrl(cite), known ? printed : citeLabel(cite));
    if (known) {
      link.setAttribute('aria-label', citeLabel(cite));
      known.append(link);
    } else {
      const group = el('span', {}, link);
      documents.set(source.id, group);
      line.append(group, ' ');
    }
  }
  return line;
}

/**
 * The short form for tables: the number of the source in the Sources list, with
 * a letter for each page where several pages of one document are named.
 */
export function citeMarks(cites) {
  const marks = el('sup', { class: 'marks' });
  const numbers = asList(cites).map((cite) => parseCite(cite).source.number);
  asList(cites).forEach((cite, i) => {
    const same = numbers.filter((n) => n === numbers[i]).length > 1;
    const letter = same ? 'abcdefgh'[numbers.slice(0, i).filter((n) => n === numbers[i]).length] : '';
    const link = externalLink(citeUrl(cite), numbers[i] + letter);
    link.title = citeLabel(cite);
    link.setAttribute('aria-label', 'Source: ' + citeLabel(cite));
    marks.append(link);
  });
  return marks;
}

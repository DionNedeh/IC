// A small calculator for the handbook: how much heat a given mass of ice can
// take. The one number it rests on comes from D.C. Cook's own accident
// analysis, which credits 2.2 million lb of ice with removing 576.39 million Btu.

import { el } from './dom.js';
import { citeLine } from './cite.js';

export const COOK_ICE = { lb: 2.2e6, btu: 576.39e6, cite: 'cook1-ch14-tables:43' };
export const FULL_POWER = { mw: 3304, cite: 'cook1-ch14:52' };
const BASKETS = 1944, BTU_PER_MWS = 947.817, LB_PER_TONNE = 2204.62;

/** What `lb` pounds of ice amount to, at the same heat per pound as Cook's analysis. */
export function iceHeat(lb) {
  const btu = lb * (COOK_ICE.btu / COOK_ICE.lb);
  return { btu, perBasket: lb / BASKETS, tonnes: lb / LB_PER_TONNE, fullPowerSeconds: btu / (FULL_POWER.mw * BTU_PER_MWS), gigajoules: btu * 1055.06 / 1e9 };
}

export function iceHeatWidget() {
  const slider = el('input', { type: 'range', class: 'scrub', min: '1000000', max: '3000000', step: '10000', value: '2200000', 'aria-label': 'Mass of ice in pounds' });
  const cards = [0, 1, 2].map(() => [el('b', {}), el('span', {})]);
  const heading = el('output', {});
  const update = () => {
    const lb = Number(slider.value), h = iceHeat(lb);
    heading.textContent = `${(lb / 1e6).toFixed(2)} million lb of ice (${Math.round(h.tonnes).toLocaleString('en')} tonnes)`;
    slider.setAttribute('aria-valuetext', heading.textContent);
    const text = [
      [`${Math.round(h.btu / 1e6)} million Btu`, `of heat taken up (${Math.round(h.gigajoules)} GJ)`],
      [`${Math.round(h.fullPowerSeconds)} seconds`, `of a ${FULL_POWER.mw.toLocaleString('en')} MW reactor at full power`],
      [`${Math.round(h.perBasket).toLocaleString('en')} lb`, 'in each basket, on average'],
    ];
    cards.forEach((card, i) => card.forEach((node, j) => { node.textContent = text[i][j]; }));
  };
  slider.addEventListener('input', update);
  update();
  return el('figure', { class: 'chart' },
    el('figcaption', {}, el('b', {}, 'How much heat can the ice take?'), el('span', {}, 'Move the slider to change the amount of ice.')),
    el('div', { class: 'heat-slider' }, heading, slider),
    el('div', { class: 'reader-figures', 'aria-live': 'polite', 'data-live': '' }, ...cards.map((card) => el('div', {}, ...card))),
    el('p', { class: 'note' }, 'This page’s own arithmetic, not a plant figure. It uses the heat per pound from D.C. Cook’s accident analysis (576 million Btu for 2.2 million lb), which covers melting the ice and warming the water that results. After a trip a reactor makes only a small fraction of full power, so the comparison is a sense of scale, not a running time. ', citeLine([COOK_ICE.cite, FULL_POWER.cite])));
}

// The materials both models are painted with. plant/model/materials.js adds the
// ones that only the whole-plant model needs.

/** Physically-based material table. Colours are sRGB hex; `cut` is the section-face colour. */
export const MATERIALS = {
  ground: { base: '#162634', rough: 0.9, type: 5, shadow: false },
  shield: { base: '#8a9095', cut: '#cbd7dc', rough: 0.9, type: 2 },
  concrete: { base: '#7e858b', cut: '#cbd7dc', rough: 0.88, type: 1 },
  vessel: { base: '#264661', cut: '#90bbcd', rough: 0.42, coat: 0.55, type: 6 },
  hatch: { base: '#2c3a47', rough: 0.42, coat: 0.55 },
  stainless: { base: '#c9cdd1', rough: 0.3, metal: 1 },
  pipe: { base: '#d3d6d8', rough: 0.22, metal: 1 },
  sg: { base: '#b9bfc5', rough: 0.4, metal: 1 },
  motor: { base: '#23282e', rough: 0.45, coat: 0.5 },
  tank: { base: '#a1b6c2', rough: 0.4, coat: 0.6, type: 8 },
  struct: { base: '#7d858c', rough: 0.52, metal: 0.85 },
  lattice: { base: '#637d8e', rough: 0.42, metal: 0.7 },
  vane: { base: '#a9b3bb', rough: 0.55, metal: 0.25 },
  frame: { base: '#30363c', rough: 0.5, metal: 0.6 },
  panel: { base: '#c9d1d8', rough: 0.7, type: 7 },
  door: { base: '#afc6d3', rough: 0.5, coat: 0.25, type: 9 },
  deckDoor: { base: '#bcc6cf', rough: 0.72 },
  blanket: { base: '#a9b5bf', rough: 0.85 },
  basket: { base: '#9ae7ff', rough: 0.5, type: 3, emis: [0.025, 0.14, 0.225] },
  ahu: { base: '#9fabb5', rough: 0.42, metal: 0.7 },
  glycol: { base: '#17a398', rough: 0.35, coat: 0.6 },
  crane: { base: '#da8619', rough: 0.45, coat: 0.5 },
  dark: { base: '#15181b', rough: 0.75 },
  lagging: { base: '#c4c0b6', rough: 0.5, metal: 0.5 },
  person: { base: '#e56a1f', rough: 0.8 },
  helmet: { base: '#f2f2ee', rough: 0.4, coat: 0.4 },
  glow: { base: '#3a2a1a', rough: 0.5, emis: [1.5, 0.5, 0.1] },
  water: { base: '#0d688e', rough: 0.1, coat: 0.9, type: 4, shadow: false },
};

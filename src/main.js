// Application shell: loading, camera, tour UI, part picking, callouts and the
// frame loop.

import { Renderer, UserError } from './renderer.js';
import { createPlant, MATERIALS, PARTS, PART_ID, DIM, BASKET_LOD_PIXELS } from './plant.js';
import { createFlow, createCooling } from './flow.js';
import { STOPS, NOTE, ADVISORY, SOURCES, ANCHORS, PART_INFO, PART_VIEWS, LAYERS, LABEL_PARTS, VIEW_LABELS, STEP_STARTS, STEP_SEEK, SEQUENCE_LENGTH } from './content.js';
import { DEG, perspective, lookAt, mul, xfPoint4, clamp, smoothstep } from './math.js';
import { PRESETS, cameraFlight, doorPoseAt, placeLabels } from './tour.js';
import { PART_DETAIL, STOP_DETAIL } from './detail.js';
import { createReader } from './reader.js';
import { el, icon } from './dom.js';
import { citeLine, externalLink } from './cite.js';

const $ = (id) => document.getElementById(id);
const FOV = 30 * DEG;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- performance budget -----------------------------------------------------
// The picture only needs full resolution when it is standing still, and no
// display needs it redrawn faster than the eye can use. These are the knobs.
const MIN_FRAME_MS = 1000 / 105; // never draw faster than this: up to 100 Hz every refresh is drawn; 120 Hz gets 60 fps, 144 Hz gets 72
const MOTION_PIXELS = 1.15e6; // pixels drawn per frame while the camera moves (about 1430 x 800)
const SEQUENCE_PIXELS = 1.7e6; // ... while only the pipe-break sequence is animating
const REST_PIXELS = 3.7e6; // ceiling for the full-resolution picture (2560 x 1440)
const STILL_PIXELS = 8.3e6; // ... with Still switched on (3840 x 2160)
const GPU_BUDGET_MS = 6; // GPU time a moving frame may cost, where the browser can measure it
const MIN_SCALE = 0.5;
const SETTLE_MS = 120; // how long the camera must rest before refinement starts
const REFINE_FRAME_MS = 1000 / 34; // refinement samples redraw five shadow maps each, so they are spread out: about 30 a second

const showError = (message, hint) => window.__showError(message, hint);
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

function setProgress(fraction, label) {
  $('bar-fill').style.width = `${Math.round(fraction * 100)}%`;
  $('loader-label').textContent = `${label} · ${Math.round(fraction * 100)}%`;
}

boot().catch((err) => {
  console.error(err);
  if (err instanceof UserError) {
    showError(err.message, 'Try a current version of Chrome, Edge, Firefox or Safari with hardware acceleration enabled.');
  } else {
    showError('Something went wrong while building the model.', String(err && err.message ? err.message : err));
  }
});

async function boot() {
  if (location.protocol === 'file:') return; // message already shown by index.html
  const canvas = $('view');
  const renderer = new Renderer(canvas);
  renderer.setMaterials(MATERIALS);

  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
    showError('The graphics context was lost.', 'This can happen when the GPU is reset or the tab is suspended. Reload to rebuild the scene.');
  });

  // ---- build the model in steps so progress is real ------------------------
  const plant = createPlant();
  const total = plant.steps.length + 2;
  for (let i = 0; i < plant.steps.length; i++) {
    setProgress(i / total, `Modelling: ${plant.steps[i][0]}`);
    await nextFrame();
    plant.steps[i][1]();
  }
  setProgress(plant.steps.length / total, 'Uploading geometry');
  await nextFrame();
  const built = plant.finish();
  const handles = {};
  for (const part of built.parts) handles[part.name] = renderer.addMesh(part);
  built.parts.length = 0; // the geometry now lives on the GPU; let the CPU copies go
  setProgress((plant.steps.length + 1) / total, 'Lighting');
  await nextFrame();

  const flow = createFlow();
  const coolingFlow = createCooling();

  // ---- frame scheduling -----------------------------------------------------
  // Nothing is drawn, and no frame callback runs, unless something asked for it.
  let dirty = true;
  let rafId = 0;
  function kick() {
    if (!rafId && !lost) rafId = requestAnimationFrame(frame);
  }
  function invalidate() {
    dirty = true;
    kick();
  }

  // ---- camera ---------------------------------------------------------------
  const view = { w: 1, h: 1, dpr: 1, offX: 0, goalX: 0, offY: 0, narrow: false };
  const cam = { az: 0, el: 0, dist: 100, tx: 0, ty: 27, tz: 0 };
  const goal = { ...cam };
  let flight = null;
  let elapsed = 0;
  let preset = 'tour'; // 'tour', 'part', or a key of PRESETS
  let shownPart = ''; // the part the 'part' preset frames
  let userMoved = false;

  function fitDistance() {
    const t = Math.tan(FOV / 2);
    return Math.max(35.5 / (t * view.usableH), 33 / (t * view.usableW));
  }
  function stopView(stop) {
    const v = stop.view;
    const dist = v.dist === 'fit' ? fitDistance() : v.dist * Math.max(1, 0.83 / view.usableW, 0.86 / view.usableH);
    return { az: v.az * DEG, el: v.el * DEG, dist, tx: v.target[0], ty: v.target[1], tz: v.target[2] };
  }
  function flyTo(v, instant = false) {
    flight = cameraFlight(cam, v);
    elapsed = 0;
    Object.assign(goal, flight.end);
    if (instant || motion.matches) {
      Object.assign(cam, goal);
      view.offX = view.goalX;
      flight = null;
    }
    userMoved = false;
    hideTip();
    invalidate();
  }
  function setPreset(name, instant = false) {
    preset = name;
    for (const b of $('views').children) b.setAttribute('aria-pressed', String(b.dataset.view === name));
    renderLabels(name === 'tour' ? STOPS[stopIndex].callouts : VIEW_LABELS[name]);
    frameWidth();
    flyTo(presetView(), instant);
  }
  function presetView() {
    if (preset === 'part') return stopView({ view: PART_VIEWS[shownPart] });
    return stopView(preset === 'tour' ? STOPS[stopIndex] : { view: PRESETS[preset] });
  }
  function interruptFlight() {
    if (!flight) return;
    flight = null;
    Object.assign(goal, cam);
  }
  function matrices() {
    const ce = Math.cos(cam.el);
    const eye = [cam.tx + cam.dist * ce * Math.sin(cam.az), cam.ty + cam.dist * Math.sin(cam.el), cam.tz + cam.dist * ce * Math.cos(cam.az)];
    const viewM = lookAt(eye, [cam.tx, cam.ty, cam.tz], [0, 1, 0]);
    const proj = perspective(FOV, view.w / view.h, clamp(cam.dist * 0.012, 0.15, 2.5), cam.dist + 420);
    proj[8] = -view.offX;
    proj[9] = -view.offY;
    return { view: viewM, proj, pos: eye };
  }

  // ---- quality / sizing -----------------------------------------------------
  let still = false;
  const gov = { scale: 1, perMP: 0, frameEma: 16, hold: 0 };

  /**
   * The strip of the window the model is framed in. Going to a part leaves
   * room for its panel as well; merely selecting one does not move the picture.
   */
  function frameWidth() {
    const panel = $('inspect');
    const beside = !view.narrow && preset === 'part' && !panel.hidden;
    const left = beside && getComputedStyle($('card')).visibility === 'hidden' ? 12 : view.left; // small screens put the card away
    const right = beside ? panel.getBoundingClientRect().left - 12 : view.w - (view.narrow ? 0 : 48);
    view.usableW = Math.max(0.2, (right - left) / view.h);
    view.goalX = (left + right) / view.w - 1;
    view.labelRight = $('btn-in').getBoundingClientRect().left - 16; // the zoom buttons move aside for the panel
  }
  function applySize() {
    view.w = Math.max(1, window.innerWidth);
    view.h = Math.max(1, window.innerHeight);
    const ceiling = Math.sqrt((still ? STILL_PIXELS : REST_PIXELS) / (view.w * view.h));
    view.dpr = Math.min(window.devicePixelRatio || 1, still ? 2 : 1.5, ceiling);
    view.narrow = getComputedStyle($('card')).getPropertyValue('--sheet-layout') === '1';
    // Frame the model in the space between controls, including the mobile
    // sheet. Measurements happen on layout changes, never in the frame loop.
    const card = $('card').getBoundingClientRect();
    view.left = view.narrow ? 0 : card.right + 12;
    document.documentElement.style.setProperty('--card-width', card.width + 'px');
    for (const c of callouts) c.width = 0;
    frameWidth();
    view.offX = view.goalX;
    const top = view.narrow ? Math.max(52, $('btn-layers').getBoundingClientRect().bottom + 4) : Math.min(68, view.h * 0.12);
    const bottom = view.narrow ? card.top - 50 : view.h - Math.min(74, view.h * 0.14);
    view.usableH = Math.max(0.2, (bottom - top) / view.h);
    view.offY = 1 - (top + bottom) / view.h;
    document.documentElement.style.setProperty('--center', ((view.left + view.w - (view.narrow ? 0 : 48)) / 2) + 'px');
    document.documentElement.style.setProperty('--sheet', (view.h - card.top) + 'px');
    const cw = Math.max(2, Math.round(view.w * view.dpr)), ch = Math.max(2, Math.round(view.h * view.dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    renderer.resize(cw, ch);
    invalidate();
  }
  const maxSamples = () => (still ? 160 : 40);

  /** Render scale that keeps a frame to a given number of pixels. */
  const budgetScale = (pixels) => clamp(Math.sqrt(pixels / (renderer.width * renderer.height)), MIN_SCALE, 1);

  /**
   * Holds the cost of moving frames down. Where the browser reports real GPU
   * time, the scale is solved from the measured cost per megapixel; otherwise
   * it steps down when frames arrive late and cautiously back up.
   */
  function govern(interval, now) {
    const g = renderer.gpuLight;
    if (g && g.pixels > 0) {
      const perMP = g.ms / (g.pixels / 1e6);
      gov.perMP = gov.perMP ? gov.perMP + (perMP - gov.perMP) * 0.15 : perMP;
      const fullMP = (renderer.width * renderer.height) / 1e6;
      const want = clamp(Math.sqrt(GPU_BUDGET_MS / (gov.perMP * fullMP)), MIN_SCALE, 1);
      if (Math.abs(want - gov.scale) > 0.06) gov.scale = Math.round(want * 20) / 20;
      return;
    }
    gov.frameEma += (Math.min(interval, 250) - gov.frameEma) * 0.15;
    if (gov.frameEma > 30 && gov.scale > MIN_SCALE) {
      gov.scale = Math.max(MIN_SCALE, gov.scale * 0.85);
      gov.frameEma = 22;
      gov.hold = now + 3000;
    } else if (gov.frameEma < 19 && gov.scale < 1 && now > gov.hold) {
      gov.scale = Math.min(1, gov.scale / 0.85);
      gov.frameEma = 22;
      gov.hold = now + 3000;
    }
  }

  /** Picks the basket level of detail from how wide a basket is on screen. */
  function chooseBasketLod(m) {
    const pxPerMetre = (m.proj[5] * renderer.height) / 2; // at a distance of one metre
    const rAxis = Math.hypot(m.pos[0], m.pos[2]);
    const dRadial = Math.max(0, Math.abs(rAxis - 15.4) - 1.9);
    const dVertical = Math.max(0, m.pos[1] - (DIM.yBasket0 + DIM.basketH), DIM.yBasket0 - m.pos[1]);
    const width = (2 * DIM.basketR * pxPerMetre) / Math.max(1, Math.hypot(dRadial, dVertical));
    let lod = handles.baskets.lod;
    // 10% of hysteresis either way so the level does not flicker at a boundary.
    while (lod > 0 && width >= BASKET_LOD_PIXELS[lod - 1] * 1.1) lod--;
    while (lod < BASKET_LOD_PIXELS.length - 1 && width < BASKET_LOD_PIXELS[lod] * 0.9) lod++;
    renderer.setLod(handles.baskets, lod);
  }

  // ---- part selection -------------------------------------------------------
  let selected = 0;
  function select(id) {
    if (!PARTS[id] || !PART_INFO[PARTS[id][0]]) id = 0;
    if (id === selected) return;
    selected = id;
    renderer.selected = id || -1;
    const panel = $('inspect');
    if (id) {
      $('inspect-name').textContent = PARTS[id][1];
      $('inspect-text').textContent = PART_INFO[PARTS[id][0]];
      renderPartDetail(PARTS[id][0]);
    }
    panel.hidden = !id;
    $('explorer').classList.toggle('inspecting', !!id);
    frameWidth();
    for (const b of $('part-list').children) b.setAttribute('aria-current', String(Number(b.dataset.part) === id));
    $('callouts').hidden = !!id || !labelsEnabled;
    hideTip();
    linkToView();
    invalidate();
  }
  /** Expandable paragraphs, each with its sources, for a part or a tour stop. */
  function moreSections(more, onToggle) {
    return more.map(([heading, text, cites]) => el('details', { class: 'more', ontoggle: onToggle },
      el('summary', {}, heading, icon('down')), el('p', {}, text), citeLine(cites)));
  }
  /** The specifications, in-depth sections and links under a part's description. */
  function renderPartDetail(key) {
    const detail = PART_DETAIL[key];
    const stops = STOPS.filter((s) => (s.callouts || []).some(([anchor]) => (LABEL_PARTS[anchor] || anchor) === key));
    $('inspect-detail').replaceChildren(
      ...(detail.specs.length ? [el('h3', {}, 'In numbers'), el('dl', { class: 'specs' }, ...detail.specs.flatMap(([label, value, cites]) => [
        el('dt', {}, label), el('dd', {}, value, citeLine(cites))]))] : []),
      ...(detail.more.length ? [el('h3', {}, 'In depth'), ...moreSections(detail.more)] : []),
      ...(detail.related.length ? [el('h3', {}, 'Connected to'), el('div', { class: 'chips' }, ...detail.related.map((other) =>
        el('button', { type: 'button', onclick: () => { goPart(PART_ID[other]); $('inspect-body').focus({ preventScroll: true }); } }, PARTS[PART_ID[other]][1])))] : []),
      ...(stops.length || detail.read ? [el('h3', {}, 'Read on'), el('div', { class: 'chips' },
        ...stops.map((s) => el('button', { type: 'button', onclick: () => { select(0); goStop(STOPS.indexOf(s)); canvas.focus(); } }, 'Tour: ' + s.title)),
        detail.read && el('button', { type: 'button', onclick: () => reader.toggle(true, detail.read) }, 'Handbook chapter'))] : []));
    $('inspect-body').scrollTop = 0;
  }

  /** Selects a part and flies to it, making sure there is something to see. */
  function goPart(id) {
    const key = PARTS[id]?.[0];
    if (!PART_VIEWS[key]) return;
    if (hiddenLayers.has(layerOf[id])) setLayer(layerOf[id], true);
    if (id === PART_ID.meltwater && !poolDepth) {
      // The pool exists only during the pipe-break sequence, so show how it ends.
      goStop(STOPS.findIndex((s) => s.sequence));
      seekSequence(SEQUENCE_LENGTH);
    }
    select(id);
    shownPart = key;
    setPreset('part');
  }
  const pickAt = (x, y) => (lost ? 0 : renderer.pick(matrices(), x, y, view.w, view.h));

  const tip = $('tip');
  let hoverTimer = 0;
  function hideTip() {
    clearTimeout(hoverTimer);
    if (!tip.hidden) tip.hidden = true;
    canvas.classList.remove('pickable');
  }
  function hover(x, y, waited = 0) {
    clearTimeout(hoverTimer);
    // Wait for the pointer to pause: one pick per pause, never one per pixel moved.
    hoverTimer = setTimeout(() => {
      // A pick reads a pixel back, which waits for the GPU to finish what it
      // has queued. While frames are still being drawn, hold off (for up to a
      // second and a half) rather than stall behind them.
      if (rafId && waited < 1500) { hover(x, y, waited + 150); return; }
      const id = pickAt(x, y);
      const known = id && PART_INFO[PARTS[id]?.[0]];
      canvas.classList.toggle('pickable', !!known);
      tip.hidden = !known;
      if (known) {
        tip.textContent = PARTS[id][1];
        // Percentages in a translate refer to the label itself, which flips it to the pointer's left near the edge.
        tip.style.transform = x > view.w - 240 ? `translate(calc(${x - 14}px - 100%), ${y + 16}px)` : `translate(${x + 14}px, ${y + 16}px)`;
      }
    }, waited ? 150 : 70);
  }

  // ---- layers and the parts list --------------------------------------------
  const hiddenLayers = new Set();
  const layerOf = {}; // part id -> the layer that hides it
  for (const layer of LAYERS) for (const key of layer.parts) layerOf[PART_ID[key]] = layer.id;

  function applyLayers() {
    const ids = [];
    for (const layer of LAYERS) if (hiddenLayers.has(layer.id)) for (const key of layer.parts) ids.push(PART_ID[key]);
    renderer.setHidden(ids);
    $('btn-restore').disabled = hiddenLayers.size === 0;
    if (selected && hiddenLayers.has(layerOf[selected])) select(0);
    for (const box of $('layer-list').querySelectorAll('input')) box.checked = !hiddenLayers.has(box.value);
    hideTip();
    invalidate();
  }
  function setLayer(id, visible) {
    if (visible) hiddenLayers.delete(id);
    else hiddenLayers.add(id);
    applyLayers();
  }
  for (const layer of LAYERS) {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = layer.id;
    box.checked = true;
    box.addEventListener('change', () => setLayer(layer.id, box.checked));
    const text = document.createElement('span');
    text.textContent = layer.label;
    label.append(box, text);
    $('layer-list').appendChild(label);
  }
  PARTS.map(([key, name], id) => ({ key, name, id }))
    .filter((p) => p.id > 0 && PART_INFO[p.key])
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = p.name;
      b.dataset.part = String(p.id);
      b.setAttribute('aria-current', 'false');
      b.addEventListener('click', () => {
        goPart(p.id);
        toggleModelPanel(false);
        $('btn-inspect-close').focus();
      });
      $('part-list').appendChild(b);
    });
  const search = $('part-search');
  function filterParts() {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    for (const b of $('part-list').children) {
      b.hidden = !b.textContent.toLowerCase().includes(query);
      if (!b.hidden) matches++;
    }
    $('part-count').textContent = String(matches);
    $('no-parts').hidden = matches !== 0;
  }
  search.addEventListener('input', filterParts);
  filterParts();
  $('btn-restore').addEventListener('click', () => {
    hiddenLayers.clear();
    applyLayers();
  });
  function toggleModelPanel(force) {
    const panel = $('model-panel');
    const show = force ?? panel.hidden;
    if (show) { toggleTour(false); toggleHelp(false); toggleSources(false); }
    panel.hidden = !show;
    $('btn-layers').setAttribute('aria-expanded', String(show));
  }

  // ---- sources and the advisory ---------------------------------------------
  const sourceById = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
  const sourceLink = (source, text) => externalLink(source.url, text);
  $('sources-advisory').textContent = ADVISORY;

  // The advisory card is shown on every visit. Nothing remembers that it was
  // dismissed, so it cannot be skipped by having seen it before.
  $('advisory-text').textContent = ADVISORY;
  $('advisory').hidden = false;
  function dismissAdvisory(thenSources) {
    $('advisory').hidden = true;
    $('explorer').inert = false;
    canvas.focus();
    followLink(thenSources);
    if (thenSources) {
      toggleSources(true);
      $('btn-sources').focus();
    }
  }
  $('btn-advisory-ok').addEventListener('click', () => dismissAdvisory(false));
  $('btn-advisory-sources').addEventListener('click', () => dismissAdvisory(true));
  for (const source of SOURCES) {
    const li = document.createElement('li');
    const meta = document.createElement('span');
    meta.textContent = source.publisher;
    li.append(sourceLink(source, source.title), meta);
    if (source.note) {
      const note = document.createElement('small');
      note.textContent = source.note;
      li.appendChild(note);
    }
    $('source-list').appendChild(li);
  }
  function toggleSources(force) {
    const panel = $('sources');
    const show = force ?? panel.hidden;
    if (show) { toggleTour(false); toggleHelp(false); toggleModelPanel(false); }
    panel.hidden = !show;
    $('btn-sources').setAttribute('aria-expanded', String(show));
  }

  // ---- the handbook, and links into the page ---------------------------------
  function show(kind, key) {
    if (kind === 'part') {
      goPart(PART_ID[key]);
      $('btn-inspect-close').focus();
      return;
    }
    select(0);
    goStop(STOPS.findIndex((s) => (kind === 'step' ? s.sequence : s.id === key)));
    if (kind === 'step') {
      seekSequence(STEP_SEEK[key], { fromSlider: true });
      renderer.invalidateShadows();
    }
    canvas.focus();
  }
  const reader = createReader(show, (chapter) => {
    if (chapter) setLink('read', chapter);
    else {
      linkToView();
      invalidate(); // nothing was drawn while the handbook covered the model
    }
  });

  // The address names what is on show: #stop/bed, #part/basket or #read/accident,
  // and nothing at all for the first stop. It is replaced rather than added to,
  // so Back still leaves the page.
  function setLink(kind, key) {
    const hash = kind === 'stop' && key === STOPS[0].id ? '' : `#${kind}/${key}`;
    if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
  }
  function linkToView() {
    if (selected) setLink('part', PARTS[selected][0]);
    else setLink('stop', STOPS[stopIndex].id);
  }
  function followLink(modelOnly = false) {
    const [kind, key] = location.hash.slice(1).split('/');
    if (kind === 'read') {
      if (!modelOnly) reader.toggle(true, key);
    } else if (kind === 'part' ? PART_VIEWS[key] : kind === 'stop' && STOPS.some((s) => s.id === key)) {
      reader.toggle(false);
      show(kind, key);
    }
  }
  window.addEventListener('hashchange', () => {
    if (!$('advisory').hidden) return;
    if (location.hash) followLink();
    else {
      reader.toggle(false);
      show('stop', STOPS[0].id);
    }
  });

  // ---- which GPU ------------------------------------------------------------
  // A page cannot choose the graphics card: on Windows the browser runs on
  // whichever one the system assigns it, whatever the page asks for. All the
  // page can do is notice that it landed on integrated graphics and say how
  // to change that.
  const gpuShortName = renderer.gpuName.replace(/^ANGLE \([^,]*,\s*/, '').replace(/\s*(\(0x[0-9A-Fa-f]+\)|Direct3D|OpenGL|Vulkan|Metal|vs_|,).*$/, '') || renderer.gpuName;
  const GPU_NOTE_KEY = 'ice-condenser.gpu-note-dismissed';
  const stored = (fn) => { try { return fn(); } catch (err) { return null; } }; // storage can be blocked
  if (renderer.integrated && /Windows/.test(navigator.userAgent) && !stored(() => localStorage.getItem(GPU_NOTE_KEY))) {
    $('gpu-note-name').textContent = gpuShortName;
    $('gpu-note').hidden = false;
  }
  $('btn-gpu-how').addEventListener('click', () => {
    const open = $('gpu-note-steps').hidden;
    $('gpu-note-steps').hidden = !open;
    $('gpu-note-alt').hidden = !open;
    $('btn-gpu-how').setAttribute('aria-expanded', String(open));
  });
  $('btn-gpu-dismiss').addEventListener('click', () => {
    $('gpu-note').hidden = true;
    stored(() => localStorage.setItem(GPU_NOTE_KEY, '1'));
  });

  // ---- tour UI --------------------------------------------------------------
  let stopIndex = 0;
  const seq = { playing: false, paused: false, t: 0, fade: 0, doorsOpen: false, nudged: false };
  const doorPose = [0, 0, 0];
  const demo = { open: false, amount: 0 };
  let speed = 1;
  let labelsEnabled = true;
  let poolDepth = 0; // meltwater depth last written, in metres
  const cooling = { on: false, t: 0, fade: 0 }; // sprays and air return on the long-term cooling stop
  let litStep = -2; // step last highlighted in the list; -2 forces a refresh
  let scrubShown = -1; // slider value last written to the DOM
  const cardBody = $('card-body');
  function markOverflow() {
    cardBody.classList.toggle('overflowing', cardBody.scrollHeight - cardBody.clientHeight - cardBody.scrollTop > 2);
  }
  cardBody.addEventListener('scroll', markOverflow, { passive: true });
  new ResizeObserver(markOverflow).observe(cardBody);
  const dots = $('dots');
  STOPS.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Stop ${i + 1}: ${s.title}`);
    b.title = s.title;
    b.addEventListener('click', () => goStop(i));
    dots.appendChild(b);
    const item = b.cloneNode();
    item.textContent = s.title;
    if (s.sequence || s.cooling || s.demo) item.appendChild(icon('play'));
    item.addEventListener('click', () => {
      goStop(i);
      $('btn-tour').focus();
    });
    $('tour-list').appendChild(item);
  });
  function toggleTour(show = $('tour-list').hidden) {
    $('btn-tour').setAttribute('aria-expanded', String(show));
    $('tour-list').hidden = !show;
    if (show) {
      toggleHelp(false);
      toggleSources(false);
      toggleModelPanel(false);
      $('tour-list').children[stopIndex].focus();
    }
  }
  const calloutLayer = $('callouts');
  let callouts = [];

  const playLabel = () => !seq.playing ? 'Play sequence' : !seq.paused ? 'Pause' : seq.t >= SEQUENCE_LENGTH ? 'Replay' : 'Resume';
  const coolingLabel = () => cooling.on ? 'Hide sprays and air return' : 'Show sprays and air return';
  const demoLabel = () => (demo.open ? 'Close ' : 'Open ') + (STOPS[stopIndex].demo === 'deck' ? 'deck doors' : 'inlet doors');

  function playbackButton(text, fn, active) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'play';
    b.addEventListener('click', fn);
    setPlaybackLabel(b, text, active);
    return b;
  }
  function setPlaybackLabel(b, text, active) {
    b.replaceChildren(icon(active ? 'pause' : 'play'), text);
  }
  function legend(items) {
    const key = document.createElement('div');
    key.className = 'legend';
    for (const [color, label] of items) {
      const item = document.createElement('span');
      item.className = color;
      item.textContent = label;
      key.appendChild(item);
    }
    return key;
  }

  function renderCard() {
    const stop = STOPS[stopIndex];
    $('card-index').textContent = `${String(stopIndex + 1).padStart(2, '0')} / ${String(STOPS.length).padStart(2, '0')}`;
    $('card-title').textContent = stop.title;
    const body = cardBody;
    body.textContent = '';
    if (stop.demo) {
      const btn = playbackButton(demoLabel(), () => toggleDoors(), demo.open);
      btn.id = 'btn-demo';
      btn.setAttribute('aria-pressed', String(demo.open));
      body.appendChild(btn);
    }
    if (stop.cooling) {
      const btn = playbackButton(coolingLabel(), () => toggleCooling(), cooling.on);
      btn.id = 'btn-cooling';
      btn.setAttribute('aria-pressed', String(cooling.on));
      body.append(btn, legend([['water', 'Spray'], ['air', 'Air return']]));
    }
    if (!stop.sequence) for (const text of stop.body) {
      const p = document.createElement('p');
      p.textContent = text;
      body.appendChild(p);
    }
    if (stop.steps) {
      const bar = document.createElement('div');
      bar.className = 'transport';
      const play = playbackButton(playLabel(), playPause, seq.playing && !seq.paused);
      play.id = 'btn-play';
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'icon-btn';
      reset.id = 'btn-seq-reset';
      reset.title = 'Reset sequence';
      reset.setAttribute('aria-label', reset.title);
      reset.appendChild(icon('reset'));
      reset.addEventListener('click', () => toggleSequence(false));
      const rate = document.createElement('select');
      rate.id = 'speed';
      rate.setAttribute('aria-label', 'Playback speed');
      for (const value of [0.25, 0.5, 1, 2]) rate.add(new Option(value + '×', String(value), false, value === speed));
      rate.addEventListener('change', () => { speed = Number(rate.value); });
      const time = document.createElement('span');
      time.id = 'elapsed';
      time.setAttribute('aria-hidden', 'true');
      bar.append(play, rate, reset);
      body.appendChild(bar);
      const caption = document.createElement('div');
      caption.className = 'timeline-caption';
      const stage = document.createElement('span');
      stage.id = 'stage';
      caption.append(stage, time);
      body.appendChild(caption);

      const scrub = document.createElement('input');
      scrub.type = 'range';
      scrub.id = 'seq-scrub';
      scrub.className = 'scrub';
      scrub.min = '0';
      scrub.max = String(SEQUENCE_LENGTH);
      scrub.step = '0.05';
      scrub.value = String(Math.min(SEQUENCE_LENGTH, seq.t));
      scrub.setAttribute('aria-label', 'Position in the sequence');
      scrub.addEventListener('input', () => seekSequence(Number(scrub.value), { fromSlider: true }));
      // Once the handle is let go, rebuild the shadow maps for the doors as they now stand.
      scrub.addEventListener('change', () => { if (seq.paused) { renderer.invalidateShadows(); invalidate(); } });
      body.append(scrub, legend([['steam', 'Steam'], ['vapor', 'Cooled flow'], ['water', 'Meltwater']]));
      scrubShown = -1;

      const ol = document.createElement('ol');
      ol.className = 'steps';
      ol.id = 'steps';
      stop.steps.forEach((text, i) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.addEventListener('click', () => seekSequence(STEP_SEEK[i]));
        li.appendChild(b);
        ol.appendChild(li);
      });
      body.appendChild(ol);
      const note = document.createElement('p');
      note.className = 'note';
      note.textContent = stop.body.join(' ');
      body.appendChild(note);
      litStep = -2;
      updateTimeline();
    }
    if (stop.figures) {
      const f = document.createElement('div');
      f.className = 'figures';
      for (const [value, label] of stop.figures) {
        const d = document.createElement('div');
        const b = document.createElement('b');
        b.textContent = value;
        const s = document.createElement('span');
        s.textContent = label;
        d.append(b, s);
        f.appendChild(d);
      }
      body.appendChild(f);
    }
    const detail = STOP_DETAIL[stop.id];
    body.append(el('h2', {}, 'In depth'), ...moreSections(detail.more, markOverflow),
      el('button', { type: 'button', class: 'show-link', onclick: () => reader.toggle(true, detail.read) }, icon('read'), 'Read the handbook chapter'));
    if (stop.sources) {
      const refs = document.createElement('details');
      refs.className = 'refs';
      const summary = document.createElement('summary');
      summary.append(icon('book'), 'Sources for this stop (' + stop.sources.length + ')', icon('down'));
      refs.appendChild(summary);
      for (const id of stop.sources) refs.appendChild(sourceLink(sourceById[id], sourceById[id].short));
      if (stopIndex === 0 || stop.sequence) {
        const n = document.createElement('p');
        n.className = 'note';
        n.textContent = NOTE;
        refs.appendChild(n);
      }
      refs.addEventListener('toggle', () => {
        if (refs.open) body.scrollTop = body.scrollHeight;
        markOverflow();
      });
      body.appendChild(refs);
    }
    body.scrollTop = 0;
    for (const nav of [dots, $('tour-list')]) {
      [...nav.children].forEach((d, i) => d.setAttribute('aria-current', String(i === stopIndex)));
    }
    $('btn-prev').disabled = stopIndex === 0;
    const next = $('btn-next');
    const last = stopIndex === STOPS.length - 1;
    next.querySelector('span').textContent = last ? 'Restart tour' : 'Next stop';
    next.title = STOPS[last ? 0 : stopIndex + 1].title;
    next.setAttribute('aria-label', last ? 'Restart tour' : 'Next stop, ' + next.title);
    markOverflow();
  }

  function renderLabels(labels = []) {
    calloutLayer.textContent = '';
    callouts = labels.map(([key, label]) => {
      const el = document.createElement('div');
      el.className = 'callout';
      const id = PART_ID[LABEL_PARTS[key] || key];
      const tag = document.createElement(id ? 'button' : 'span');
      tag.textContent = label;
      if (id) {
        tag.type = 'button';
        tag.title = 'Identify ' + PARTS[id][1];
        tag.addEventListener('click', () => {
          select(id);
          $('btn-inspect-close').focus();
        });
      }
      const line = document.createElement('i');
      line.setAttribute('aria-hidden', 'true');
      el.append(line, tag);
      calloutLayer.appendChild(el);
      return { el, line, tag, id, p: ANCHORS[key] };
    });
  }

  function goStop(i, instant = false) {
    i = clamp(i, 0, STOPS.length - 1);
    toggleTour(false);
    if (i !== stopIndex) {
      select(0);
      demo.open = false;
      demo.amount = 0;
      // Both animations share one point buffer. End the previous one here
      // so its fade-out cannot overwrite a newly started animation.
      if (seq.playing || seq.fade || cooling.on || cooling.fade) {
        Object.assign(seq, { playing: false, paused: false, t: 0, fade: 0, doorsOpen: false, nudged: false });
        Object.assign(cooling, { on: false, t: 0, fade: 0 });
        renderer.setPoints(flow.data, 0);
        renderer.flowTime = 0;
        setPool(0);
      }
      setDoors([0, 0, 0], true);
    }
    stopIndex = i;
    renderCard();
    const { offX } = view;
    applySize();
    if (!instant) view.offX = offX; // the picture slides to its new place instead of jumping there
    setPreset('tour', instant);
    if (!instant) setLink('stop', STOPS[i].id);
  }

  // ---- pipe-break sequence --------------------------------------------------
  function syncPlayButton() {
    const btn = $('btn-play');
    if (btn) setPlaybackLabel(btn, playLabel(), seq.playing && !seq.paused);
  }
  /** Starts the sequence from the beginning, or stops it and closes the doors. */
  function toggleSequence(on = !seq.playing) {
    seq.playing = on;
    seq.paused = false;
    if (on) { seq.t = 0; seq.doorsOpen = true; }
    syncPlayButton();
    invalidate();
  }
  function pauseSequence(paused = true) {
    if (!seq.playing || seq.paused === paused) return;
    seq.paused = paused;
    // A paused frame is refined like any still, so its shadows should match the doors.
    if (paused) renderer.invalidateShadows();
    syncPlayButton();
    invalidate();
  }
  function playPause() {
    if (!seq.playing || seq.t >= SEQUENCE_LENGTH) toggleSequence(true);
    else pauseSequence(!seq.paused);
  }
  /** Slider input holds the chosen frame even if the sequence was moving. */
  function seekSequence(t, { fromSlider = false } = {}) {
    seq.playing = true;
    seq.doorsOpen = true;
    if (fromSlider) seq.paused = true;
    seq.t = clamp(t, 0, SEQUENCE_LENGTH);
    seq.fade = 1;
    seq.nudged = true; // draw the move at sequence resolution, like any other sequence frame
    if (!fromSlider && seq.paused) renderer.invalidateShadows();
    syncPlayButton();
    invalidate();
  }

  // ---- long-term cooling view ------------------------------------------------
  function toggleCooling(on = !cooling.on) {
    cooling.on = on;
    const btn = $('btn-cooling');
    if (btn) {
      setPlaybackLabel(btn, coolingLabel(), on);
      btn.setAttribute('aria-pressed', String(on));
    }
    invalidate();
  }
  /** Advances the sprays and air return; true while they still need frames. */
  function updateCooling(dt) {
    if (!cooling.on && cooling.fade <= 0) return false;
    cooling.fade = cooling.on ? Math.min(1, cooling.fade + dt * 1.5) : Math.max(0, cooling.fade - dt * 2);
    cooling.t += dt;
    renderer.setPoints(coolingFlow.data, cooling.fade > 0 ? coolingFlow.update(cooling.t, cooling.fade) : 0);
    return true;
  }

  function setDoors(pose, settled) {
    if (pose.every((v, i) => v === doorPose[i])) return;
    built.setDoors(...pose);
    const groups = [built.doors.lower, built.doors.mid, built.doors.top];
    groups.forEach((group, i) => {
      if (pose[i] !== doorPose[i]) renderer.updateInstances(handles[group.name], group.matrices);
      doorPose[i] = pose[i];
    });
    if (settled) renderer.invalidateShadows();
  }
  function setPool(depth) {
    if (poolDepth === depth) return;
    poolDepth = depth;
    built.setWater(depth);
    renderer.updateInstances(handles.meltwater, built.water.matrices);
  }

  function toggleDoors() {
    demo.open = !demo.open;
    const btn = $('btn-demo');
    btn.setAttribute('aria-pressed', String(demo.open));
    setPlaybackLabel(btn, demoLabel(), demo.open);
    if (demo.open && hiddenLayers.has('iceStructure')) setLayer('iceStructure', true);
    invalidate();
  }

  function updateTimeline() {
    const active = seq.playing ? STEP_STARTS.findLastIndex((t) => seq.t >= t) : -1;
    if (active !== litStep) {
      litStep = active;
      const list = $('steps');
      const stage = $('stage');
      if (stage) stage.textContent = active < 0 ? 'Illustrative timing' : 'Step ' + (active + 1) + ' of ' + STEP_STARTS.length + ' · illustrative';
      if (list) [...list.children].forEach((li, i) => {
        li.classList.toggle('on', i === active);
        li.firstChild.setAttribute('aria-current', String(i === active));
      });
    }
    const shown = seq.playing ? Math.round(seq.t * 20) / 20 : 0;
    if (shown === scrubShown) return;
    scrubShown = shown;
    const scrub = $('seq-scrub');
    if (scrub) {
      scrub.value = String(shown);
      $('elapsed').textContent = shown.toFixed(1) + ' / ' + SEQUENCE_LENGTH + ' s';
    }
  }

  /** Returns true for each changed pose, including the last one before rest. */
  function updateSequence(dt) {
    const mode = STOPS[stopIndex].demo;
    if (mode) {
      const target = Number(demo.open);
      if (demo.amount === target) return false;
      const delta = motion.matches ? 1 : dt / (mode === 'deck' ? 1.65 : 1.05);
      demo.amount = clamp(demo.amount + (demo.open ? delta : -delta), 0, 1);
      setDoors(doorPoseAt(0, 0, mode, demo.amount), demo.amount === target);
      return true;
    }
    if (!seq.playing && !seq.doorsOpen) return false;
    // No repeated particle generation, uploads or time advance while refining.
    if (seq.paused && !seq.nudged && seq.fade === 1) return false;
    if (seq.playing) {
      if (!seq.paused) seq.t = Math.min(SEQUENCE_LENGTH, seq.t + dt * speed);
      seq.fade = Math.min(1, seq.fade + dt * 2);
      if (seq.t === SEQUENCE_LENGTH) pauseSequence();
    } else {
      seq.fade = Math.max(0, seq.fade - dt * 1.5);
    }
    const k = seq.playing ? 1 : seq.fade;
    setDoors(doorPoseAt(seq.t, k), false);
    setPool(Math.round(smoothstep(4.5, SEQUENCE_LENGTH, seq.t) * 0.7 * k * 200) / 200);
    renderer.flowTime = seq.t;
    if (seq.fade > 0) {
      renderer.setPoints(flow.data, flow.update(seq.t, seq.fade));
    } else {
      renderer.setPoints(flow.data, 0);
      seq.doorsOpen = false;
      seq.t = renderer.flowTime = 0;
      renderer.invalidateShadows();
    }
    updateTimeline();
    seq.nudged = false;
    return true;
  }

  // ---- input ----------------------------------------------------------------
  const pointers = new Map();
  let pinch = 0;
  let multiTouch = false; // a second finger joined this gesture, so it is not a tap
  function touchUser() {
    if (!userMoved) for (const b of $('views').children) b.setAttribute('aria-pressed', 'false');
    userMoved = true;
    hideTip();
    invalidate();
  }
  function orbit(dx, dy) {
    interruptFlight();
    goal.az -= dx * 0.0052;
    goal.el = clamp(goal.el + dy * 0.0045, -6 * DEG, 86 * DEG);
    touchUser();
  }
  function pan(dx, dy) {
    interruptFlight();
    const s = (goal.dist * Math.tan(FOV / 2) * 2) / view.h;
    const ca = Math.cos(goal.az), sa = Math.sin(goal.az);
    goal.tx = clamp(goal.tx - dx * s * ca, -30, 30);
    goal.tz = clamp(goal.tz + dx * s * sa, -30, 30);
    goal.ty = clamp(goal.ty + dy * s, 0, 58);
    touchUser();
  }
  function zoom(factor) {
    interruptFlight();
    goal.dist = clamp(goal.dist * factor, 9, 330);
    touchUser();
  }
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    // A press that travels less than `slop` pixels is a click on a part, not a drag. Fingers wander more than mice.
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button, shift: e.shiftKey, travel: 0, slop: e.pointerType === 'mouse' ? 4 : 12 });
    canvas.classList.add('dragging');
    hideTip();
    if (pointers.size === 1) multiTouch = false;
    if (pointers.size === 2) {
      multiTouch = true;
      const [a, b] = [...pointers.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) {
      if (e.pointerType === 'mouse' && pointers.size === 0) hover(e.clientX, e.clientY);
      return;
    }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (pointers.size === 1) {
      const before = p.travel;
      p.travel += Math.abs(dx) + Math.abs(dy);
      if (p.travel < p.slop) return;
      const jump = before < p.slop ? 0 : 1; // drop the pent-up movement so the view does not lurch
      if (p.button === 2 || p.button === 1 || p.shift) pan(dx * jump, dy * jump);
      else orbit(dx * jump, dy * jump);
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0 && d > 0) zoom(pinch / d);
      pinch = d;
      pan(dx / 2, dy / 2);
    }
  });
  const release = (e) => {
    const p = pointers.get(e.pointerId);
    pointers.delete(e.pointerId);
    if (pointers.size === 0) canvas.classList.remove('dragging');
    pinch = 0;
    if (p && e.type === 'pointerup' && p.button === 0 && !p.shift && p.travel < p.slop && !multiTouch) select(pickAt(e.clientX, e.clientY));
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', hideTip);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    hideTip();
    const unit = e.deltaMode === 1 ? 32 : 1;
    zoom(Math.exp(clamp(e.deltaY * unit, -400, 400) * 0.0011));
  }, { passive: false });

  function resetView() { setPreset('tour'); }
  function toggleHelp(force) {
    const help = $('help');
    const show = force ?? help.hidden;
    if (show) { toggleTour(false); toggleModelPanel(false); toggleSources(false); }
    help.hidden = !show;
    $('btn-help').setAttribute('aria-expanded', String(show));
  }
  window.addEventListener('keydown', (e) => {
    const t = e.target;
    // While the advisory card is up it takes the keyboard: Escape closes it,
    // its own buttons work as usual, and no shortcut reaches the model.
    if (!$('advisory').hidden) {
      if (e.key === 'Escape') { dismissAdvisory(false); e.preventDefault(); }
      return;
    }
    // So does the handbook while it covers the model, wherever the focus is.
    if (reader.isOpen()) {
      if (e.key === 'Escape') { reader.escape(); e.preventDefault(); }
      return;
    }
    if (t === search && e.key !== 'Escape') return;
    if (t instanceof HTMLSelectElement) return;
    // Leave a focused control its own keys: buttons activate, sections open, the slider scrubs, the part panel scrolls.
    if (t instanceof Element && t.closest('button, summary, a') && (e.key === ' ' || e.key === 'Enter')) return;
    if (t instanceof Element && t.closest('#inspect-body') && /^(ArrowUp|ArrowDown|Page|Home|End)/.test(e.key)) return;
    if (t instanceof HTMLInputElement && (e.key === ' ' || e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End' || e.key.startsWith('Page'))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowLeft') orbit(40, 0);
    else if (k === 'ArrowRight') orbit(-40, 0);
    else if (k === 'ArrowUp') orbit(0, 30);
    else if (k === 'ArrowDown') orbit(0, -30);
    else if (k === '+' || k === '=') zoom(0.88);
    else if (k === '-' || k === '_') zoom(1.14);
    else if (k === 'r' || k === 'R' || k === 'Home') resetView();
    else if (k === 'h' || k === 'H' || k === '?') toggleHelp();
    else if (k === 'g' || k === 'G') toggleStats();
    else if (k === 'l' || k === 'L') toggleModelPanel();
    else if (k === 's' || k === 'S') toggleSources();
    else if (k === 'b' || k === 'B') reader.toggle(true);
    else if ((k === 'f' || k === 'F') && selected) goPart(selected);
    else if (k === ' ' && STOPS[stopIndex].sequence) playPause();
    else if (k === ' ' && STOPS[stopIndex].cooling) toggleCooling();
    else if (k === ' ' && STOPS[stopIndex].demo) toggleDoors();
    else if (k === 'Escape') {
      if (!$('tour-list').hidden) { toggleTour(false); $('btn-tour').focus(); }
      else if (!$('help').hidden) { toggleHelp(false); $('btn-help').focus(); }
      else if (!$('sources').hidden) { toggleSources(false); $('btn-sources').focus(); }
      else if (!$('model-panel').hidden) { toggleModelPanel(false); $('btn-layers').focus(); }
      else { select(0); canvas.focus(); }
    }
    else if (k === ']') goStop(stopIndex + 1);
    else if (k === '[') goStop(stopIndex - 1);
    else return;
    e.preventDefault();
  });

  for (const b of $('views').children) b.addEventListener('click', () => setPreset(b.dataset.view));
  $('btn-in').addEventListener('click', () => zoom(0.8));
  $('btn-out').addEventListener('click', () => zoom(1.25));
  $('btn-reset').addEventListener('click', resetView);
  $('btn-tour').addEventListener('click', () => toggleTour());
  $('btn-labels').addEventListener('click', () => {
    labelsEnabled = !labelsEnabled;
    $('btn-labels').setAttribute('aria-pressed', String(labelsEnabled));
    calloutLayer.hidden = !labelsEnabled || !!selected;
    if (!calloutLayer.hidden) refreshLabels();
  });
  for (const close of document.querySelectorAll('.panel-head .close')) {
    const button = document.querySelector('button[aria-controls="' + close.closest('aside').id + '"]');
    close.addEventListener('click', () => { button.click(); button.focus(); });
  }
  $('btn-help').addEventListener('click', () => toggleHelp());
  $('btn-layers').addEventListener('click', () => toggleModelPanel());
  $('btn-sources').addEventListener('click', () => toggleSources());
  $('btn-read').addEventListener('click', () => reader.toggle(true));
  $('btn-prev').addEventListener('click', () => goStop(stopIndex - 1));
  $('btn-next').addEventListener('click', () => goStop((stopIndex + 1) % STOPS.length));
  $('btn-locate').addEventListener('click', () => goPart(selected));
  $('btn-inspect-close').addEventListener('click', () => { select(0); canvas.focus(); });
  $('btn-collapse').addEventListener('click', () => {
    const collapsed = $('card').classList.toggle('collapsed');
    applySize();
    if (!userMoved) setPreset(preset, true);
    $('btn-collapse').setAttribute('aria-expanded', String(!collapsed));
    $('btn-collapse').setAttribute('aria-label', collapsed ? 'Expand the description' : 'Collapse the description');
  });
  $('btn-still').addEventListener('click', () => {
    still = !still;
    $('btn-still').setAttribute('aria-pressed', String(still));
    applySize();
  });
  document.addEventListener('pointerdown', (e) => {
    if (!$('tour-list').hidden && !e.target.closest('#tour-list, #btn-tour')) toggleTour(false);
    if (!$('help').hidden && !e.target.closest('#help') && !e.target.closest('#btn-help')) toggleHelp(false);
  });

  // Coming back to the tab: draw a fresh frame rather than trust what the browser kept.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) invalidate(); });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applySize();
      if (!userMoved) setPreset(preset, true);
    }, 80);
  });

  // ---- callouts -------------------------------------------------------------
  function refreshLabels() {
    const m = matrices();
    updateCallouts(mul(m.proj, m.view));
  }
  function updateCallouts(vp) {
    if (calloutLayer.hidden || view.narrow || view.h <= 520) return;
    const sv = presetView();
    let dAz = Math.abs(cam.az - sv.az) % (Math.PI * 2);
    if (dAz > Math.PI) dAz = Math.PI * 2 - dAz;
    const near = (!flight || elapsed > flight.duration * 0.8)
      && dAz < 0.5 && Math.abs(cam.el - sv.el) < 0.4
      && cam.dist / sv.dist > 0.55 && cam.dist / sv.dist < 1.7;
    const centre = view.w * (1 + view.offX) / 2;
    const columns = [[], []];
    for (const c of callouts) c.width ||= c.tag.offsetWidth;
    for (const c of callouts) {
      const q = xfPoint4(vp, c.p);
      c.x = (q[0] / q[3] * 0.5 + 0.5) * view.w;
      c.y = (0.5 - q[1] / q[3] * 0.5) * view.h;
      const on = near && !renderer.hidden[c.id] && q[3] > 0
        && c.x > view.left && c.x < view.w - 18 && c.y > 65 && c.y < view.h - 70;
      c.el.classList.toggle('show', on);
      if (on) columns[Number(c.x >= centre)].push(c);
    }
    // Anchor text to two rails. Only transforms change while orbiting.
    columns.forEach((column, i) => {
      const dir = i ? 1 : -1;
      const limit = i ? view.labelRight - centre : centre - view.left;
      const span = Math.min(view.h * 0.35, limit - Math.max(0, ...column.map((c) => c.width)) - 4);
      const x = centre + dir * span;
      placeLabels(column, 92, view.h - 92, 48);
      const occupied = [];
      for (const c of column) {
        // A close-up can put the anchor itself inside the label column.
        // Nudge the label to the nearest clear row, keeping its pin fixed.
        const blocked = column.filter((p) => (p.x - x) * dir >= -18 && (p.x - x) * dir <= c.width + 18);
        const row = [0, -40, 40, -80, 80, -120, 120].map((d) => c.labelY + d).find((v) =>
          v >= 84 && v <= view.h - 84 && occupied.every((y) => Math.abs(y - v) >= 36)
          && blocked.every((p) => Math.abs(p.y - v) >= 27));
        if (row === undefined || span < 2) {
          c.el.classList.remove('show');
          continue;
        }
        c.labelY = row;
        occupied.push(row);
        const dx = x - c.x, dy = c.labelY - c.y;
        c.el.style.transform = 'translate(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px)';
        c.line.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad) scaleX(' + Math.hypot(dx, dy) + ')';
        c.tag.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) translate(' + (i ? 0 : -100) + '%, -50%)';
      }
    });
  }

  // ---- performance readout --------------------------------------------------
  const statsEl = $('stats');
  const perf = { on: false, frames: 0, since: 0, fps: 0, idle: true };
  function toggleStats() {
    perf.on = !perf.on;
    statsEl.hidden = !perf.on;
    if (perf.on) { writeStats(); kick(); }
  }
  function writeStats() {
    const r = renderer;
    const scale = Math.round((r.viewW / r.width) * 100);
    const gpu = r.timerExt ? (r.gpuMs == null ? 'measuring…' : `${r.gpuMs.toFixed(2)} ms per frame`) : 'not reported by this browser';
    statsEl.textContent = [
      perf.idle ? 'Idle: nothing is being drawn' : `${perf.fps.toFixed(0)} frames/s drawn`,
      `GPU time    ${gpu}`,
      `Resolution  ${r.viewW} × ${r.viewH} (${scale}%), ${r.maxSamples}× MSAA`,
      `Samples     ${r.sample} / ${maxSamples()}`,
      `Triangles   ${Math.round(r.stats.triangles / 1000)}k in ${r.stats.draws} draws, last frame`,
      `Baskets     detail level ${handles.baskets.lod + 1} of ${handles.baskets.levels.length}`,
      `GPU memory  ≈ ${Math.round(r.memoryEstimate() / 1048576)} MB`,
      `${r.gpuName} (${r.tier} graphics)`,
    ].join('\n');
  }
  function tickStats(now, drew, again) {
    if (drew) perf.frames++;
    const idle = !again;
    if (now - perf.since >= 500 || idle !== perf.idle) {
      perf.fps = perf.since ? (perf.frames * 1000) / Math.max(1, now - perf.since) : 0;
      perf.frames = 0;
      perf.since = now;
      perf.idle = idle;
      if (perf.on) writeStats();
    }
  }

  // ---- frame loop -----------------------------------------------------------
  const status = $('status');
  let lastTick = -1e9;
  let lastRefine = -1e9;
  let settleTimer = 0;
  let asleep = true; // the loop is stopped; the next frame must not treat the gap as elapsed time

  function frame(now) {
    rafId = 0;
    if (lost) return;
    if (reader.isOpen()) { asleep = true; return; } // it covers the whole window
    const since = now - lastTick;
    if (since < MIN_FRAME_MS - 0.5) { kick(); return; } // the display refreshes faster than we need: sit this one out
    lastTick = now;
    const resumed = asleep;
    asleep = false;
    const dt = resumed ? 1 / 60 : Math.min(0.1, since / 1000);

    let moving = false;
    if (flight) {
      elapsed += dt;
      flight.at(elapsed, cam);
      if (elapsed >= flight.duration) flight = null;
      moving = true;
    } else {
      const k = motion.matches ? 1 : 1 - Math.exp(-dt * 12);
      for (const key of ['az', 'el', 'dist', 'tx', 'ty', 'tz']) {
        const d = goal[key] - cam[key];
        const eps = key === 'az' || key === 'el' ? 1.5e-4 : 1.5e-3 * Math.max(1, cam.dist * 0.05);
        if (Math.abs(d) > eps) {
          cam[key] += d * k;
          moving = true;
        } else {
          cam[key] = goal[key];
        }
      }
    }
    const slide = view.goalX - view.offX;
    if (slide) {
      view.offX = motion.matches || Math.abs(slide) < 5e-4 ? view.goalX : view.offX + slide * (1 - Math.exp(-dt * 6));
      moving = true;
    }
    const sequenceBusy = updateSequence(dt), coolingBusy = updateCooling(dt); // both must run every frame
    const animating = sequenceBusy || coolingBusy;
    const active = moving || animating || dirty;
    let drew = false, again = true;

    if (active) {
      if ((moving || animating) && !resumed) govern(since, now);
      // One-off redraws (a selection, a resize) go straight to full resolution.
      const scale = moving ? Math.min(budgetScale(MOTION_PIXELS), gov.scale)
        : animating ? Math.min(budgetScale(SEQUENCE_PIXELS), gov.scale) : 1;
      const m = matrices();
      chooseBasketLod(m);
      renderer.render(m, { reset: true, scale });
      if (moving || dirty) updateCallouts(mul(m.proj, m.view));
      dirty = false;
      drew = true;
      settleTimer = now;
      status.classList.remove('show');
    } else if (now - settleTimer > SETTLE_MS) {
      if (renderer.viewW !== renderer.width || renderer.viewH !== renderer.height) {
        renderer.render(matrices(), { reset: true }); // back to full resolution
        drew = true;
      } else if (renderer.sample < maxSamples() && now - lastRefine >= REFINE_FRAME_MS - 0.5) {
        renderer.render(matrices());
        lastRefine = now;
        drew = true;
        status.textContent = `${still ? 'Still' : 'Refining'} · ${renderer.sample}/${maxSamples()}`;
        status.classList.add('show');
        if (renderer.sample >= maxSamples()) setTimeout(() => status.classList.remove('show'), 900);
      }
      again = renderer.sample < maxSamples();
    }
    tickStats(now, drew, again);
    if (again) kick();
    else asleep = true;
  }

  // ---- go -------------------------------------------------------------------
  goStop(0, true);
  {
    const m = matrices();
    chooseBasketLod(m);
    renderer.render(m, { reset: true });
  }
  setProgress(1, 'Ready');
  await nextFrame();
  $('loader').classList.add('done');
  if (!$('advisory').hidden) $('btn-advisory-ok').focus();
  setTimeout(() => { $('loader').hidden = true; }, 700);
  kick();

  // Hooks for automated checks and for measuring (no effect on normal use).
  window.__ice = {
    renderer, cam, goal, view, stops: STOPS, parts: PARTS, triangles: built.triangles,
    setView(v) { interruptFlight(); Object.assign(goal, v); Object.assign(cam, goal); touchUser(); },
    goStop, toggleSequence, pauseSequence, seekSequence, toggleCooling, select, goPart, reader, show, pickAt, toggleStats, setLayer, toggleModelPanel,
    state: () => ({
      sample: renderer.sample, max: maxSamples(), scale: renderer.viewW / renderer.width, governor: gov.scale,
      still, hdr: renderer.hdr, gpu: renderer.gpuName, gpuMs: renderer.gpuMs, basketLod: handles.baskets.lod,
      selected, looping: rafId !== 0, triangles: renderer.stats.triangles, seq: { ...seq }, speed, doorPose: [...doorPose],
      tier: renderer.tier, hiddenLayers: [...hiddenLayers], poolDepth, cooling: { ...cooling },
    }),
    setSequenceTime(t) { seq.t = clamp(t, 0, SEQUENCE_LENGTH); seq.nudged = true; invalidate(); },
    /**
     * Times the current view with and without the depth pre-pass and returns
     * milliseconds per frame for each. Run `__ice.bench()` in the console. The
     * page freezes while it runs; each timing ends with a one-pixel read-back
     * so the GPU has really finished the work being measured.
     */
    bench(frames = 30) {
      const gl = renderer.gl, m = matrices(), px = new Uint8Array(4);
      const setting = renderer.depthPrepass;
      const time = (prepass) => {
        renderer.depthPrepass = prepass;
        const run = (n) => {
          for (let i = 0; i < n; i++) renderer.render(m, { reset: true });
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        };
        run(1); // warm-up
        const t0 = performance.now();
        run(frames);
        return +((performance.now() - t0) / frames).toFixed(2);
      };
      const withoutPrepass = time(false), withPrepass = time(true);
      renderer.depthPrepass = setting;
      invalidate();
      return { gpu: renderer.gpuName, width: renderer.width, height: renderer.height, frames, prepassInUse: setting, msPerFrame: { withoutPrepass, withPrepass } };
    },
  };
}

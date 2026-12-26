// Small purpose-built WebGL2 forward renderer.
//
// What it does (and does not) do:
//  - GGX specular + Lambert diffuse with a clearcoat lobe, lit by one shadowed
//    key light, an unshadowed rim light and an analytic studio environment.
//  - Shadow maps: one high-resolution key map and four "sky" maps used for
//    ambient visibility.
//  - Progressive accumulation while the camera rests: sub-pixel jitter
//    (anti-aliasing), a jittered key light (soft penumbra) and re-drawn sky
//    directions (ambient occlusion converges). This is a rasterised
//    approximation, not a path tracer: there is no bounced light.
//  - Linear HDR colour (RGBA16F) with ACES-fitted tone mapping and sRGB output.
//  - A depth pre-pass, so the costly main shader runs once per visible pixel
//    rather than once per surface stacked behind it.
//  - A render scale applied through the viewport, so resolution can change
//    from one frame to the next without reallocating any buffer.
//  - Part picking (one pixel, on demand) and a highlight for the selected part.
//  - Every pass skips what it cannot see: clusters outside its view, the back
//    faces of closed solids, hidden layers, and details too small to show
//    (batch.js).
//
// The renderer knows nothing of what it draws. The page tells it the extent of
// the scene and what the floor looks like through setScene().

import { MAIN_VS, MAIN_FS, DEPTH_VS, DEPTH_FS, FULLSCREEN_VS, BG_FS, COPY_FS, FINAL_FS, POINT_VS, POINT_FS, PICK_VS, PICK_FS, GHOST_VS, FLAT_FS } from './shaders.js';
import { DEG, m4, mul, chain, translate, scale, lookAt, ortho, norm, cross, mulS, add, halton } from './math.js';
import { packVertices, clusterMesh, clusterInstances, hasMirror, frustum, boxVisible, boxDistance } from './batch.js';

export class UserError extends Error {}

const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
export function hexToLinear(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [srgbToLinear(((n >> 16) & 255) / 255), srgbToLinear(((n >> 8) & 255) / 255), srgbToLinear((n & 255) / 255)];
}
const dirFrom = (azDeg, elDeg) => {
  const a = azDeg * DEG, e = elDeg * DEG;
  return [Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)];
};

const KEY_DIR = dirFrom(52, 40);
const RIM_DIR = dirFrom(-140, 26);
const STRIP_DIR = dirFrom(-48, 18);
const STATIC_SKY = [dirFrom(15, 52), dirFrom(140, 42), dirFrom(-105, 46), dirFrom(-25, 78)];
export const MAX_PARTS = 128; // part ids are looked up in a 128-bit mask

export class Renderer {
  /** `defines` switches on parts of the main shader that only some pages need. */
  constructor(canvas, { defines = [] } = {}) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new UserError('This experience needs WebGL 2, which this browser or device did not provide.');
    this.gl = gl;
    this.canvas = canvas;
    this.hdr = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    this.gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : 'unknown';
    this.software = /swiftshader|llvmpipe|software|basic render/i.test(this.gpuName);
    // Graphics built into the processor (or a phone chip), as opposed to a
    // dedicated card. These get smaller shadow maps and 2x MSAA: the picture at
    // rest is the same after refinement, and each frame costs noticeably less.
    this.integrated = !this.software && !/\bArc\b|Apple M\d/i.test(this.gpuName)
      && /Intel.*(HD Graphics|UHD|Iris|Xe Graphics)|Radeon(\(TM\))? (Graphics|Vega|R\d Graphics)|\bMali\b|Adreno|PowerVR|Apple A\d/i.test(this.gpuName);
    this.tier = this.software ? 'software' : this.integrated ? 'integrated' : 'dedicated';
    const light = this.software || this.integrated;
    this.maxSamples = Math.min(this.integrated ? 2 : 4, gl.getParameter(gl.MAX_SAMPLES));
    this.keySize = Math.min(maxTex, light ? 2048 : 4096);
    this.skySize = light ? 512 : 1024;

    const withDefines = (names) => MAIN_FS.replace('\n', '\n' + names.map((name) => `#define ${name}\n`).join(''));
    this.progs = this._programs({
      main: [MAIN_VS, withDefines(defines)],
      // The same shader without the drawn-on patterns, for the many surfaces that have none.
      plain: [MAIN_VS, withDefines(['PLAIN'])],
      depth: [DEPTH_VS, DEPTH_FS],
      bg: [FULLSCREEN_VS, BG_FS],
      copy: [FULLSCREEN_VS, COPY_FS],
      final: [FULLSCREEN_VS, FINAL_FS],
      point: [POINT_VS, POINT_FS],
      pick: [PICK_VS, PICK_FS],
      ghost: [GHOST_VS, FLAT_FS],
      flat: [FULLSCREEN_VS, FLAT_FS],
    });
    this.emptyVao = gl.createVertexArray();
    this.meshes = [];
    this.materials = {};
    this.sample = 0;
    this.exposure = 0.92;
    this.width = 0;
    this.height = 0;
    this.targets = null;
    this.mapsState = 'none';
    this.setScene({});
    this.points = null;
    this.pointCount = 0;
    this.flowTime = 0;
    // Exposed so the two paths can be compared (see __ice.bench in main.js).
    // Left off for software rasterizers: the one measured (SwiftShader) shades
    // hidden fragments either way, so there the extra pass only adds 3-6%.
    this.depthPrepass = !this.software;
    this.scale = 1; // fraction of the target's width and height drawn last frame
    this.viewW = 0;
    this.viewH = 0;
    this._skyM = new Float32Array(64);
    this._skyD = new Float32Array(12);
    this._skyB = new Float32Array(4);
    this.selected = -1; // part id to highlight, or -1
    this.ghost = true; // also tint the selected part where it is behind something
    this.hidden = new Uint8Array(MAX_PARTS); // 1 for each part id whose layer is switched off
    this._hideBits = new Uint32Array(4); // the same, a bit to a part, as the shaders read it
    this._planes = new Float32Array(24);
    this.geometryBytes = 0;
    this.stats = { triangles: 0, draws: 0 }; // work submitted by the last frame

    // GPU timing. TIME_ELAPSED queries give the real GPU cost of a frame where
    // the browser exposes them (Chrome and Edge on desktop); elsewhere gpuMs
    // stays null and callers fall back to frame intervals.
    this.timerExt = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    this._timerActive = null;
    this._timerPending = [];
    this.gpuMs = null; // most recent frame of any kind, in milliseconds
    this.gpuLight = null; // { ms, pixels } of the most recent frame that did not also redraw shadow maps

    this._initShadowMaps();
    this._initPick();
  }

  // ---- GPU timer --------------------------------------------------------------
  _timerBegin() {
    const ext = this.timerExt;
    if (!ext) return;
    const gl = this.gl;
    try {
      // Collect finished queries, oldest first.
      while (this._timerPending.length) {
        const head = this._timerPending[0];
        if (!gl.getQueryParameter(head.q, gl.QUERY_RESULT_AVAILABLE)) break;
        const disjoint = gl.getParameter(ext.GPU_DISJOINT_EXT);
        const ms = Number(gl.getQueryParameter(head.q, gl.QUERY_RESULT)) / 1e6;
        gl.deleteQuery(head.q);
        this._timerPending.shift();
        if (!disjoint && Number.isFinite(ms) && ms >= 0 && ms < 5000) {
          this.gpuMs = ms;
          if (head.light) this.gpuLight = { ms, pixels: head.pixels };
        }
      }
      if (this._timerPending.length >= 4) return; // results are lagging; skip this frame
      const q = gl.createQuery();
      gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
      this._timerActive = { q, light: true, pixels: this.viewW * this.viewH };
    } catch (err) {
      this.timerExt = null; // never let instrumentation break rendering
      this._timerActive = null;
    }
  }

  _timerEnd() {
    if (!this._timerActive) return;
    try {
      this.gl.endQuery(this.timerExt.TIME_ELAPSED_EXT);
      this._timerPending.push(this._timerActive);
    } catch (err) {
      this.timerExt = null;
    }
    this._timerActive = null;
  }

  // ---- programs -------------------------------------------------------------
  _programs(sources) {
    const gl = this.gl;
    // Queue all the links before the first blocking status check. Several
    // programs can share a compiled stage (e.g. the full-screen triangle).
    const vertices = new Map(), fragments = new Map();
    const compile = (type, src) => {
      const cache = type === gl.VERTEX_SHADER ? vertices : fragments;
      if (cache.has(src)) return cache.get(src);
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      cache.set(src, s);
      return s;
    };
    const programs = {};
    for (const [name, [vs, fs]] of Object.entries(sources)) {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      const cache = new Map();
      programs[name] = { p, u: (key) => {
        if (!cache.has(key)) cache.set(key, gl.getUniformLocation(p, key));
        return cache.get(key);
      } };
    }
    for (const [name, { p }] of Object.entries(programs)) {
      if (gl.getProgramParameter(p, gl.LINK_STATUS)) continue;
      // A failed compile also fails the link. Ask for shader logs only then.
      const failed = gl.getAttachedShaders(p)?.find((s) => !gl.getShaderParameter(s, gl.COMPILE_STATUS));
      const log = failed ? gl.getShaderInfoLog(failed) : gl.getProgramInfoLog(p);
      const action = failed ? 'compile' : 'link';
      console.error(`Shader ${action} failed (${name})`, log);
      throw new UserError(`The graphics driver could not ${action} the "${name}" shader. ${String(log).split('\n')[0]}`);
    }
    for (const s of [...vertices.values(), ...fragments.values()]) gl.deleteShader(s);
    return programs;
  }

  // ---- scene ----------------------------------------------------------------
  /**
   * bounds: opposite corners of everything that casts a shadow. ground: its
   * height. floor: the grid spacing, the two radii between which the floor fades
   * out, and the radius of a dimension ring (0 for none).
   */
  setScene({ bounds = [[-23, -1.6, -27], [34, 62, 23]], ground = -1.5, floor = {} }) {
    this.scene = { bounds, ground, floor: { grid: 5, fade: [32, 95], ring: 0, ...floor } };
    this.focus = this.exactFocus = null;
    this.mapsState = 'none';
  }
  /**
   * Concentrates the shadow maps on what the camera is looking at. On a wide
   * site one map would otherwise have to cover every building at once. Casters
   * outside the circle still count if their shadow falls into it.
   *
   * Call it for every frame: maps with room to spare are kept while the camera
   * moves inside them, and only drawn again when it leaves or has come much
   * closer. The samples of a picture at rest always use the exact circle.
   */
  setFocus(centre, radius) {
    this.exactFocus = { centre, radius };
    const f = this.focus;
    if (f) {
      const off = Math.hypot(centre[0] - f.centre[0], centre[1] - f.centre[1], centre[2] - f.centre[2]);
      if (off + radius * 0.8 <= f.radius && f.radius <= radius * 2) return;
    }
    this.focus = { centre: [...centre], radius: radius * 1.3 };
    this.mapsState = 'none';
  }

  // ---- geometry -------------------------------------------------------------
  setMaterials(table) {
    this.materials = {};
    for (const [name, m] of Object.entries(table)) {
      const base = hexToLinear(m.base);
      this.materials[name] = {
        base,
        cut: m.cut ? hexToLinear(m.cut) : base,
        rough: m.rough ?? 0.5,
        metal: m.metal ?? 0,
        coat: m.coat ?? 0,
        emis: m.emis ?? [0, 0, 0],
        type: m.type ?? 0,
        alpha: m.alpha ?? 1, // below 1 the surface is see-through: it casts no shadow and cannot be picked
        shadow: m.shadow !== false && !(m.alpha < 1),
      };
    }
  }

  /**
   * Uploads a batch: a mesh in one material, or `lods`, a list of meshes, finest
   * first, that share one set of instance matrices. `fine` is the size in metres
   * of the largest thing in a batch of small details, which are left out where
   * they would come out smaller than a pixel.
   */
  addMesh({ name, material, mesh, lods, matrices, fine = 0 }) {
    const gl = this.gl;
    const inst = matrices || m4();
    const ibuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ibuf);
    gl.bufferData(gl.ARRAY_BUFFER, inst, matrices ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    this.geometryBytes += inst.byteLength;

    const buffer = (target, data) => {
      const b = gl.createBuffer();
      gl.bindBuffer(target, b);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      this.geometryBytes += data.byteLength;
      return b;
    };
    const box = new Float32Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]);
    const levels = (lods || [mesh]).map((lod) => {
      gl.bindVertexArray(null);
      const packed = packVertices(lod), { idx, clusters } = clusterMesh(lod);
      const shape = buffer(gl.ARRAY_BUFFER, packed.shape), normals = buffer(gl.ARRAY_BUFFER, packed.normals);
      const ibo = buffer(gl.ELEMENT_ARRAY_BUFFER, idx);
      for (const c of clusters) for (let k = 0; k < 3; k++) {
        box[k] = Math.min(box[k], c.box[k]);
        box[k + 3] = Math.max(box[k + 3], c.box[k + 3]);
      }
      return { shape, normals, ibo, clusters, vaos: [], indexCount: idx.length, type: idx.BYTES_PER_ELEMENT === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, bytes: idx.BYTES_PER_ELEMENT };
    });
    const parts = new Set(levels[0].clusters.flatMap((c) => c.parts));
    const groups = matrices ? clusterInstances(box, inst) : [{ start: 0, count: 1, box }];
    // One vertex array for each cluster of instances, because WebGL cannot start drawing part-way through them.
    for (const level of levels) {
      for (const { start } of groups) {
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, level.shape);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(2);
        gl.vertexAttribPointer(2, 1, gl.UNSIGNED_SHORT, false, 16, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, level.normals);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 4, gl.INT_2_10_10_10_REV, true, 4, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, level.ibo);
        gl.bindBuffer(gl.ARRAY_BUFFER, ibuf);
        for (let c = 0; c < 4; c++) {
          gl.enableVertexAttribArray(3 + c);
          gl.vertexAttribPointer(3 + c, 4, gl.FLOAT, false, 64, start * 64 + c * 16);
          gl.vertexAttribDivisor(3 + c, 1);
        }
        level.vaos.push(vao);
      }
      gl.bindVertexArray(null);
    }
    const entry = { name, material, levels, lod: 0, ibuf, box, groups, parts, fine, matrices, instances: inst.length / 16, cull: !matrices || !hasMirror(inst), hidden: false, runs: [] };
    this.meshes.push(entry);
    this.mapsState = 'none';
    return entry;
  }

  /** Hides the given part ids (an iterable) everywhere: picture, shadows and picking. */
  setHidden(ids) {
    this.hidden.fill(0);
    this._hideBits.fill(0);
    for (const id of ids) if (id > 0 && id < MAX_PARTS) {
      this.hidden[id] = 1;
      this._hideBits[id >> 5] |= 1 << (id & 31);
    }
    // Skip entire batches (especially the instanced baskets) when all their
    // parts are off, and clusters likewise. Clusters containing several parts
    // still use the vertex mask.
    for (const m of this.meshes) {
      m.hidden = [...m.parts].every((id) => this.hidden[id]);
      for (const level of m.levels) {
        for (const c of level.clusters) c.hidden = c.parts.every((id) => this.hidden[id]);
      }
    }
    this.mapsState = 'none';
  }

  /** Chooses which level of detail a part is drawn with. Shadow maps follow, but never use the finest. */
  setLod(entry, lod) {
    lod = Math.max(0, Math.min(entry.levels.length - 1, lod));
    if (entry.lod === lod) return false;
    if (this._shadowLod(entry, lod) !== this._shadowLod(entry)) this.mapsState = 'none';
    entry.lod = lod;
    return true;
  }
  _shadowLod(entry, lod = entry.lod) {
    return Math.min(entry.levels.length - 1, Math.max(1, lod));
  }

  /**
   * Works out what each batch has to draw for a view-projection matrix, as runs
   * of indices (or of instances). `eye` and `pxPerMetre`, the size in pixels of
   * one metre at a distance of one metre, allow small details to be left out;
   * `only` limits it to the clusters that hold one part. Check the material
   * before testing any boxes so each pass only visits relevant geometry.
   */
  _cull(vp, { shadowTexel = null, eye = null, pxPerMetre = 0, only = 0, pick = false } = {}) {
    const planes = frustum(vp, this._planes);
    const visible = [];
    const forShadow = shadowTexel !== null;
    for (const m of this.meshes) {
      if (m.hidden || (only && !m.parts.has(only))) continue;
      const mat = this.materials[m.material];
      if (!mat || ((only || pick) && mat.alpha !== 1)) continue;
      if (forShadow && (!mat.shadow || (m.fine && m.fine < shadowTexel))) continue;
      if (!m.matrices && !boxVisible(planes, m.box)) continue;
      const runs = m.runs;
      runs.length = 0;
      const level = m.levels[forShadow ? this._shadowLod(m) : m.lod];
      const tooSmall = (box) => m.fine && eye && (m.fine * pxPerMetre) / Math.max(0.01, boxDistance(box, eye)) < 0.9;
      if (m.matrices) {
        for (let i = 0; i < m.groups.length; i++) {
          const g = m.groups[i];
          if (!boxVisible(planes, g.box) || tooSmall(g.box)) continue;
          const last = runs[runs.length - 1];
          if (last && last.next === i) { last.instances += g.count; last.next++; }
          else runs.push({ level, vao: level.vaos[i], start: 0, count: level.indexCount, open: !m.cull || level.clusters.some((c) => c.open), instances: g.count, next: i + 1 });
        }
      } else for (const c of level.clusters) {
        if (c.hidden || (only && !c.parts.includes(only)) || !boxVisible(planes, c.box) || tooSmall(c.box)) continue;
        const last = runs[runs.length - 1];
        if (last && last.open === c.open && last.start + last.count === c.start) last.count += c.count;
        else runs.push({ level, vao: level.vaos[0], start: c.start, count: c.count, open: c.open, instances: 1 });
      }
      if (runs.length) visible.push(m);
    }
    return visible;
  }

  /** Issues the draw calls that _cull() decided on for a batch. */
  _draw(m) {
    const gl = this.gl;
    for (const run of m.runs) {
      if (run.open !== this._twoSided) {
        this._twoSided = run.open;
        if (run.open) gl.disable(gl.CULL_FACE);
        else gl.enable(gl.CULL_FACE);
      }
      gl.bindVertexArray(run.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, run.count, run.level.type, run.start * run.level.bytes, run.instances);
      this.stats.triangles += (run.count / 3) * run.instances;
      this.stats.draws++;
    }
  }
  /** Back faces are drawn again, as everything outside _draw() expects. */
  _endDraws() {
    this.gl.disable(this.gl.CULL_FACE);
    this._twoSided = true;
  }

  updateInstances(entry, matrices) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, entry.ibuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, matrices);
    clusterInstances(entry.box, matrices, entry.groups);
  }

  /** Marks cached shadow maps as stale (call after moving shadow casters). */
  invalidateShadows() { this.mapsState = 'none'; }

  /**
   * The flow particles, eight numbers each: position, colour, opacity and size.
   * Those from `through` on also show faintly behind whatever hides them.
   */
  setPoints(data, count, through = count) {
    this.pointCount = count;
    this.pointsThrough = through;
    if (!count) return; // WebGL interprets a zero-length subrange as the whole buffer.
    const gl = this.gl;
    if (!this.points) {
      this.points = { vao: gl.createVertexArray(), buf: gl.createBuffer(), cap: 0 };
      gl.bindVertexArray(this.points.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.points.buf);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 12);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 32, 28);
      gl.bindVertexArray(null);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.points.buf);
    if (data.length > this.points.cap) {
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      this.points.cap = data.length;
    } else {
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, count * 8);
    }
  }

  // ---- render targets -------------------------------------------------------
  _initShadowMaps() {
    const gl = this.gl;
    const depthParams = (target) => {
      gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(target, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
      gl.texParameteri(target, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    };
    this.keyTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.keyTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.keySize, this.keySize);
    depthParams(gl.TEXTURE_2D);
    this.keyFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.keyFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.keyTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);

    // Two sets of sky maps: a fixed one for moving frames, which is kept, and
    // one that is drawn over with new directions for every refinement sample.
    // Setting off again after a rest then costs no shadow passes at all.
    const skySet = () => {
      const tex = gl.createTexture(), fbos = [];
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.DEPTH_COMPONENT16, this.skySize, this.skySize, 4);
      depthParams(gl.TEXTURE_2D_ARRAY);
      for (let i = 0; i < 4; i++) {
        const f = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, tex, 0, i);
        gl.drawBuffers([gl.NONE]);
        gl.readBuffer(gl.NONE);
        fbos.push(f);
      }
      return { tex, fbos, lights: [null, null, null, null] };
    };
    this.fixedSky = skySet();
    this.roamingSky = skySet();
    this.sky = this.fixedSky;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.keyLight = null;
  }

  _initPick() {
    const gl = this.gl;
    this.pickTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.pickTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, 1, 1);
    this.pickDepth = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.pickDepth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, 1, 1);
    this.pickFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.pickFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.pickTex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.pickDepth);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this._pickPixel = new Uint8Array(4);
  }

  /**
   * Returns the id of the part under a point, or 0 for none. (x, y) are in
   * the same units as (width, height), measured from the top left. The scene
   * is drawn into a single pixel: the projection is zoomed onto that pixel so
   * everything else is clipped away, which keeps the cost to vertex work.
   */
  pick(cam, x, y, width, height) {
    const gl = this.gl;
    const cx = ((x + 0.5) / width) * 2 - 1, cy = 1 - ((y + 0.5) / height) * 2;
    const proj = new Float32Array(cam.proj);
    for (let c = 0; c < 4; c++) {
      proj[c * 4] = width * (cam.proj[c * 4] - cx * cam.proj[c * 4 + 3]);
      proj[c * 4 + 1] = height * (cam.proj[c * 4 + 1] - cy * cam.proj[c * 4 + 3]);
    }
    const vp = mul(proj, cam.view);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.pickFbo);
    gl.viewport(0, 0, 1, 1);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.colorMask(true, true, true, true);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const pr = this.progs.pick;
    gl.useProgram(pr.p);
    gl.uniformMatrix4fv(pr.u('uVP'), false, vp);
    gl.uniform4uiv(pr.u('uHide'), this._hideBits);
    const kept = this.stats;
    this.stats = { triangles: 0, draws: 0 };
    for (const m of this._cull(vp, { pick: true })) this._draw(m);
    this._endDraws();
    this.pickStats = this.stats;
    this.stats = kept;
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this._pickPixel);
    gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return this._pickPixel[0];
  }

  /** Rough GPU memory held by this renderer, in bytes. */
  memoryEstimate() {
    const px = this.width * this.height, colour = this.hdr ? 8 : 4, n = Math.max(1, this.maxSamples);
    const targets = px * n * (colour + 4) + px * colour * 2;
    const shadows = this.keySize * this.keySize * 4 + 2 * 4 * this.skySize * this.skySize * 2;
    return targets + shadows + this.geometryBytes;
  }

  resize(width, height) {
    width = Math.max(2, Math.floor(width));
    height = Math.max(2, Math.floor(height));
    if (width === this.width && height === this.height && this.targets) return;
    const gl = this.gl;
    if (this.targets) {
      const t = this.targets;
      gl.deleteFramebuffer(t.ms); gl.deleteRenderbuffer(t.msColor); gl.deleteRenderbuffer(t.msDepth);
      gl.deleteFramebuffer(t.res); gl.deleteTexture(t.resTex);
      gl.deleteFramebuffer(t.acc); gl.deleteTexture(t.accTex);
    }
    this.width = width;
    this.height = height;
    const build = () => {
      const fmt = this.hdr ? gl.RGBA16F : gl.RGBA8;
      const t = {};
      t.ms = gl.createFramebuffer();
      t.msColor = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, t.msColor);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.maxSamples, fmt, width, height);
      t.msDepth = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, t.msDepth);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.maxSamples, gl.DEPTH_COMPONENT24, width, height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.ms);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, t.msColor);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, t.msDepth);
      let ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      const tex = () => {
        const x = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, x);
        gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, width, height);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const f = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0);
        ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        return [f, x];
      };
      [t.res, t.resTex] = tex();
      [t.acc, t.accTex] = tex();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return ok ? t : null;
    };
    let t = build();
    if (!t && this.hdr) {
      this.hdr = false; // fall back to 8-bit targets with in-shader tone mapping
      t = build();
    }
    if (!t) throw new UserError('The graphics driver could not create the render targets for this view.');
    this.targets = t;
    this.sample = 0;
  }

  // ---- shadows --------------------------------------------------------------
  _fitLight(dir, focus = this.focus) {
    const up = Math.abs(dir[1]) > 0.97 ? [0, 0, 1] : [0, 1, 0];
    const view = lookAt(mulS(dir, 220), [0, 0, 0], up); // only the direction matters: the depth range is fitted below
    let min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
    const acc = (p) => {
      for (let k = 0; k < 3; k++) {
        const v = view[k] * p[0] + view[4 + k] * p[1] + view[8 + k] * p[2] + view[12 + k];
        if (v < min[k]) min[k] = v;
        if (v > max[k]) max[k] = v;
      }
    };
    const { bounds: [low, high], ground } = this.scene;
    const reach = (high[1] - ground) * 1.18; // how far a shadow is followed when the light is low
    for (const x of [low[0], high[0]]) for (const z of [low[2], high[2]]) for (const y of [low[1], high[1]]) {
      const p = [x, y, z];
      acc(p);
      // Include the patch of ground this corner shadows (bounded for low sun angles).
      const t = (y - ground) / Math.max(dir[1], 0.05);
      let sx = -dir[0] * t, sz = -dir[2] * t;
      const sl = Math.hypot(sx, sz);
      if (sl > reach) { sx *= reach / sl; sz *= reach / sl; }
      acc([x + sx, ground, z + sz]);
    }
    if (focus) {
      const [x, y, z] = focus.centre, r = focus.radius;
      for (let k = 0; k < 2; k++) {
        const v = view[k] * x + view[4 + k] * y + view[8 + k] * z + view[12 + k];
        min[k] = Math.max(min[k], v - r);
        max[k] = Math.min(max[k], v + r);
      }
    }
    const near = -max[2] - 4, far = -min[2] + 4;
    const proj = ortho(min[0] - 1, max[0] + 1, min[1] - 1, max[1] + 1, near, far);
    const vp = mul(proj, view);
    const biasM = chain(translate(0.5, 0.5, 0.5), scale(0.5, 0.5, 0.5), vp);
    return { dir, vp, biasM, range: far - near, width: Math.max(max[0] - min[0], max[1] - min[1]) + 2 };
  }

  _renderDepth(fbo, size, light) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, size, size);
    gl.depthMask(true);
    gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 2.0);
    const pr = this.progs.depth;
    gl.useProgram(pr.p);
    gl.uniformMatrix4fv(pr.u('uVP'), false, light.vp);
    gl.uniform4uiv(pr.u('uHide'), this._hideBits);
    for (const m of this._cull(light.vp, { shadowTexel: light.width / size })) this._draw(m);
    this._endDraws();
    gl.disable(gl.POLYGON_OFFSET_FILL);
    if (this._timerActive) this._timerActive.light = false;
  }

  _updateShadows(n) {
    if (n === 0) {
      this.sky = this.fixedSky;
      // The key map may still hold the last refinement sample's, whose direction
      // is within two degrees of the fixed one: near enough to move with.
      if (this.mapsState === 'ready') return;
      this.keyLight = this._fitLight(KEY_DIR);
      this._renderDepth(this.keyFbo, this.keySize, this.keyLight);
      for (let i = 0; i < 4; i++) {
        this.sky.lights[i] = this._fitLight(STATIC_SKY[i]);
        this._renderDepth(this.sky.fbos[i], this.skySize, this.sky.lights[i]);
      }
      this.mapsState = 'ready';
      return;
    }
    this.sky = this.roamingSky;
    // Accumulating: area-light jitter for the key, fresh sky directions each frame.
    const u = norm(cross(KEY_DIR, [0, 1, 0])), v = cross(KEY_DIR, u);
    const r = 0.03 * Math.sqrt(halton(n, 5)), th = halton(n, 7) * Math.PI * 2;
    const kd = norm(add(KEY_DIR, add(mulS(u, r * Math.cos(th)), mulS(v, r * Math.sin(th)))));
    this.keyLight = this._fitLight(kd, this.exactFocus);
    this._renderDepth(this.keyFbo, this.keySize, this.keyLight);
    const h2 = halton(n, 2), h3 = halton(n, 3);
    for (let i = 0; i < 4; i++) {
      const az = ((i + h2) / 4) * Math.PI * 2;
      const sinEl = 0.1 + 0.9 * ((i * 0.25 + h3 + ((n * 0.618034) % 1) * 0.25) % 1);
      const cosEl = Math.sqrt(1 - sinEl * sinEl);
      this.sky.lights[i] = this._fitLight([cosEl * Math.sin(az), sinEl, cosEl * Math.cos(az)], this.exactFocus);
      this._renderDepth(this.sky.fbos[i], this.skySize, this.sky.lights[i]);
    }
  }

  /**
   * Tints the selected part where it is hidden behind other geometry, so it can
   * be found from any angle. The alpha channel stands in for a stencil buffer:
   * it is set to 1 everywhere, cleared to 0 wherever the part fails the depth
   * test (lies behind the nearest surface), and the tint is then added in
   * proportion to (1 - alpha). Every pixel gets the same tint however many
   * layers of the part are stacked behind it.
   */
  _drawGhost(vp) {
    if (this.hidden[this.selected]) return;
    const selected = this._cull(vp, { only: this.selected });
    if (!selected.length) return;
    const gl = this.gl;
    const flat = this.progs.flat, ghost = this.progs.ghost;
    gl.disable(gl.BLEND);
    gl.depthMask(false);

    gl.colorMask(false, false, false, true);
    gl.clear(gl.COLOR_BUFFER_BIT); // clear alpha to 1, keeping the scene's RGB

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.GREATER);
    gl.useProgram(ghost.p);
    gl.uniformMatrix4fv(ghost.u('uVP'), false, vp);
    gl.uniform4uiv(ghost.u('uHide'), this._hideBits);
    gl.uniform1f(ghost.u('uSel'), this.selected);
    gl.uniform4f(ghost.u('uColor'), 0, 0, 0, 0);
    for (const m of selected) this._draw(m);
    this._endDraws();

    gl.disable(gl.DEPTH_TEST);
    gl.colorMask(true, true, true, false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE_MINUS_DST_ALPHA, gl.ONE);
    gl.useProgram(flat.p);
    const k = this.hdr ? 1 : 0.6;
    gl.uniform4f(flat.u('uColor'), 0.03 * k, 0.2 * k, 0.26 * k, 0);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.disable(gl.BLEND);
    gl.colorMask(true, true, true, true);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
  }

  // ---- frame ----------------------------------------------------------------
  /**
   * cam: { view, proj, pos }. opts.reset restarts accumulation; otherwise the
   * frame is blended into the running average. opts.scale (0..1] draws into
   * that fraction of the targets and stretches the result to the canvas, which
   * is how resolution is lowered while the camera moves.
   */
  render(cam, { reset = false, scale = 1 } = {}) {
    const gl = this.gl;
    const t = this.targets;
    if (!t) return;
    const vw = Math.max(2, Math.min(this.width, Math.round(this.width * scale)));
    const vh = Math.max(2, Math.min(this.height, Math.round(this.height * scale)));
    if (vw !== this.viewW || vh !== this.viewH) reset = true; // samples at another size cannot be averaged in
    this.viewW = vw;
    this.viewH = vh;
    this.scale = scale;
    if (reset) this.sample = 0;
    const n = this.sample;
    this.stats.triangles = 0;
    this.stats.draws = 0;
    this._timerBegin();
    this._updateShadows(n);

    const proj = new Float32Array(cam.proj);
    if (n > 0) {
      proj[8] += ((halton(n, 2) - 0.5) * 2) / vw;
      proj[9] += ((halton(n, 3) - 0.5) * 2) / vh;
    }
    const vp = mul(proj, cam.view);
    const ldr = this.hdr ? 0 : 1;

    gl.bindFramebuffer(gl.FRAMEBUFFER, t.ms);
    gl.viewport(0, 0, vw, vh);
    gl.enable(gl.SCISSOR_TEST); // keeps clears and the resolve to the part being drawn
    gl.scissor(0, 0, vw, vh);
    gl.depthMask(true);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.CULL_FACE);

    // Backdrop.
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.useProgram(this.progs.bg.p);
    gl.uniform1f(this.progs.bg.u('uAspect'), this.width / this.height);
    gl.uniform1f(this.progs.bg.u('uLDR'), ldr);
    gl.uniform1f(this.progs.bg.u('uExposure'), this.exposure);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const pxPerMetre = (proj[5] * vh) / 2;
    const floor = [], opaque = [], clear = [];
    for (const m of this._cull(vp, { eye: cam.pos, pxPerMetre })) {
      const mat = this.materials[m.material];
      if (mat.type === 5 || mat.type === 14) floor.push(m);
      else if (mat.alpha < 1) clear.push(m);
      else opaque.push(m);
    }

    // Depth pre-pass. The main fragment shader is expensive (nine shadow taps,
    // noise, two environment lobes) and a cutaway stacks shells, structure and
    // equipment behind one another, so without this each visible pixel is shaded
    // several times. Laying depth down first with a trivial shader means the
    // main pass shades only the surface that ends up visible.
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    if (this.depthPrepass) {
      const dp = this.progs.depth;
      gl.useProgram(dp.p);
      gl.uniformMatrix4fv(dp.u('uVP'), false, vp);
      gl.uniform4uiv(dp.u('uHide'), this._hideBits);
      gl.colorMask(false, false, false, false);
      for (const m of opaque) this._draw(m);
      gl.colorMask(true, true, true, true);
    }

    // Scene.
    const sm = this._skyM, sd = this._skyD, sb = this._skyB, lights = this.sky.lights;
    for (let i = 0; i < 4; i++) {
      sm.set(lights[i].biasM, i * 16);
      sd.set(lights[i].dir, i * 3);
      sb[i] = 0.12 / lights[i].range;
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.keyTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.sky.tex);
    let pr = null;
    const use = (program) => {
      if (pr === program) return;
      const first = !started.has(program);
      pr = program;
      gl.useProgram(pr.p);
      if (!first) return;
      started.add(program);
      gl.uniformMatrix4fv(pr.u('uVP'), false, vp);
      gl.uniform3fv(pr.u('uCam'), cam.pos);
      gl.uniform3fv(pr.u('uKeyDir'), this.keyLight.dir);
      gl.uniform3f(pr.u('uKeyCol'), 2.45, 2.34, 2.18);
      gl.uniform3fv(pr.u('uRimDir'), RIM_DIR);
      gl.uniform3f(pr.u('uRimCol'), 0.55, 0.68, 0.9);
      gl.uniform3fv(pr.u('uStripDir'), STRIP_DIR);
      gl.uniformMatrix4fv(pr.u('uKeyM'), false, this.keyLight.biasM);
      gl.uniform1f(pr.u('uKeyTexel'), 1 / this.keySize);
      gl.uniform1f(pr.u('uKeyBias'), 0.035 / this.keyLight.range);
      gl.uniformMatrix4fv(pr.u('uSkyM[0]'), false, sm);
      gl.uniform3fv(pr.u('uSkyDir[0]'), sd);
      gl.uniform1fv(pr.u('uSkyBias[0]'), sb);
      gl.uniform1f(pr.u('uLDR'), ldr);
      gl.uniform1f(pr.u('uExposure'), this.exposure);
      gl.uniform1f(pr.u('uSel'), this.selected > 0 ? this.selected : -1);
      gl.uniform1f(pr.u('uFlowTime'), this.flowTime);
      gl.uniform4uiv(pr.u('uHide'), this._hideBits);
      const { grid, fade, ring } = this.scene.floor;
      gl.uniform4f(pr.u('uFloor'), grid, fade[0], fade[1], ring);
      gl.uniform1i(pr.u('uKeyMap'), 0);
      gl.uniform1i(pr.u('uSkyMap'), 1);
    };
    const started = new Set();
    const drawMesh = (m) => {
      const mat = this.materials[m.material];
      use(mat.type ? this.progs.main : this.progs.plain);
      gl.uniform3fv(pr.u('uBase'), mat.base);
      gl.uniform3fv(pr.u('uCut'), mat.cut);
      gl.uniform3fv(pr.u('uEmis'), mat.emis);
      gl.uniform1f(pr.u('uRough'), mat.rough);
      gl.uniform1f(pr.u('uMetal'), mat.metal);
      gl.uniform1f(pr.u('uCoat'), mat.coat);
      gl.uniform1f(pr.u('uAlpha'), mat.alpha);
      gl.uniform1i(pr.u('uType'), mat.type);
      this._draw(m);
    };
    // The floor fades into the backdrop, so it is blended first.
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    for (const m of floor) drawMesh(m);
    gl.disable(gl.BLEND);
    // Opaque depth is already final after the pre-pass, so it is only tested here.
    gl.depthMask(!this.depthPrepass);
    for (const m of opaque) if (!this.materials[m.material].type) drawMesh(m);
    for (const m of opaque) if (this.materials[m.material].type) drawMesh(m);
    if (clear.length) { // water and glass, over everything solid
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      for (const m of clear) drawMesh(m);
      gl.disable(gl.BLEND);
    }
    gl.depthMask(true);
    this._endDraws();

    if (this.ghost && this.selected > 0) this._drawGhost(vp);

    // Premultiplied flow particles remain coloured against bright ice.
    if (this.points && this.pointCount > 0) {
      const pp = this.progs.point;
      gl.useProgram(pp.p);
      gl.uniformMatrix4fv(pp.u('uVP'), false, vp);
      gl.uniform1f(pp.u('uPx'), (proj[5] * vh) / 2);
      gl.uniform1f(pp.u('uLDR'), ldr);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.bindVertexArray(this.points.vao);
      if (this.pointsThrough < this.pointCount) {
        gl.uniform1f(pp.u('uFade'), 0.3);
        gl.disable(gl.DEPTH_TEST);
        gl.drawArrays(gl.POINTS, this.pointsThrough, this.pointCount - this.pointsThrough);
        gl.enable(gl.DEPTH_TEST);
      }
      gl.uniform1f(pp.u('uFade'), 1);
      gl.drawArrays(gl.POINTS, 0, this.pointCount);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }

    // The first sample *is* the average. Resolve straight into it on every
    // moving frame, saving a full-screen copy. Only RGB is used afterwards:
    // refinement blends by sample count, independent of destination alpha.
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, t.ms);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, n ? t.res : t.acc);
    gl.blitFramebuffer(0, 0, vw, vh, 0, 0, vw, vh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    // The multisampled copy is finished with. Saying so spares phones from writing it out to memory.
    gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);

    if (n > 0) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.acc);
      gl.disable(gl.DEPTH_TEST);
      gl.useProgram(this.progs.copy.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t.resTex);
      gl.uniform1i(this.progs.copy.u('uTex'), 0);
      gl.bindVertexArray(this.emptyVao);
      gl.enable(gl.BLEND);
      gl.blendColor(0, 0, 0, 1 / (n + 1));
      gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    this.sample = n + 1;
    this.present();
    this._timerEnd();
  }

  /** Tone map the last picture, including after the canvas has been covered. */
  present() {
    if (!this.sample) return;
    const { gl, viewW: vw, viewH: vh } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.useProgram(this.progs.final.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.targets.accTex);
    gl.bindVertexArray(this.emptyVao);
    gl.uniform1i(this.progs.final.u('uTex'), 0);
    gl.uniform1f(this.progs.final.u('uExposure'), this.exposure);
    gl.uniform1f(this.progs.final.u('uLDR'), this.hdr ? 0 : 1);
    gl.uniform2f(this.progs.final.u('uUvScale'), vw / this.width, vh / this.height);
    gl.uniform2f(this.progs.final.u('uUvMax'), (vw - 0.5) / this.width, (vh - 0.5) / this.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }
}

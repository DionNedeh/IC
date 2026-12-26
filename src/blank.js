// Stands in for the renderer where the browser has no WebGL 2. It draws nothing
// and says it is finished, so the page around it (tour text, parts, handbook)
// works as usual without a model.

export class BlankRenderer {
  constructor() {
    Object.assign(this, {
      gpuName: 'none', tier: 'none', integrated: false, software: false, hdr: false, maxSamples: 0,
      width: 1, height: 1, viewW: 1, viewH: 1, sample: Infinity, flowTime: 0, selected: -1,
      gpuMs: null, gpuLight: null, timerExt: null, geometryBytes: 0, depthPrepass: false,
      stats: { triangles: 0, draws: 0 }, hidden: new Uint8Array(128),
    });
  }
  addMesh({ name }) { return { name, lod: 0, levels: [{}] }; }
  setHidden(ids) {
    this.hidden.fill(0);
    for (const id of ids) this.hidden[id] = 1;
  }
  resize(width, height) { Object.assign(this, { width, height, viewW: width, viewH: height }); }
  pick() { return 0; }
  memoryEstimate() { return 0; }
}
for (const name of ['setMaterials', 'setScene', 'setFocus', 'setLod', 'updateInstances', 'invalidateShadows', 'setPoints', 'render', 'present']) {
  BlankRenderer.prototype[name] = () => {};
}

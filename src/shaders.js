// GLSL ES 3.00 sources for the forward renderer.

export const FULLSCREEN_VS = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// DEPTH_VS and MAIN_VS must produce bit-identical positions: the main pass
// tests against depth laid down by the depth pre-pass. `invariant` plus the
// same expression (world position first, then the view-projection) guarantees it.
export const DEPTH_VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=2) in float aFlag;
layout(location=3) in mat4 aInst;
uniform mat4 uVP;
uniform highp uvec4 uHide; // one bit for every part id, set if its layer is switched off
invariant gl_Position;
void main() {
  vec4 w = aInst * vec4(aPos, 1.0);
  gl_Position = uVP * w;
  uint id = uint(aFlag * 0.5 + 0.25);
  if (((uHide[id >> 5u] >> (id & 31u)) & 1u) != 0u) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // hidden layer: outside the clip volume
}`;

export const DEPTH_FS = `#version 300 es
precision mediump float;
void main() {}`;

export const MAIN_VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in float aFlag;
layout(location=3) in mat4 aInst;
uniform mat4 uVP;
uniform highp uvec4 uHide;
invariant gl_Position;
out vec3 vW;
out vec3 vN;
out vec3 vObj;
flat out float vFlag; // 2 * part id + cut bit; constant across each triangle
void main() {
  vec4 w = aInst * vec4(aPos, 1.0);
  vW = w.xyz;
  vN = mat3(aInst) * aNrm;
  vObj = aPos;
  vFlag = aFlag;
  gl_Position = uVP * w;
  uint id = uint(aFlag * 0.5 + 0.25);
  if (((uHide[id >> 5u] >> (id & 31u)) & 1u) != 0u) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // hidden layer: outside the clip volume
}`;

export const MAIN_FS = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
precision highp sampler2DArrayShadow;

in vec3 vW;
in vec3 vN;
in vec3 vObj;
flat in float vFlag;
out vec4 outColor;

uniform vec3 uCam;
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uRimDir;
uniform vec3 uRimCol;
uniform vec3 uStripDir;
uniform mat4 uKeyM;
uniform sampler2DShadow uKeyMap;
uniform float uKeyTexel;
uniform float uKeyBias;
uniform mat4 uSkyM[4];
uniform vec3 uSkyDir[4];
uniform float uSkyBias[4];
uniform sampler2DArrayShadow uSkyMap;

uniform vec3 uBase;
uniform vec3 uCut;
uniform vec3 uEmis;
uniform float uRough;
uniform float uMetal;
uniform float uCoat;
uniform int uType;
uniform float uLDR;
uniform float uExposure;
uniform float uSel; // id of the selected part, or -1
uniform float uFlowTime;
uniform float uAlpha;
uniform vec4 uFloor; // grid spacing, the two radii it fades between, radius of the dimension ring

const float PI = 3.14159265;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

// Analytic studio environment: a dim cove, one large overhead softbox, a key
// softbox, a cool side strip and a rim light. Roughness widens the edges.
float lobe(vec3 d, vec3 dir, float cosR, float w) {
  return smoothstep(cosR - w, cosR + 0.004 + w * 0.35, dot(d, dir));
}
vec3 envMap(vec3 d, float rough) {
  float w = mix(0.012, 0.9, rough * rough);
  float e = 1.0 / (1.0 + 5.0 * w);
  vec3 c = mix(vec3(0.020, 0.021, 0.024), vec3(0.11, 0.125, 0.15), smoothstep(-0.25 - w, 0.55 + w, d.y));
  float hz = d.y / (0.12 + w);
  c += vec3(0.09, 0.10, 0.12) * exp(-hz * hz);
  float up = max(d.y, 0.02);
  vec2 q = abs(d.xz / up - vec2(0.2, 0.35)) - vec2(1.25, 0.75);
  float box = 1.0 - smoothstep(-0.02 - w * 1.5, 0.02 + w * 1.5, max(q.x, q.y));
  c += vec3(2.2, 2.25, 2.35) * box * e * step(0.0, d.y);
  c += uKeyCol * 1.5 * lobe(d, uKeyDir, 0.955, w) * e;
  c += vec3(1.2, 1.3, 1.5) * lobe(d, uStripDir, 0.972, w) * e;
  c += uRimCol * 2.0 * lobe(d, uRimDir, 0.95, w) * e;
  return c;
}
vec3 irradiance(vec3 n) {
  vec3 c = mix(vec3(0.050, 0.047, 0.044), vec3(0.30, 0.33, 0.38), n.y * 0.5 + 0.5);
  c += vec3(0.15, 0.155, 0.16) * max(dot(n, normalize(vec3(0.2, 1.0, 0.35))), 0.0);
  c += vec3(0.05, 0.055, 0.065) * max(dot(n, uStripDir), 0.0);
  return c;
}

vec3 envBRDF(vec3 F0, float r, float NoV) {
  vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 rr = r * c0 + c1;
  float a004 = min(rr.x * rr.x, exp2(-9.28 * NoV)) * rr.x + rr.y;
  vec2 AB = vec2(-1.04, 1.04) * a004 + rr.zw;
  return F0 * AB.x + AB.y;
}
vec3 ggx(vec3 N, vec3 V, vec3 L, float r, vec3 F0) {
  float a = max(r * r, 0.002);
  vec3 H = normalize(V + L);
  float NoH = max(dot(N, H), 0.0);
  float NoL = max(dot(N, L), 0.0);
  float NoV = max(dot(N, V), 1e-3);
  float VoH = max(dot(V, H), 0.0);
  float a2 = a * a;
  float d = NoH * NoH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * d * d);
  float k = a * 0.5;
  float G = 1.0 / ((NoL * (1.0 - k) + k) * (NoV * (1.0 - k) + k));
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VoH, 5.0);
  return D * F * G * 0.25;
}

float shadowKey(vec3 p, vec3 n) {
  vec3 q = (uKeyM * vec4(p + n * 0.05, 1.0)).xyz;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  float z = q.z - uKeyBias;
  float t = uKeyTexel * 1.25;
  float s = texture(uKeyMap, vec3(q.xy, z)) * 2.0;
  s += texture(uKeyMap, vec3(q.xy + vec2(t, t * 0.4), z));
  s += texture(uKeyMap, vec3(q.xy + vec2(-t * 0.4, t), z));
  s += texture(uKeyMap, vec3(q.xy + vec2(-t, -t * 0.4), z));
  s += texture(uKeyMap, vec3(q.xy + vec2(t * 0.4, -t), z));
  return s / 6.0;
}

// Sky visibility from four shadowed directions. While the camera rests the
// directions are re-drawn each frame, so the average converges on ambient occlusion.
float skyVisibility(vec3 p, vec3 n) {
  float v = 0.0;
  for (int i = 0; i < 4; i++) {
    // A direction the surface faces away from has no weight, so its shadow
    // map is not read at all (about half of the four, on average).
    float w = smoothstep(-0.1, 0.3, dot(n, uSkyDir[i]));
    float s = 1.0;
    if (w > 0.0) {
      vec3 q = (uSkyM[i] * vec4(p + n * 0.22, 1.0)).xyz;
      if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) {
        s = texture(uSkyMap, vec4(q.xy, float(i), q.z - uSkyBias[i]));
      }
    }
    v += mix(1.0, s, w);
  }
  return v * 0.25;
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vW);
  if (dot(N, V) < 0.0) N = -N;

  vec3 albedo = uBase;
  float rough = uRough;
  float metal = uMetal;
  vec3 emis = uEmis;
  float alpha = uAlpha;
  float flag = floor(vFlag + 0.5);
  float cut = mod(flag, 2.0);
  float pid = floor(flag * 0.5);
  float coatMul = 1.0;

#ifndef PLAIN
  if (uType == 5) {
    // A matte drafting surface. Filter the lines to a pixel and fade them at
    // grazing angles. No environment reflections or material noise on the floor.
    float r = length(vW.xz);
    vec2 coord = vW.xz / uFloor.x;
    vec2 width = max(fwidth(coord), vec2(0.0001));
    vec2 grid = (1.0 - smoothstep(vec2(0.0), width, abs(fract(coord + 0.5) - 0.5)))
              * (1.0 - smoothstep(vec2(0.12), vec2(0.45), width));
    float fw = max(fwidth(r), 0.01);
    float ring = 1.0 - smoothstep(0.0, fw, min(abs(r - uFloor.w), abs(r - uFloor.w - 1.3)));
    float angle = atan(vW.x, vW.z) * (90.0 / PI);
    float ticks = (1.0 - smoothstep(0.0, fwidth(angle) + 0.01, abs(fract(angle + 0.5) - 0.5)))
                * (1.0 - smoothstep(0.15, 0.15 + fw, abs(r - uFloor.w - 1.0)));
    float light = shadowKey(vW, N);
    vec3 c = uBase * (0.42 + 0.58 * light) + vec3(0.008, 0.017, 0.022) * max(grid.x, grid.y);
    c += vec3(0.022, 0.075, 0.095) * (ring + ticks) * (1.0 - smoothstep(0.4, 1.4, fw)) * step(0.5, uFloor.w);
    if (uLDR > 0.5) c = pow(aces(c * uExposure), vec3(1.0 / 2.2));
    outColor = vec4(c, 1.0 - smoothstep(uFloor.y, uFloor.z, r));
    return;
  }
  if (uType == 1 || uType == 2) {
    // Cast concrete: low-frequency mottling, and formwork joints on the shield building.
    float n1 = noise(vW * 0.45) * 0.55 + noise(vW * 2.1) * 0.3 + noise(vW * 9.0) * 0.15;
    albedo *= 0.84 + 0.3 * n1;
    if (uType == 2 && cut < 0.5 && vW.y < 36.0 && vW.y > 1.4) {
      float fy = vW.y / 2.44;
      float dy = min(fract(fy), 1.0 - fract(fy));
      float fwy = fwidth(fy);
      float line = 1.0 - smoothstep(0.004 + fwy * 0.5, 0.010 + fwy * 1.5, dy);
      float fa = atan(vW.x, vW.z) / 0.1309;
      float da = min(fract(fa), 1.0 - fract(fa));
      float fwa = fwidth(fa);
      float vline = (1.0 - smoothstep(0.004 + fwa * 0.5, 0.010 + fwa * 1.5, da)) * step(fwa, 0.4);
      vec2 tie = abs(fract(vec2(fa, fy) * 2.0) - 0.5) - 0.33;
      float holes = (1.0 - smoothstep(0.025, 0.034 + 2.0 * fwy, length(tie))) * (1.0 - smoothstep(0.025, 0.085, max(fwa, fwy)));
      albedo *= 1.0 - 0.2 * max(line, vline * 0.8) * clamp(1.0 - fwy * 6.0, 0.0, 1.0) - 0.35 * holes;
    }
  } else if (uType == 3) {
    // Ice basket: perforated galvanised sheet over packed flake ice.
    float u = atan(vObj.x, vObj.z) / (2.0 * PI) * 22.0;
    float v = vObj.y / 0.0434;
    vec2 cell = fract(vec2(u, v + 0.5 * mod(floor(u), 2.0))) - 0.5;
    float fw = max(fwidth(u), fwidth(v));
    float hole = 1.0 - smoothstep(0.31 - fw, 0.31 + fw, length(cell));
    hole = mix(hole, 0.36, clamp(fw * 1.7, 0.0, 1.0));
    float dr = abs(fract(vObj.y / 1.825 + 0.5) - 0.5) * 1.825;
    float band = 1.0 - smoothstep(0.035, 0.05 + fwidth(vObj.y), dr);
    hole *= 1.0 - band;
    if (abs(N.y) > 0.9) hole = 1.0;
    float frost = noise(vW * 3.0);
    vec3 ice = uBase * (0.66 + 0.5 * frost);
    vec3 mesh = mix(vec3(0.20, 0.39, 0.50), vec3(0.065, 0.11, 0.16), band);
    albedo = mix(mesh, ice, hole) * (0.86 + 0.14 * smoothstep(0.0, 0.32, dr));
    metal = mix(0.74, 0.0, hole);
    rough = mix(0.31, 0.6, hole);
    emis = uEmis * hole * (0.45 + frost);
    if (uFlowTime > 0.0) {
      // A soft travelling highlight keeps the direction of the schematic
      // flow readable even where the basket mesh obscures the particles.
      float t = uFlowTime - 2.1 - vObj.y * 0.25 + 0.35 * (frost - 0.5);
      float pulse = smoothstep(-0.35, 0.3, t) * (1.0 - smoothstep(0.3, 1.4, t));
      emis += vec3(0.12, 0.36, 0.46) * pulse;
    }
  } else if (uType == 4 && N.y > 0.7) {
    // The pool's phase follows the playhead, including a backward scrub.
    vec2 wave = sin(vW.xz * vec2(3.2, 5.1) + uFlowTime * vec2(2.8, -3.4));
    wave += cos(vW.zx * 7.3 + wave.yx + uFlowTime * 3.2);
    N = normalize(N + 0.065 * vec3(wave.x, 0.0, wave.y));
    emis += vec3(0.012, 0.062, 0.085) * (1.0 + wave.x * 0.35);
  } else if (uType == 8) {
    // Rolled courses on storage tanks.
    float seam = abs(fract(vW.y / 2.05 + 0.5) - 0.5);
    float fw = fwidth(vW.y / 2.05);
    albedo *= 1.0 - 0.24 * (1.0 - smoothstep(0.002, 0.007 + fw, seam)) * (1.0 - abs(N.y));
  } else if (uType == 9 && abs(vObj.z - 0.155) < 0.002) {
    // Recessed perimeter gasket in the door's own hinge coordinates.
    vec2 edge = vec2(0.45, 1.34) - abs(vObj.xy - vec2(0.515, 1.43));
    float groove = abs(min(edge.x, edge.y));
    albedo *= 0.38 + 0.62 * smoothstep(0.009, 0.016 + fwidth(vObj.y), groove);
  } else if (uType == 6) {
    // Steel shell: dark exterior paint, pale protective coating on the inside face.
    vec3 fromAxis = vW - vec3(0.0, min(vW.y, 35.5), 0.0);
    if (dot(normalize(vN), fromAxis) < 0.0) {
      albedo = vec3(0.62, 0.66, 0.66);
      rough = 0.62;
      coatMul = 0.0;
    }
    if (cut < 0.5 && vW.y < 35.5) {
      // Welded plate courses: a seam every 2.75 m of height, with the vertical
      // seams of alternate courses staggered.
      float cy = vW.y / 2.75;
      float dy = min(fract(cy), 1.0 - fract(cy));
      float fwy = fwidth(cy);
      float ca = atan(vW.x, vW.z) / 0.1309 + 0.5 * mod(floor(cy), 2.0);
      float da = min(fract(ca), 1.0 - fract(ca));
      float fwa = fwidth(ca);
      float seam = max(1.0 - smoothstep(0.003 + fwy * 0.5, 0.008 + fwy * 1.5, dy),
                       (1.0 - smoothstep(0.003 + fwa * 0.5, 0.008 + fwa * 1.5, da)) * step(fwa, 0.4));
      seam *= clamp(1.0 - fwy * 6.0, 0.0, 1.0);
      albedo *= 1.0 - 0.16 * seam;
      rough = mix(rough, 0.6, seam);
    }
  } else if (uType == 7) {
    // Insulated wall panels: joints between panels, about 0.6 m wide and 2.4 m tall.
    float py = vW.y / 2.44;
    float dy = min(fract(py), 1.0 - fract(py));
    float fwy = fwidth(py);
    float pa = atan(vW.x, vW.z) / 0.0436;
    float da = min(fract(pa), 1.0 - fract(pa));
    float fwa = fwidth(pa);
    float joint = max(1.0 - smoothstep(0.004 + fwy * 0.5, 0.010 + fwy * 1.5, dy),
                      (1.0 - smoothstep(0.02 + fwa * 0.5, 0.05 + fwa * 1.5, da)) * step(fwa, 0.4));
    albedo *= 1.0 - 0.2 * joint * clamp(1.0 - fwy * 6.0, 0.0, 1.0);
  }
#ifdef SITE
  // Surfaces that only the whole-plant model has.
  else if (uType == 10) {
    // Profiled metal cladding: upright ribs, and a lap between sheets.
    float u = (abs(vN.x) > abs(vN.z) ? vW.z : vW.x) / 0.9, fw = fwidth(u);
    float rib = smoothstep(0.30, 0.36, abs(fract(u) - 0.5));
    float v = vW.y / 6.4, fv = fwidth(v), lap = 1.0 - smoothstep(0.004 + fv, 0.010 + 2.0 * fv, min(fract(v), 1.0 - fract(v)));
    albedo *= 1.0 - (0.22 * mix(rib, 0.3, clamp(fw * 2.0, 0.0, 1.0)) + 0.2 * lap) * (1.0 - abs(vN.y));
  } else if (uType == 11) {
    // A fuel assembly: 17 rods to a side, held by spacer grids.
    float u = (abs(vN.x) > 0.5 ? vObj.z : vObj.x) / 0.0126 + 0.5, fw = fwidth(u);
    float gap = smoothstep(0.26, 0.44, abs(fract(u) - 0.5));
    float grid = 1.0 - smoothstep(0.03, 0.034, abs(fract((vObj.y - 0.1) / 0.522) - 0.5) * 0.522);
    float dark = mix(gap, 0.35, clamp(fw * 1.6, 0.0, 1.0)) * (1.0 - grid) * step(abs(vN.y), 0.5);
    albedo *= 1.0 - 0.72 * dark;
    emis *= (1.0 - 0.6 * dark) * (1.0 - 0.75 * grid);
  } else if (uType == 12) {
    // Cooling tower: the concrete was cast in lifts, on a form with upright joints.
    float n1 = noise(vW * 0.09) * 0.7 + noise(vW * 0.5) * 0.3;
    albedo *= 0.82 + 0.3 * n1;
    float fy = vW.y / 3.0, fwy = fwidth(fy), lift = 1.0 - smoothstep(0.01 + fwy * 0.5, 0.03 + fwy * 1.5, min(fract(fy), 1.0 - fract(fy)));
    float fa = atan(vObj.x, vObj.z) * 20.0, fwa = fwidth(fa);
    float joint = (1.0 - smoothstep(0.01 + fwa * 0.5, 0.03 + fwa * 1.5, min(fract(fa), 1.0 - fract(fa)))) * step(fwa, 0.4);
    albedo *= 1.0 - 0.16 * max(lift, 0.7 * joint) * clamp(1.0 - fwy * 3.0, 0.0, 1.0);
  } else if (uType == 13) {
    // Seen end on: a bundle of tubes, or the layers of a cooling tower's fill.
    vec2 q = (abs(vN.x) > 0.5 ? vW.zy : abs(vN.y) > 0.5 ? vW.xz : vW.xy) / 0.16;
    q.x += 0.5 * mod(floor(q.y), 2.0);
    float fw = max(fwidth(q.x), fwidth(q.y)), hole = 1.0 - smoothstep(0.30 - fw, 0.30 + fw, length(fract(q) - 0.5));
    albedo *= 1.0 - 0.7 * mix(hole, 0.3, clamp(fw * 1.5, 0.0, 1.0));
  } else if (uType == 14) {
    // Open water. The ripples are left out where they would be finer than a pixel.
    float r = length(vW.xz), far = clamp(1.0 - fwidth(vW.x + vW.z) * 1.2, 0.0, 1.0), t = uFlowTime * 0.8;
    vec2 wave = sin(vW.xz * vec2(0.9, 1.7) + vec2(t, -t * 0.7)) + cos(vW.zx * vec2(1.3, 0.55) + vec2(t * 0.6, t));
    N = normalize(vec3(wave.x * 0.035 * far, 1.0, wave.y * 0.035 * far));
    albedo *= 0.85 + 0.3 * noise(vec3(vW.x * 0.03 - t * 0.02, 0.0, vW.z * 0.12));
    alpha = 0.8 * (1.0 - smoothstep(uFloor.y, uFloor.z, r));
  } else if (uType == 15) {
    // Earth, with darker layers in the cut faces.
    float bed = noise(vec3(vW.x * 0.12, vW.y * 1.1, vW.z * 0.12));
    albedo *= 0.75 + 0.5 * bed;
  } else if (uType == 16) {
    // Instrument panels: rows of meters and lamps, each cell drawn from its own number.
    vec2 q = (abs(vN.x) > 0.5 ? vW.zy : abs(vN.y) > 0.5 ? vW.xz : vW.xy) / vec2(0.17, 0.14), cell = floor(q), f = fract(q) - 0.5;
    float fw = max(fwidth(q.x), fwidth(q.y)), pick = hash(vec3(cell, 3.0));
    float on = (1.0 - smoothstep(0.26 - fw, 0.30 + fw, max(abs(f.x), abs(f.y) * 1.25))) * clamp(1.4 - fw * 1.4, 0.0, 1.0);
    vec3 lit = pick < 0.07 ? vec3(0.10, 0.85, 0.35) : pick < 0.10 ? vec3(1.0, 0.16, 0.08) : pick < 0.14 ? vec3(1.0, 0.62, 0.12) : pick < 0.52 ? vec3(0.24, 0.42, 0.50) : vec3(0.02);
    emis += lit * on * 0.55;
    albedo = mix(albedo, vec3(0.10, 0.14, 0.17), on);
  }
#endif

#endif
  if (cut > 0.5) {
    // Section faces: flat, pale, lightly hatched.
    float h = fract((length(vW.xz) + vW.y) / 0.45);
    float fwh = fwidth((length(vW.xz) + vW.y) / 0.45);
    float hatch = (1.0 - smoothstep(0.06, 0.06 + fwh * 1.5, min(h, 1.0 - h))) * clamp(1.0 - fwh * 3.0, 0.0, 1.0);
    albedo = uCut * (1.0 - 0.26 * hatch);
    rough = 0.85;
    metal = 0.0;
  }

  float NoV = max(dot(N, V), 1e-3);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 diffC = albedo * (1.0 - metal);
  vec3 L = uKeyDir;
  float NoL = max(dot(N, L), 0.0);
  float sh = NoL > 0.0 ? shadowKey(vW, N) : 0.0;
  float av = skyVisibility(vW, N);
  float amb = mix(0.17, 1.0, av);
  float spo = av * av;
  vec3 R = reflect(-V, N);
  // Where the studio is hidden (inside the building) reflections fall back to a
  // dim neutral "room" instead of black. This stands in for bounced light.
  vec3 room = vec3(0.115, 0.15, 0.19) * (0.85 + 0.4 * R.y);

  vec3 col = (diffC + ggx(N, V, L, rough, F0) * PI) * uKeyCol * NoL * sh;
  col += diffC * irradiance(N) * amb;
  col += diffC * vec3(0.036, 0.063, 0.092) * (1.0 - av);
  col += mix(room, envMap(R, rough), spo) * envBRDF(F0, rough, NoV);
  col += (diffC + F0 * 0.5) * uRimCol * max(dot(N, uRimDir), 0.0) * av * av;

  float coat = uCoat * (1.0 - cut) * coatMul;
  if (coat > 0.0) {
    float Fc = (0.04 + 0.96 * pow(1.0 - NoV, 5.0)) * coat;
    vec3 coatSpec = mix(room, envMap(R, 0.07), spo) + ggx(N, V, L, 0.12, vec3(1.0)) * PI * uKeyCol * NoL * sh;
    col = col * (1.0 - Fc) + coatSpec * Fc;
  }
  col += emis;

  if (abs(pid - uSel) < 0.5) {
    // Selected part: an accent tint that brightens towards grazing angles.
    float rim = pow(1.0 - NoV, 2.0);
    col = mix(col, vec3(0.10, 0.62, 0.78) * (0.5 + 1.3 * rim), 0.4) + vec3(0.012, 0.075, 0.095);
  }

  if (uLDR > 0.5) col = pow(aces(col * uExposure), vec3(1.0 / 2.2));
  outColor = vec4(col, alpha);
}`;

export const BG_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform float uAspect;
uniform float uLDR;
uniform float uExposure;
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
void main() {
  vec3 c = vec3(0.004, 0.008, 0.015);
  vec2 p = (vUv - vec2(0.58, 0.50)) * vec2(uAspect, 1.0);
  c += vec3(0.023, 0.055, 0.087) * exp(-dot(p, p) * 4.3);
  if (uLDR > 0.5) c = pow(aces(c * uExposure), vec3(1.0 / 2.2));
  outColor = vec4(c, 1.0);
}`;

export const COPY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
void main() { outColor = vec4(texelFetch(uTex, ivec2(gl_FragCoord.xy), 0).rgb, 1.0); }`;

export const FINAL_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uExposure;
uniform float uLDR;
uniform vec2 uUvScale; // rendered fraction of the target (render scale)
uniform vec2 uUvMax;   // last texel centre inside that fraction
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 c = texture(uTex, min(vUv * uUvScale, uUvMax)).rgb;
  if (uLDR < 0.5) {
    vec2 p = vUv - 0.5;
    c *= uExposure * (1.0 - 0.42 * dot(p, p));
    c = pow(aces(c), vec3(1.0 / 2.2));
  }
  c += (hash2(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(c, 1.0);
}`;

export const POINT_VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aCol;
layout(location=2) in float aSize;
uniform mat4 uVP;
uniform float uPx;
uniform float uFade;
out vec4 vCol;
flat out vec2 vFall;
void main() {
  gl_Position = uVP * vec4(aPos, 1.0);
  gl_PointSize = clamp(abs(aSize) * uPx / max(gl_Position.w, 0.1), 1.0, 96.0);
  vFall = vec2(0.0);
  if (aSize < 0.0) {
    // Project the vertical direction at this point, even when looking down.
    vec2 d = (uVP[1].xy - gl_Position.xy * uVP[1].w / gl_Position.w) * vec2(-1.0, 1.0);
    vFall = d / max(length(d), 0.2);
  }
  vCol = vec4(aCol.rgb, aCol.a * uFade);
}`;

export const POINT_FS = `#version 300 es
precision highp float;
in vec4 vCol;
flat in vec2 vFall;
out vec4 outColor;
uniform float uLDR;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float along = dot(p, vFall);
  float across = dot(p, vec2(-vFall.y, vFall.x));
  float d2 = dot(p, p) + across * across * 8.0;
  float a = vCol.a * exp(-d2 * 2.8) * (1.0 - smoothstep(0.56, 1.0, d2));
  a *= 1.0 + along * 0.65;
  outColor = vec4(vCol.rgb * a * mix(1.18, 0.94, uLDR), a * 0.85);
}`;


// Picking: draws part ids for the single pixel under the pointer.
export const PICK_VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=2) in float aFlag;
layout(location=3) in mat4 aInst;
uniform mat4 uVP;
uniform highp uvec4 uHide;
flat out float vId;
void main() {
  vec4 w = aInst * vec4(aPos, 1.0);
  vId = floor(aFlag * 0.5 + 0.25);
  gl_Position = uVP * w;
  uint id = uint(aFlag * 0.5 + 0.25);
  if (((uHide[id >> 5u] >> (id & 31u)) & 1u) != 0u) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // hidden layer: outside the clip volume
}`;

export const PICK_FS = `#version 300 es
precision highp float;
flat in float vId;
out vec4 outColor;
void main() { outColor = vec4(vId / 255.0, 0.0, 0.0, 1.0); }`;

// See-through highlight: marks, in the alpha channel, the pixels where the
// selected part lies behind something else, then tints them.
export const GHOST_VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=2) in float aFlag;
layout(location=3) in mat4 aInst;
uniform mat4 uVP;
uniform highp uvec4 uHide;
uniform float uSel;
void main() {
  vec4 w = aInst * vec4(aPos, 1.0);
  gl_Position = uVP * w;
  float id = floor(aFlag * 0.5 + 0.25);
  // Anything that is not the selected part, or is hidden, is thrown away here.
  uint bit = uint(id);
  if (abs(id - uSel) > 0.5 || ((uHide[bit >> 5u] >> (bit & 31u)) & 1u) != 0u) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}`;

export const FLAT_FS = `#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() { outColor = uColor; }`;

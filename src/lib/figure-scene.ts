import * as THREE from "three";
import { buildEars } from "./figure-ears";
import { loadHair } from "./figure-hair";
import { GLASS_VERTEX, HALO_FRAGMENT, NEON_CORE, STUDIO_LIGHT } from "./studio-light";

/**
 * The chrome figure in the hero. The bust comes from the MakeHuman base mesh
 * (CC0), reshaped and posed for this page. Its light is painted by one small
 * shader instead of real lamps, which keeps it in the logo's ink, teal and
 * orange and lets it start without a compile freeze.
 */

export type FigureScene = {
  /** 0 is unlit, 1 is the neon fully on. */
  light: (amount: number) => void;
  /** 0 is the resting pose. At 1 the camera is inside the visor. */
  dive: (progress: number) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
};

const MODEL_URL = "/models/figure.bin";
const HEAD_TILT = 0.5411;
/** Halfway between the eyes, in model space. */
const EYES = new THREE.Vector3(0, 0.564, 0.031);
const VISOR_OFFSET = 0.236;
const VISOR_BEND = 1.15;
const VISOR_HALF_WIDTH = 0.565;
/** The frame sits a touch crooked, which is most of its attitude. */
const VISOR_ROLL = -0.036;
/** The head leans to one side from the neck. The shoulders stay level. */
const HEAD_LEAN = -0.035;
const NECK_PIVOT = -0.2;

const CAMERA_FOV = 24;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const settle = (current: number, target: number, speed: number, dt: number) => current + (target - current) * (1 - Math.exp(-speed * dt));

/* ---------- Bust ---------- */

/** Reads the packed mesh: counts and reach, then positions, occlusion and indices. */
async function loadBust(signal: AbortSignal) {
  const response = await fetch(MODEL_URL, { signal });
  if (!response.ok) throw new Error(`Figure model: ${response.status}`);
  const data = await response.arrayBuffer();
  const [vertexCount, indexCount] = new Uint32Array(data, 0, 2);
  const reach = new Float32Array(data, 8, 1)[0];
  let offset = 12;
  const packed = new Int16Array(data, offset, vertexCount * 3);
  offset += packed.byteLength + (packed.byteLength % 4 ? 2 : 0);
  const occlusion = new Uint8Array(data, offset, vertexCount);
  offset += vertexCount + ((4 - (vertexCount % 4)) % 4);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(packed, (n) => (n / 32767) * reach), 3));
  geometry.setAttribute("aOpen", new THREE.BufferAttribute(occlusion, 1, true));
  geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(data, offset, indexCount), 1));
  // The paint for lips and liquid metal is placed on the untouched model, so it travels with the shape
  geometry.setAttribute("aRaw", geometry.attributes.position.clone());
  shapeFigure(geometry.attributes.position as THREE.BufferAttribute);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Sculpts the neutral model into this figure: a longer middle of the face, a jaw that
 * stays wide down to the chin, a long neck and low, sloping shoulders. The model's own
 * ears fold flat to make room for those in figure-ears, and nothing of the head shows
 * past the edge of the jaw.
 */
function shapeFigure(position: THREE.BufferAttribute) {
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
    const across = Math.abs(x);
    const neck = Math.exp(-(((y + 0.12) / 0.2) ** 2));
    const shoulders = 1 - smoothstep(y, -0.55, -0.3);
    const slimNeck = Math.exp(-(((y + 0.31) / 0.1) ** 2));
    const longNeck = (1 - smoothstep(y, -0.4, -0.16)) * (1 - 0.5 * smoothstep(across, 0.85, 1.1));
    const jaw = smoothstep(y, -0.17, 0.09) * (1 - smoothstep(y, 0.17, 0.36)) * smoothstep(across, 0.14, 0.3) * (1 - smoothstep(across, 0.35, 0.42));
    const middle = smoothstep(y, 0.04, 0.25) * (1 - smoothstep(y, 0.5, 0.68));
    const mouthCorner = smoothstep(across, 0.05, 0.14) * (1 - smoothstep(across, 0.16, 0.24)) * Math.exp(-(((y - 0.32) / 0.05) ** 2)) * smoothstep(z, 0.2, 0.28);
    const upperLip = Math.exp(-(((y - 0.392) / 0.022) ** 2)) * (1 - smoothstep(across, 0.06, 0.13)) * smoothstep(z, 0.2, 0.28);
    const ear = earAmount(across, y, z);
    const height = y - 0.046 * middle - 0.012 * mouthCorner + 0.014 * upperLip - 0.1 * longNeck;
    const width = across * (1 + 0.05 * neck) * (1 - 0.11 * slimNeck) * (1 - 0.1 * shoulders) + 0.06 * jaw;
    const held = Math.max(ear, smoothstep(height, -0.14, -0.03) * (1 - smoothstep(height, 0.3, 0.42)));
    const tucked = lerp(width, tuck(width, jawEdge(height)), held);
    position.setXYZ(i, Math.sign(x) * tucked, height, z);
  }
}

/** How far a point of the untouched model belongs to the ear: 0 on the head, 1 on the ear. */
function earAmount(across: number, y: number, z: number) {
  const head = lerp(0.362, 0.402, smoothstep(y, 0.16, 0.28));
  return smoothstep(across, head, head + 0.03) * smoothstep(y, 0.13, 0.16) * (1 - smoothstep(y, 0.4, 0.43)) * smoothstep(z, -0.44, -0.4) * (1 - smoothstep(z, -0.15, -0.11));
}

/** Where the front of the face ends, from the cheekbone down around the corner of the jaw. */
const jawEdge = (y: number) => lerp(lerp(0.318, 0.356, smoothstep(y, -0.01, 0.12)), 0.392, smoothstep(y, 0.1, 0.4));

/** Softly holds a width inside a limit. */
const tuck = (width: number, limit: number) => (width < limit - 0.02 ? width : limit - 0.02 * Math.exp(-(width - limit + 0.02) / 0.02));

const CHROME_VERTEX = /* glsl */ `
  attribute float aOpen;
  attribute vec3 aRaw;
  uniform float uLean;
  varying vec3 vRaw;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vModel;
  varying float vOpen;
  void main() {
    // The neck bends: nothing at the collarbone, all of the lean from the jaw up
    float lean = uLean * smoothstep(-0.52, 0.06, position.y);
    mat2 turn = mat2(cos(lean), sin(lean), -sin(lean), cos(lean));
    vec2 pivot = vec2(0.0, ${NECK_PIVOT.toFixed(2)});
    vec4 world = modelMatrix * vec4(turn * (position.xy - pivot) + pivot, position.z, 1.0);
    vNormalW = mat3(modelMatrix) * vec3(turn * normal.xy, normal.z);
    vWorld = world.xyz;
    // The paint stays on the upright model, so it leans with the head
    vModel = position;
    vRaw = aRaw;
    vOpen = aOpen;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const CHROME_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  uniform float uTime;
  uniform vec3 uVisor;
  uniform float uFadeFrom;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vModel;
  varying vec3 vRaw;
  varying float vOpen;
${STUDIO_LIGHT}
  // Undoes the pose, so features can be found where they sit on the resting face:
  // x across, y down from the crown, z forward.
  vec3 restingFace(vec3 p) {
    float a = (p.y - 0.564) / 0.5761 + 2.1439;
    float b = (p.z - 0.0313) / 0.5761 + 0.3044;
    return vec3(p.x / 0.5761, 0.8572 * a - 0.5150 * b - 2.75, 0.5150 * a + 0.8572 * b - 0.25);
  }
  float bell(float d, float r) { return exp(-(d * d) / (r * r)); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float grain(vec2 p) {
    vec2 i = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  const vec3 DEEP  = vec3(0.004, 0.105, 0.160);
  const vec3 EMBER = vec3(0.230, 0.026, 0.004);

  // Where the front of the face ends and its side begins
  float faceEdge(float y) { return mix(mix(0.318, 0.356, smoothstep(-0.01, 0.12, y)), 0.392, smoothstep(0.10, 0.40, y)); }

  // Height of the jawline: a shallow arch under the chin, then up around the corner of the jaw
  float jawline(float x) {
    float corner = smoothstep(0.290, 0.380, abs(x));
    return 0.058 - 0.026 * smoothstep(0.02, 0.22, abs(x)) - x * 0.030 + 0.20 * corner * corner;
  }

  const vec3 SLATE = vec3(0.010, 0.066, 0.094);

  // Above the visor: an even cool dome that warms at its edges
  vec3 forehead(vec3 N, vec3 f) {
    vec3 dome = DEEP * 0.9 + TEAL * pow(max(N.z * 0.62 + N.y * 0.55, 0.0), 1.7) * 0.92 + vec3(0.03, 0.50, 0.75) * lobe(N, vec3(0.0, 0.62, 0.78), 16.0) * 0.42;
    return dome + ORANGE * smoothstep(-0.46, -0.86, f.y) * 0.30 + ORANGE * smoothstep(0.50, 0.95, abs(N.x)) * 0.75;
  }

  // Behind the face the head falls into shade
  const vec3 FLANK = SLATE * 0.30 + EMBER * 0.05;

  // Light on the jaw dies away towards the ear, which only shows when the head turns
  float reachesBack(vec3 p) {
    float back = mix(0.02, -0.15, smoothstep(0.08, 0.34, p.y));
    return smoothstep(back - 0.09, back + 0.03, p.z);
  }

  // Satin skin, painted on the raised face: p is the sculpted model, f the resting face.
  // The glasses light it from above: a sweep across the top of the cheeks, a softer glow beside
  // the nose, then down through copper into cool teal.
  vec3 satin(vec3 N, vec3 V, vec3 p, vec3 f) {
    float across = abs(p.x);
    float front = smoothstep(0.42, 0.86, f.z);
    float pores = 1.0 + 0.055 * (grain(p.xy * vec2(260.0, 210.0)) - 0.5);
    float warmSide = p.x > 0.0 ? 1.0 : 0.0;

    // Lower face: teal, deeper on the right
    vec3 color = SLATE * 0.85;
    color += vec3(0.010, 0.092, 0.150) * bell(length(vec2((across - 0.245) * 0.85, p.y - 0.195)), 0.100) * mix(1.0, 0.62, warmSide);
    color += vec3(0.004, 0.150, 0.250) * bell(length(vec2((across - 0.175) * 0.9, p.y - 0.232)), 0.062);
    color += EMBER * 0.10 * warmSide * bell(across - 0.290, 0.070) * bell(p.y - 0.200, 0.110);

    // Beside the nose the light is palest. It trails off outwards and down.
    vec2 q = vec2(across, p.y);
    vec2 trail = vec2(0.245, 0.318) - vec2(0.100, 0.378);
    float t = clamp(dot(q - vec2(0.100, 0.378), trail) / dot(trail, trail), 0.0, 1.0);
    float off = length(q - vec2(0.100, 0.378) - trail * t);
    vec3 copper = mix(vec3(1.00, 0.380, 0.130), vec3(0.400, 0.115, 0.055), smoothstep(0.0, 0.85, t));
    color = mix(color, copper * pores, exp(-off * off / mix(0.0030, 0.0042, t)) * front * mix(0.96, 0.86, t));

    // The hollow of the cheek
    float hollow = bell(length(vec2((across - 0.335) * 0.82, p.y - 0.306)), 0.062);
    color = mix(color, vec3(0.034, 0.016, 0.018), hollow * 0.80);

    // Straight from the glasses: full orange down to a line that falls towards the ear
    float sweep = p.y - (0.432 - 0.350 * (across - 0.130) + 0.20 * max(across - 0.31, 0.0));
    vec3 deep = vec3(0.420, 0.060, 0.008);
    color = mix(color, deep, smoothstep(-0.070, -0.012, sweep) * smoothstep(0.095, 0.180, across) * 0.82 * front);
    color = mix(color, ORANGE * 1.02 * pores, smoothstep(-0.034, 0.022, sweep) * mix(smoothstep(0.085, 0.130, across), 1.0, smoothstep(0.425, 0.462, p.y)));

    // The skin darkens just before its edge
    float edge = across - faceEdge(p.y);
    color *= mix(1.0, 0.36, smoothstep(-0.070, -0.030, edge) * smoothstep(0.35, 0.28, p.y));

    // Chin: one soft dome of light, flat on top under the lip and fading downwards
    float below = 0.206 - p.y;
    float dome = smoothstep(-0.006, 0.026, below) * exp(-pow(max(below - 0.030, 0.0) / 0.056, 2.0));
    dome *= exp(-pow(across / (0.092 + 1.05 * max(below, 0.0)), 2.6));
    color += vec3(0.000, 0.440, 0.690) * dome;
    color += vec3(0.085, 0.040, 0.030) * bell(length(vec2((p.x + 0.135) * 0.8, p.y - 0.140)), 0.040);
    color += ICE * bell(length(vec2((p.x + 0.018) * 0.40, p.y - 0.173)), 0.0095) * 0.60 + vec3(0.02, 0.45, 0.60) * bell(length(vec2((p.x + 0.014) * 0.5, p.y - 0.174)), 0.026) * 0.55;
    // Shade: under the lower lip, and the underside of the chin
    color *= 1.0 - 0.96 * bell(p.y - 0.230 + 0.5 * p.x * p.x, 0.017) * smoothstep(0.145, 0.070, across);
    color *= mix(0.10, 1.0, smoothstep(0.010, 0.085, p.y - jawline(p.x)));

    // Nose: the sides glow and turn softly into a dark middle
    if (across < 0.20 && p.y > 0.33) {
      float forward = smoothstep(1.22, 1.34, f.z);
      float wing = mix(0.034, 0.093, smoothstep(0.540, 0.430, p.y)) * sqrt(clamp((p.y - 0.386) / 0.030, 0.0, 1.0));
      float within = smoothstep(0.005, -0.005, across - wing) * forward * smoothstep(0.387, 0.394, p.y);
      float flat_ = across / max(wing, 0.001);
      vec3 side = mix(vec3(0.012, 0.022, 0.030) + EMBER * 0.30, mix(ORANGE, HOT, 0.36) * 1.05, smoothstep(0.34, 0.84, flat_));
      side *= mix(0.42, 1.0, smoothstep(0.388, 0.440, p.y)) * mix(1.0, 0.82, smoothstep(0.93, 1.0, flat_));
      color = mix(color, side, within);
      // The crease where the nostril meets the cheek
      color *= 1.0 - 0.42 * bell(length(vec2(across - 0.089, (p.y - 0.404) * 0.8)), 0.016) * (1.0 - within * 0.4);
      // Bridge, in the full light of the glasses
      color = mix(color, mix(ORANGE, HOT, 0.48) * 1.15, smoothstep(0.522, 0.552, p.y + 0.55 * across) * smoothstep(0.16, 0.07, across) * smoothstep(0.455, 0.500, p.y) * front);
      float tip = bell(length(vec2(p.x * 0.72, (p.y - 0.500) * (p.y > 0.500 ? 1.15 : 0.70))), 0.031) * forward;
      color = mix(color, vec3(0.004, 0.220, 0.390), tip * 0.95);
      color += ICE * bell(length(vec2(p.x * 0.55, p.y - 0.512)), 0.0090) * 0.75;
      // Down the middle to the lip it goes teal again
      float groove = bell(p.x, 0.020 + 0.25 * max(0.400 - p.y, 0.0)) * bell(p.y - 0.394, 0.022) * forward;
      color = mix(color, vec3(0.012, 0.400, 0.620), groove * 0.92);
      vec2 hole = vec2(across - 0.0445 + (p.y - 0.443) * 0.42, p.y - 0.443);
      float rim = length(hole / vec2(0.0195, 0.0315));
      color *= mix(0.015, 1.0, smoothstep(0.80, 1.14, rim));
      color += mix(ORANGE, HOT, 0.55) * bell(rim - 1.20, 0.075) * smoothstep(0.004, -0.018, hole.y) * 0.10 * within;
    }

    // One clean line of light follows the jaw from ear to chin
    float corner = smoothstep(0.135, 0.035, p.y);
    float wide = mix(0.022, 0.030, smoothstep(0.10, 0.34, p.y)) + 0.012 * corner * corner;
    // and rounds the corner into the pool of light below
    float inward = -edge - wide;
    float above = p.y - jawline(p.x);
    float blend = clamp(0.5 + 0.5 * (above - inward) / 0.062, 0.0, 1.0);
    float inside = mix(above, inward, blend) - 0.062 * blend * (1.0 - blend);
    float lit = smoothstep(0.006, -0.004, inside) * smoothstep(0.085, 0.150, across);
    vec3 line = mix(ORANGE, HOT, 0.16 + 0.34 * bell(edge + 0.004, 0.006)) * 1.02;
    color = mix(color, mix(SLATE * 0.35 + ORANGE * 0.05, line, reachesBack(p)), lit);
    return color;
  }

  // Distance to a drop of liquid: a line from a to b that swells from one radius to another
  float drip(vec2 p, vec2 a, vec2 b, float from, float to) {
    vec2 along = b - a;
    float h = clamp(dot(p - a, along) / dot(along, along), 0.0, 1.0);
    return length(p - a - along * h) - mix(from, to, h);
  }

  // Liquid light gathers under the corners of the jaw and runs down in two rounded drips a side
  vec4 spillUnderJaw(vec3 p) {
    vec2 q = vec2(abs(p.x), p.y);
    bool isRight = p.x > 0.0;
    float drop = jawline(p.x) - p.y;
    // The pool: a long wedge under the jawline that swells towards the corner
    float pool = max(drop - 0.047 * smoothstep(0.088, 0.255, q.x) - 0.10 * smoothstep(0.285, 0.330, q.x), 0.092 - q.x);
    float near = isRight ? drip(q, vec2(0.300, 0.020), vec2(0.224, -0.024), 0.028, 0.0095) : drip(q, vec2(0.300, 0.020), vec2(0.234, -0.030), 0.026, 0.0090);
    float far = isRight ? drip(q, vec2(0.300, -0.008), vec2(0.186, -0.080), 0.0170, 0.0180) : drip(q, vec2(0.322, 0.004), vec2(0.230, -0.074), 0.0040, 0.0135);
    // A hairline of dark keeps the second drip apart from the pool
    // The first drip grows out of the pool in one soft curve
    float merge = clamp(0.5 + 0.5 * (near - pool) / 0.012, 0.0, 1.0);
    float first = mix(near, pool, merge) - 0.012 * merge * (1.0 - merge);
    float body = min(far, max(first, mix(0.0040, -0.02, smoothstep(0.268, 0.305, q.x)) - far));
    float soft = max(fwidth(body), 0.0006);
    float lit = smoothstep(soft, -soft, body) * smoothstep(-0.012, -0.007, drop) * mix(1.0, reachesBack(p), smoothstep(0.035, 0.085, p.y));
    // Wet: palest along its lip, with one thin crease inside the long drip
    vec3 color = mix(ORANGE, HOT, 0.10 + 0.26 * smoothstep(-0.0070, -0.0005, body)) * 1.02;
    float crease = isRight ? drip(q, vec2(0.268, -0.030), vec2(0.203, -0.067), 0.0, 0.0) : drip(q, vec2(0.292, -0.021), vec2(0.238, -0.066), 0.0, 0.0);
    color *= 1.0 - 0.60 * bell(crease, 0.0015);
    return vec4(color, lit);
  }

  // Fine lines engraved in the dark of the neck, where the liquid has folded over itself
  float engraved(vec3 p) {
    bool isRight = p.x > 0.0;
    float y = p.y;
    float x = abs(p.x);
    // How far from the middle the fold runs at this height, and at one just below
    vec2 at = vec2(y, y - 0.002);
    vec2 fold = isRight
      ? 0.076 + 0.107 * smoothstep(0.016, -0.014, at) - 0.023 * smoothstep(-0.014, -0.042, at) - 0.080 * smoothstep(-0.042, -0.074, at) + 0.030 * smoothstep(-0.078, -0.112, at) - 0.022 * smoothstep(-0.120, -0.190, at)
      : 0.084 + 0.098 * smoothstep(0.016, -0.006, at) - 0.040 * smoothstep(-0.006, -0.030, at) - 0.050 * smoothstep(-0.030, -0.060, at) + 0.034 * smoothstep(-0.062, -0.080, at);
    float slope = (fold.x - fold.y) / 0.002;
    float away = (x - fold.x) / sqrt(1.0 + slope * slope);
    float wander = grain(vec2(x * 60.0, y * 60.0) + 7.0) * 0.9 + grain(vec2(x * 150.0, y * 150.0)) * 0.35;
    float u = away / 0.0052 + wander;
    float strand = smoothstep(0.5 - 0.5 * clamp(fwidth(u), 0.2, 1.0) - 0.12, 0.5, abs(fract(u) - 0.5));
    float reach = isRight ? 0.012 + 0.040 * smoothstep(-0.050, -0.120, y) : 0.013;
    float within = smoothstep(reach, reach * 0.4, away) * smoothstep(-0.011, -0.003, away);
    float span = isRight ? smoothstep(-0.150, -0.110, y) : smoothstep(-0.090, -0.074, y);
    float glint = 0.35 + 0.65 * smoothstep(0.35, 0.75, grain(vec2(x * 38.0 + 3.0, y * 46.0)));
    float lines = strand * within * span * smoothstep(0.022, 0.012, y) * glint * mix(1.0, 0.45, smoothstep(0.012, 0.040, away));
    // Two thin arcs under the chin
    float drop = jawline(p.x) - y;
    float arcs = bell(drop - 0.010 - 0.5 * x * x, 0.0011) + 0.6 * bell(drop - 0.022 + 0.3 * x * x, 0.0011);
    return lines + arcs * smoothstep(0.125, 0.060, x) * 0.30;
  }

  const vec3 BLUE = vec3(0.012, 0.400, 0.600);

  float filled(float d) { float soft = max(fwidth(d), 0.0006); return smoothstep(soft, -soft, d); }
  float thread(float d, float width) { float soft = max(fwidth(d), 0.0005); return smoothstep(width + soft, width - soft * 0.5, abs(d)); }
  // Evenly spaced lines around a shape, like the edges of a puddle drying out
  float rings(float d, float gap, float count) {
    float u = d / gap;
    float soft = clamp(fwidth(u), 0.05, 0.6);
    return smoothstep(soft * 1.3, soft * 0.3, abs(fract(u) - 0.5)) * step(0.0, u) * smoothstep(count, count - 0.6, u);
  }

  float melt(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Height above the middle of the collarbone, which climbs towards each shoulder
  float overBone(vec2 q) {
    float x = abs(q.x);
    return q.y - (q.x > 0.0 ? -0.765 + 0.157 * x + 0.40 * max(x - 0.30, 0.0) * max(x - 0.30, 0.0) : -0.794 + 0.080 * x + 0.30 * max(x - 0.28, 0.0) * max(x - 0.28, 0.0));
  }

  // Relief the model does not have: collarbones with a hollow above them, the two
  // tendons of the neck, the notch between them and the groove where each arm begins
  float relief(vec2 q) {
    float height = 0.0240 * bell(overBone(q), 0.024) * smoothstep(0.05, 0.12, abs(q.x));
    vec2 right = (q - vec2(0.300, -0.625)) / vec2(0.170, 0.075);
    vec2 left = (q - vec2(-0.370, -0.680)) / vec2(0.180, 0.070);
    height -= 0.0300 * (exp(-dot(right, right)) + exp(-dot(left, left)));
    height += 0.0100 * (bell(drip(q, vec2(0.130, -0.450), vec2(0.024, -0.800), 0.0, 0.0), 0.015) + bell(drip(q, vec2(-0.222, -0.430), vec2(-0.110, -0.770), 0.0, 0.0), 0.015));
    float groove = min(drip(q, vec2(0.735, -0.640), vec2(0.610, -0.880), 0.0, 0.0), drip(q, vec2(-0.735, -0.700), vec2(-0.700, -0.900), 0.0, 0.0));
    return height - 0.0140 * bell(groove, 0.020);
  }

  // What the glossy black of the body reflects: one teal window in front and, where it is
  // allowed in, a strip of orange overhead and at the sides
  vec3 lacquered(vec3 r, float warm) {
    vec3 glow = mix(ORANGE, HOT, 0.26);
    vec3 c = vec3(0.0015, 0.016, 0.026) + vec3(0.002, 0.040, 0.066) * max(r.y, 0.0);
    c += glow * smoothstep(0.955, 0.985, r.y) * 0.85 * warm;
    c += glow * smoothstep(0.91, 0.95, abs(r.x)) * 0.70 * warm;
    float window = dot(r, normalize(vec3(0.26, 0.50, 0.83)));
    c += BLUE * (smoothstep(0.955, 0.990, window) * 0.60 + pow(max(window, 0.0), 12.0) * 0.13);
    return c + ICE * smoothstep(0.993, 0.998, window) * 0.35;
  }

  // Neck, collarbones and shoulders: black gloss with a few clean reflections, and one line
  // of orange light along the top. Positions are measured, so left and right differ.
  vec3 torso(vec3 N, vec3 V, vec3 p) {
    vec3 flow = pour(p * 0.9);
    vec2 wave = vec2(sin(p.y * 21.0 + flow.x * 0.8), sin(p.x * 24.0 + flow.y * 0.8 + 1.0));
    vec2 q = p.xy + 0.0065 * wave + 0.0020 * flow.xy;
    float across = abs(p.x);
    float bare = max(dot(N, V), 0.0);
    float chest = smoothstep(-0.44, -0.62, p.y);
    vec3 glow = mix(ORANGE, HOT, 0.26);
    vec3 pale = mix(HOT, ICE, 0.25);

    vec3 color = vec3(0.0015, 0.005, 0.008) + EMBER * 0.07 * smoothstep(0.05, 0.22, across);

    if (p.y > -0.62 && p.y < -0.08) {
      // Left: a folded ribbon of dim light
      float ribbon = melt(drip(q, vec2(-0.246, -0.215), vec2(-0.240, -0.165), 0.003, 0.010), drip(q, vec2(-0.240, -0.165), vec2(-0.170, -0.262), 0.010, 0.013), 0.018);
      ribbon = melt(ribbon, melt(drip(q, vec2(-0.166, -0.262), vec2(-0.152, -0.125), 0.013, 0.002), drip(q, vec2(-0.166, -0.262), vec2(-0.163, -0.375), 0.013, 0.003), 0.016), 0.018);
      color = mix(color, vec3(0.150, 0.034, 0.008), filled(ribbon) * 0.80);
      color += glow * thread(ribbon, 0.0003) * 0.10;
      // Right: two pools ringed with fine lines
      float upper = melt(drip(q, vec2(0.128, -0.130), vec2(0.106, -0.240), 0.026, 0.004), drip(q, vec2(0.128, -0.130), vec2(0.196, -0.158), 0.026, 0.004), 0.060);
      color = mix(color, vec3(0.060, 0.018, 0.007), filled(upper) * 0.7);
      color += pale * rings(upper, 0.0058, 4.0) * 0.12 * (0.4 + 0.6 * smoothstep(-0.135, -0.200, q.y));
      float lower = melt(drip(q, vec2(0.186, -0.250), vec2(0.190, -0.455), 0.001, 0.012), drip(q, vec2(0.190, -0.455), vec2(0.238, -0.400), 0.012, 0.001), 0.060);
      color += pale * rings(lower, 0.0060, 3.6) * 0.10;
      // Bright drips running down from the side lines
      float runs = melt(drip(p.xy, vec2(-0.256, -0.400), vec2(-0.226, -0.590), 0.0060, 0.0060), drip(p.xy, vec2(-0.262, -0.400), vec2(-0.250, -0.530), 0.0070, 0.0035), 0.006);
      runs = min(runs, drip(p.xy, vec2(0.230, -0.180), vec2(0.208, -0.365), 0.0085, 0.0005));
      color = mix(color, glow, filled(runs));
    }
    if (p.y < -0.40) {
      // Gloss over the relief
      float e = 0.003;
      float height = relief(q);
      vec2 slope = vec2(relief(q + vec2(e, 0.0)) - height, relief(q + vec2(0.0, e)) - height) / e;
      vec3 bumped = normalize(N + flow * 0.035 - vec3(slope, 0.0) * 0.85);
      vec3 gloss = lacquered(reflect(-V, bumped), bell(overBone(q), 0.030));
      color = mix(color, gloss, smoothstep(-0.42, -0.60, p.y + 0.10 * smoothstep(0.20, 0.06, across)));

      // Tendons: hair-thin bright lines that fade out at the top
      float fade = smoothstep(-0.44, -0.58, p.y);
      float left = drip(p.xy + 0.002 * flow.xy, vec2(-0.232, -0.450), vec2(-0.122, -0.775), 0.0, 0.0);
      float right = drip(p.xy + 0.002 * flow.xy, vec2(0.132, -0.470), vec2(0.024, -0.805), 0.0, 0.0);
      color += (glow * thread(left, 0.0022) + pale * thread(right, 0.0016)) * fade * 0.95;
      float x = q.x + 0.045;
      float bow = (q.y + 0.690 - 14.0 * x * x) / (1.0 + 28.0 * abs(x));
      color += pale * thread(bow, 0.0005) * smoothstep(0.130, 0.090, abs(x)) * 0.20;

      // Collarbones. Right: a cool bright ridge that warms towards the shoulder, with a second
      // thin line under it. Left: a warm strand that swells into the shoulder.
      float over = overBone(q);
      float x1 = q.x;
      vec3 cool = mix(BLUE, ICE, 0.45);
      float rough = grain(vec2(p.x * 40.0, over * 260.0));
      float onRight = smoothstep(0.070, 0.110, x1);
      float ridge = thread(over - 0.014, mix(0.0022, 0.0050, smoothstep(0.15, 0.50, x1)));
      color += mix(cool, glow, smoothstep(0.24, 0.44, x1)) * ridge * onRight * smoothstep(0.74, 0.62, x1);
      color += glow * smoothstep(0.35, 0.80, rough) * bell(over, 0.011) * smoothstep(0.26, 0.48, x1) * 0.75;
      color += pale * smoothstep(0.62, 0.85, rough) * bell(over, 0.009) * onRight * smoothstep(0.36, 0.12, x1) * 0.40;
      color += cool * thread(over + 0.016, 0.0013) * onRight * smoothstep(0.60, 0.34, x1) * 0.70;
      float a = -q.x;
      float swell = mix(0.0040, 0.0200, smoothstep(0.16, 0.56, a));
      float strandL = smoothstep(swell + 0.004, swell - 0.004, abs(over)) * smoothstep(0.135, 0.170, a);
      color = mix(color, glow * (0.55 + 0.45 * rough) + pale * 0.20 * smoothstep(0.65, 0.90, rough), strandL * 0.92);
      color += cool * thread(over + swell + 0.012, 0.0012) * smoothstep(0.14, 0.22, a) * smoothstep(0.62, 0.40, a) * 0.40;

      // The hollow above the right collarbone holds one clear sweep of teal light and a glint
      float crest = 0.022 + 0.094 * smoothstep(0.13, 0.31, x1) - 0.060 * smoothstep(0.33, 0.47, x1);
      float sweep = smoothstep(0.018, 0.026, over) * smoothstep(crest + 0.005, crest - 0.006, over) * smoothstep(0.10, 0.16, x1) * smoothstep(0.50, 0.42, x1);
      color = mix(color, BLUE * (0.42 + 0.75 * smoothstep(0.16, 0.40, x1)) * (1.15 - 0.5 * over / max(crest, 0.02)), sweep * 0.95);
      color += ICE * bell(over - 0.024, 0.0030) * sweep * 0.45;
      float glint = drip(q, vec2(0.395, -0.600), vec2(0.436, -0.628), 0.0055, 0.0070);
      color = mix(color, vec3(0.16, 0.78, 0.98), filled(glint) * 0.9);
      // Left, the hollow is only a deep wash of the same colour
      float wash = length((q - vec2(-0.330, -0.660)) / vec2(0.170, 0.075));
      color += BLUE * 0.16 * exp(-wash * wash);

      // The cap of each shoulder: a round glow under a crust of sparks
      float capR = length((q - vec2(0.815, -0.790)) * vec2(1.0, 1.3));
      color += BLUE * bell(capR, 0.072) * 1.15 + ICE * bell(capR, 0.028) * 0.28;
      float capL = length((q - vec2(-0.850, -0.825)) * vec2(1.0, 1.4));
      color += BLUE * bell(capL, 0.075) * 0.7;
      float crust = bell(length((q - vec2(0.812, -0.728)) * vec2(0.8, 2.1)), 0.052) * smoothstep(0.50, 0.80, grain(p.xy * 190.0));
      color += mix(glow, pale, 0.5) * crust * 0.8;
    }

    // One line of light down each side of the neck. Along the shoulders it opens into
    // layered strands, brightest at the very edge.
    float wide = mix(0.30, 0.56, chest);
    float soft = mix(0.030, 0.110, chest);
    float edge = smoothstep(wide + soft, wide - soft, bare + 0.030 * flow.x * chest);
    float strand = grain(vec2(bare * 34.0 + flow.x * 0.6, p.x * 7.0 + p.y * 5.0));
    vec3 layered = mix(mix(ORANGE * 0.42, ORANGE * 0.95, strand), glow, smoothstep(wide * 0.72, wide * 0.30, bare));
    layered += pale * smoothstep(0.66, 0.90, strand) * 0.28;
    color = mix(color, mix(glow, layered, chest), edge);
    return color + glow * bell(bare - wide - 0.075, 0.012) * 0.30;
  }

  const float PARTING = -1.684;
  // How much of this point is lip. The outline is the one modelled in the mesh, with a soft edge.
  float lipArea(vec3 f) {
    float u = min(abs(f.x) / 0.238, 1.0);
    float open = 1.0 - u * u;
    float top = PARTING + 0.006 + 0.076 * pow(open, 0.85) - 0.011 * exp(-(f.x * f.x) / 0.0009);
    float bottom = PARTING - 0.004 - 0.098 * pow(open, 0.62);
    return smoothstep(top + 0.010, top - 0.008, f.y) * smoothstep(bottom - 0.010, bottom + 0.008, f.y)
      * smoothstep(1.0, 0.94, u) * smoothstep(1.20, 1.27, f.z);
  }

  // Dark teal lacquer. The shine breaks into fine upright flecks along the creases.
  vec3 lacquer(vec3 N, vec3 V, vec3 f) {
    float away = f.y - PARTING;
    float fan = f.x / (1.0 + abs(away) * 2.2);
    float e = 0.002;
    float crease = grain(vec2(fan * 70.0, away * 9.0 + 3.0)) * 0.6 + grain(vec2(fan * 150.0 + 9.0, away * 14.0)) * 0.4;
    float next = grain(vec2((fan + e) * 70.0, away * 9.0 + 3.0)) * 0.6 + grain(vec2((fan + e) * 150.0 + 9.0, away * 14.0)) * 0.4;
    vec3 n = normalize(N - vec3((next - crease) / e * 0.006, 0.0, 0.0));
    vec3 r = reflect(-V, n);
    float lower = 1.0 - smoothstep(PARTING - 0.004, PARTING + 0.012, f.y);

    float x = f.x;
    float width = abs(x) / 0.238;
    // Upper lip: deep teal at the bow, falling to black at the parting
    vec3 color = mix(vec3(0.002, 0.026, 0.044), vec3(0.008, 0.235, 0.370), smoothstep(0.016, 0.074, away) * bell(x, 0.150));
    float crown = bell(f.y - (PARTING + 0.073 - 1.15 * x * x), 0.0075) * bell(x, 0.066);
    color += vec3(0.10, 0.74, 0.92) * crown * (0.20 + 1.25 * smoothstep(0.44, 0.72, crease));
    color *= mix(1.0, smoothstep(0.006, 0.046, away), 1.0 - lower);

    // Lower lip: smooth and teal, with a small patch of wet flecks in the middle
    vec3 body = mix(vec3(0.004, 0.070, 0.115), vec3(0.008, 0.270, 0.420), bell(away + 0.036, 0.030) * bell(x, 0.130));
    float wet = bell(away + 0.034, 0.0155) * bell(x, 0.062);
    body += vec3(0.04, 0.56, 0.76) * wet * 0.75 + vec3(0.55, 1.00, 1.00) * wet * smoothstep(0.48, 0.70, crease) * 1.5;
    body += ICE * lobe(r, vec3(0.0, 0.50, 0.87), 60.0) * 0.12;
    color = mix(color, body, lower);

    // The mouth is a little open in the middle: a soft black lens
    float open = 0.0125 * exp(-pow(width / 0.62, 4.0));
    float gap = away - 0.004 + open * 0.2;
    color *= mix(0.02, 1.0, smoothstep(open * 0.85, open * 0.85 + 0.0065, abs(gap)));
    // Thin warm lines: along the top of the lower lip out to the corners, and fainter along its underside
    float upperLine = bell(away + 0.005 + open, 0.0058) * smoothstep(0.99, 0.90, width);
    color += mix(ORANGE, HOT, 0.62) * upperLine * mix(0.62, 1.0, smoothstep(0.25, 0.60, width));
    float under = -0.004 - 0.098 * pow(max(1.0 - width * width, 0.0), 0.62);
    color = mix(color, color * 0.30, smoothstep(under + 0.040, under + 0.014, away) * lower);
    color += mix(ORANGE, HOT, 0.45) * bell(away - under - 0.011, 0.0042) * smoothstep(0.98, 0.80, width) * mix(0.10, 0.34, smoothstep(0.30, 0.80, width)) * lower;
    // Wet points of light in both corners
    color += vec3(0.10, 0.80, 1.00) * bell(length(vec2(abs(x) - 0.226, (away + 0.010) * 0.9)), 0.0125) * 0.9;
    return color;
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vWorld);

    float facing = max(dot(N, V), 0.0);

    vec3 f = restingFace(vRaw);
    float lips = lipArea(f);
    // The face ends under the jaw. Below it the metal turns liquid.
    float face = smoothstep(-0.006, 0.006, vModel.y - jawline(vModel.x));
    // Past the edge of the face it is the shaded side of the head
    float across = abs(vModel.x);
    float side = smoothstep(0.014, 0.022, across - faceEdge(vModel.y)) * smoothstep(0.02, 0.06, vModel.y);
    // Each pixel only works out what it shows: skin, lips or metal
    vec3 smoothNormal = normalize(vNormalW);
    vec3 skin = vec3(0.0);
    if (face > 0.0) {
      float brow = smoothstep(-0.98, -0.74, f.y);
      side *= 1.0 - brow;
      if (brow < 1.0) skin = satin(smoothNormal, V, vModel, f);
      if (brow > 0.0) skin = mix(skin, forehead(smoothNormal, f), brow);
    }
    if (lips > 0.0) skin = mix(skin, lacquer(smoothNormal, V, f), lips);
    vec3 metal = vec3(0.0);
    if (face < 1.0) {
      metal = torso(smoothNormal, V, vModel);
      if (vModel.y > -0.20) metal += mix(HOT, ICE, 0.25) * engraved(vModel) * 0.95;
      if (vModel.y > -0.14) {
        vec4 spill = spillUnderJaw(vModel);
        metal = mix(metal, spill.rgb, spill.a);
      }
    }
    vec3 color = mix(metal, skin, face);
    color = mix(color, FLANK, side);

    float rim = pow(1.0 - facing, 7.0) * face * (1.0 - lips) * (1.0 - side);
    color += mix(ORANGE, HOT, rim) * rim * 0.22 * smoothstep(0.14, 0.28, across);

    color *= mix(0.03, 1.0, smoothstep(0.12, 0.90, vOpen));
    color *= mix(0.14, 1.0, uLight);
    // Bright areas stay orange instead of bleaching to yellow
    float peak = max(max(color.r, color.g), color.b);
    color /= max(1.0 + peak * 0.10, peak);

    float ground = smoothstep(-0.97, uFadeFrom, vModel.y);
    gl_FragColor = vec4(pow(color, vec3(0.80)), ground);
  }
`;

/* ---------- Visor ---------- */

/** Nearly level, lifting towards the corners like a cat-eye frame. */
const topEdge = (x: number) => 0.088 + 0.052 * (x / VISOR_HALF_WIDTH) ** 2;

/** Lower edge of the lens: a nose arch, two deep lobes, then up to a sharp corner. */
const LOWER: [number, number][] = [[0, -0.090], [0.020, -0.094], [0.038, -0.114], [0.062, -0.172], [0.094, -0.234], [0.134, -0.266], [0.195, -0.276], [0.275, -0.270], [0.322, -0.244], [0.440, -0.074], [VISOR_HALF_WIDTH, 0.112]];
function lowerEdge(x: number) {
  const at = Math.abs(x);
  const i = clamp(LOWER.findIndex(([px]) => px >= at) - 1, 0, LOWER.length - 2);
  const point = (n: number) => LOWER[clamp(n, 0, LOWER.length - 1)];
  const [p0, p1, p2, p3] = [point(i - 1), point(i), point(i + 1), point(i + 2)];
  const t = (at - p1[0]) / (p2[0] - p1[0]);
  const slope = (a: [number, number], b: [number, number]) => ((b[1] - a[1]) / Math.max(1e-4, b[0] - a[0])) * (p2[0] - p1[0]);
  const m1 = i === 0 ? 0 : slope(p0, p2);
  const m2 = slope(p1, p3);
  return (2 * t ** 3 - 3 * t ** 2 + 1) * p1[1] + (t ** 3 - 2 * t ** 2 + t) * m1 + (-2 * t ** 3 + 3 * t ** 2) * p2[1] + (t ** 3 - t ** 2) * m2;
}

/** Wraps a flat point of the visor around the face. */
function wrap(x: number, y: number, lift = 0) {
  const angle = x / VISOR_BEND;
  const radius = VISOR_BEND + lift;
  return new THREE.Vector3(Math.sin(angle) * radius, y, Math.cos(angle) * radius - VISOR_BEND);
}

/** The visor's flat outline, drawn in by `inset` and with its corners rounded. */
function outline(inset: number) {
  const steps = 150;
  const across = (i: number) => lerp(-VISOR_HALF_WIDTH, VISOR_HALF_WIDTH, i / steps);
  const edge = [
    ...Array.from({ length: steps + 1 }, (_, i) => new THREE.Vector2(across(i), topEdge(across(i)))),
    ...Array.from({ length: steps - 1 }, (_, i) => new THREE.Vector2(across(steps - 1 - i), lowerEdge(across(steps - 1 - i)))),
  ];
  const drawnIn = edge
    .map((point, i) => {
      const along = edge[(i + 1) % edge.length].clone().sub(edge[(i + edge.length - 1) % edge.length]).normalize();
      return point.clone().add(new THREE.Vector2(along.y, -along.x).multiplyScalar(inset));
    })
    // Around a sharp corner the drawn-in points cross over. Those sit too close to the edge, so they go.
    .filter((point) => edge.every((other) => other.distanceTo(point) >= inset * 0.96));
  const even = new THREE.CatmullRomCurve3(drawnIn.map(({ x, y }) => new THREE.Vector3(x, y, 0)), true, "centripetal").getSpacedPoints(420).slice(0, -1);
  const reach = 5;
  return even.map((_, i) => {
    const sum = new THREE.Vector2();
    for (let n = -reach; n <= reach; n++) {
      const { x, y } = even[(i + n + even.length) % even.length];
      sum.add(new THREE.Vector2(x, y));
    }
    return sum.divideScalar(reach * 2 + 1);
  });
}

/** Fills an outline with a sheet that follows the bend of the visor. */
function sheetGeometry(shape: THREE.Vector2[], lift: number) {
  const columns = 160;
  const rows = 10;
  const left = Math.min(...shape.map((point) => point.x)) + 0.0005;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let c = 0; c <= columns; c++) {
    const x = lerp(left, -left, c / columns);
    const heights = shape.flatMap((a, i) => {
      const b = shape[(i + 1) % shape.length];
      return (a.x - x) * (b.x - x) <= 0 && a.x !== b.x ? [lerp(a.y, b.y, (x - a.x) / (b.x - a.x))] : [];
    });
    const [low, high] = [Math.min(...heights), Math.max(...heights)];
    for (let r = 0; r <= rows; r++) {
      positions.push(...wrap(x, lerp(low, high, r / rows), lift).toArray());
      uvs.push(c / columns, r / rows);
      if (c < columns && r < rows) {
        const a = c * (rows + 1) + r;
        index.push(a, a + rows + 1, a + 1, a + 1, a + rows + 1, a + rows + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  return geometry;
}

/**
 * How a real arm sits, measured on the head: dead straight from the hinge to the
 * top of the ear, and only there does it bend, to hook down behind it.
 */
const ARM_HINGE = new THREE.Vector3(0.478, 0.075, -0.135);
const ARM_REST = new THREE.Vector3(0.438, 0.04, -0.642);
const ARM_HOOK: [number, number, number][] = [
  [0.433, 0.022, -0.7],
  [0.423, -0.018, -0.743],
  [0.41, -0.087, -0.76],
  [0.395, -0.156, -0.749],
];
const ARM_HEIGHT = 0.05;
const ARM_THICKNESS = 0.023;

function armPath(side: number) {
  const straight = [0, 0.25, 0.5, 0.75, 1].map((t) => ARM_HINGE.clone().lerp(ARM_REST, t));
  const points = [...straight, ...ARM_HOOK.map(([x, y, z]) => new THREE.Vector3(x, y, z))];
  return new THREE.CatmullRomCurve3(points.map(({ x, y, z }) => new THREE.Vector3(x * side, y, z)), false, "centripetal");
}

/** A flat bar with rounded edges, tall at the hinge, slim over the ear, with a soft tip. */
function armGeometry(path: THREE.Curve<THREE.Vector3>) {
  const steps = 64;
  const around = 12;
  const positions: number[] = [];
  const index: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const centre = path.getPointAt(t);
    const along = path.getTangentAt(t);
    const out = new THREE.Vector3().crossVectors(along, up).normalize();
    const high = new THREE.Vector3().crossVectors(out, along).normalize();
    const tip = t > 0.95 ? Math.sqrt(Math.max(0, 1 - ((t - 0.95) / 0.05) ** 2)) : 1;
    const height = (ARM_HEIGHT / 2) * lerp(1, 0.46, smoothstep(t, 0.05, 0.6)) * lerp(1, 1.25, smoothstep(t, 0.8, 0.95)) * tip;
    const thick = (ARM_THICKNESS / 2) * tip;
    for (let a = 0; a < around; a++) {
      const angle = (a / around) * Math.PI * 2;
      // A squared circle, so the sides are flat and the edges round
      const c = Math.sign(Math.cos(angle)) * Math.abs(Math.cos(angle)) ** 0.5;
      const d = Math.sign(Math.sin(angle)) * Math.abs(Math.sin(angle)) ** 0.5;
      const point = centre.clone().addScaledVector(out, c * thick).addScaledVector(high, d * height);
      positions.push(point.x, point.y, point.z);
      if (s === steps) continue;
      const next = (a + 1) % around;
      index.push(s * around + a, s * around + next, (s + 1) * around + a, s * around + next, (s + 1) * around + next, (s + 1) * around + a);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const LENS_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    // Nearly flat colour, like light through coloured film, with faint streaks under the top edge
    vec3 color = mix(vec3(0.96, 0.235, 0.004), vec3(1.0, 0.335, 0.020), vUv.y);
    float streak = smoothstep(0.80, 0.97, vUv.y) * (0.5 + 0.5 * sin(vUv.y * 190.0 + sin(vUv.x * 9.0) * 2.0));
    color = mix(color, vec3(0.62, 0.095, 0.0), streak * 0.42);
    float glint = smoothstep(0.12, 0.0, abs(vUv.x - 0.5 + (vUv.y - 0.5) * 0.22 - sin(uTime * 0.35) * 0.62));
    color += vec3(1.0, 0.62, 0.34) * glint * 0.14;
    gl_FragColor = vec4(color * mix(0.10, 1.0, uLight), 1.0);
  }
`;
/** The arms are lit through, like the neon: a flat pale ribbon, warmer at its edges. */
const FRAME_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  varying vec3 vNormalV;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormalV);
    if (!gl_FrontFacing) n = -n;
    vec3 v = normalize(vView);
    float edge = pow(1.0 - max(dot(n, v), 0.0), 2.2);
    vec3 color = mix(vec3(1.0, 0.60, 0.38), vec3(1.0, 0.34, 0.08), edge);
    gl_FragColor = vec4(pow(color * mix(0.12, 1.0, uLight), vec3(0.80)), 1.0);
  }
`;

function buildVisor(uniforms: Record<string, THREE.IUniform>) {
  const visor = new THREE.Group();
  const outer = outline(0);
  const inner = outline(0.027);
  const lens = new THREE.Mesh(
    sheetGeometry(inner, 0.003),
    new THREE.ShaderMaterial({ vertexShader: GLASS_VERTEX, fragmentShader: LENS_FRAGMENT, uniforms, transparent: true, side: THREE.DoubleSide }),
  );
  const core = new THREE.MeshBasicMaterial({ color: NEON_CORE });
  const halo = new THREE.ShaderMaterial({
    vertexShader: GLASS_VERTEX,
    fragmentShader: HALO_FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const frame = new THREE.ShaderMaterial({ vertexShader: GLASS_VERTEX, fragmentShader: FRAME_FRAGMENT, uniforms, side: THREE.DoubleSide });
  // The dark groove between the two neon lines
  const channel = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(0.36, 0.045, 0.004, THREE.LinearSRGBColorSpace), side: THREE.DoubleSide });
  visor.add(lens);

  /** Closed lines keep one width. Open ones thin out to a point at both ends. */
  const neonTube = (curve: THREE.Curve<THREE.Vector3>, radius: number, sides: number, closed: boolean) => {
    const steps = 480;
    const geometry = new THREE.TubeGeometry(curve, steps, radius, sides, closed);
    if (closed) return geometry;
    const position = geometry.attributes.position;
    const point = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      const t = Math.floor(i / (sides + 1)) / steps;
      const width = smoothstep(Math.min(t, 1 - t), 0, 0.07);
      point.fromBufferAttribute(position, i).lerp(curve.getPointAt(t), 1 - width);
      position.setXYZ(i, point.x, point.y, point.z);
    }
    return geometry;
  };
  const tube = (curve: THREE.Curve<THREE.Vector3>, radius: number, closed: boolean) => {
    visor.add(new THREE.Mesh(neonTube(curve, radius, 8, closed), core));
    const glow = new THREE.Mesh(neonTube(curve, radius * 4, 12, closed), halo);
    glow.renderOrder = 2;
    visor.add(glow);
  };
  visor.add(new THREE.Mesh(sheetGeometry(outer, 0), channel));
  const neon = (shape: THREE.Vector2[], closed: boolean) =>
    new THREE.CatmullRomCurve3(shape.map(({ x, y }) => wrap(x, y, 0.006)), closed, "catmullrom", 0.5);
  tube(neon(inner, true), 0.0058, true);
  // The outer line stops short of the nose on both sides
  const overNose = ({ x, y }: THREE.Vector2) => Math.abs(x) < 0.15 && y < 0.05;
  const from = outer.findIndex((point, i) => !overNose(point) && overNose(outer[(i + outer.length - 1) % outer.length]));
  tube(neon([...outer.slice(from), ...outer.slice(0, from)].filter((point) => !overNose(point)), false), 0.0056, false);

  [-1, 1].forEach((side) => {
    const path = armPath(side);
    const arm = new THREE.Mesh(armGeometry(path), frame);
    visor.add(arm);
  });
  return { visor, core };
}

/* ---------- Scene ---------- */

export async function createFigureScene(canvas: HTMLCanvasElement, still: boolean, signal: AbortSignal): Promise<FigureScene | null> {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const uniforms = { uLight: { value: 0 }, uTime: { value: 0 }, uVisor: { value: new THREE.Vector3() }, uFadeFrom: { value: -0.8 }, uLean: { value: HEAD_LEAN } };
  const loaded = await Promise.all([loadBust(signal), loadHair(uniforms, signal)]).catch(() => null);
  if (!loaded || signal.aborted) {
    renderer.dispose();
    return null;
  }
  const [bust, hair] = loaded;

  const scene = new THREE.Scene();
  const figure = new THREE.Group();
  const chrome = new THREE.ShaderMaterial({ vertexShader: CHROME_VERTEX, fragmentShader: CHROME_FRAGMENT, uniforms, transparent: true });
  const { visor, core } = buildVisor(uniforms);
  // The visor sits on the face, so it leans back by the same angle as the head
  visor.rotation.order = "ZXY";
  visor.rotation.set(-HEAD_TILT, 0, VISOR_ROLL);
  visor.position.copy(EYES).add(new THREE.Vector3(0, Math.sin(HEAD_TILT), Math.cos(HEAD_TILT)).multiplyScalar(VISOR_OFFSET));
  // Hair, visor and ears ride on the head
  const worn = new THREE.Group().add(hair, visor, buildEars(uniforms));
  figure.add(new THREE.Mesh(bust, chrome), worn);
  scene.add(figure);

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.02, 30);
  const target = new THREE.Vector3();
  const size = { width: 1, height: 1 };
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  let lightTarget = still ? 1 : 0;
  let diveTarget = 0;
  let dived = 0;
  let active = true;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let restDistance = 5;
  /** How far the resting figure is lifted, as a share of the screen. Upright screens keep words below it. */
  let lift = 0;
  let slowFrames = 0;
  let pixelRatio = Math.min(window.devicePixelRatio, 1.5);

  function render() {
    const turn = smoothstep(dived, 0, 0.62);
    const push = smoothstep(dived, 0.12, 1);
    // Diving in, the head comes down to look straight at you
    figure.rotation.set(
      turn * HEAD_TILT - pointer.easedY * 0.07 * (1 - turn),
      (pointer.easedX * 0.2 + (still ? 0 : Math.sin(clock * 0.5) * 0.045)) * (1 - turn),
      0,
    );
    const lean = HEAD_LEAN * (1 - turn) - pointer.easedX * 0.03 * (1 - turn);
    uniforms.uLean.value = lean;
    worn.rotation.z = lean;
    worn.position.set(Math.sin(lean) * NECK_PIVOT, NECK_PIVOT * (1 - Math.cos(lean)), 0);
    figure.updateMatrixWorld(true);
    visor.getWorldPosition(uniforms.uVisor.value);

    target.set(0, 0.2, 0).lerp(uniforms.uVisor.value, push);
    camera.position.set(0, lerp(0.02, uniforms.uVisor.value.y, push), lerp(restDistance, uniforms.uVisor.value.z + 0.03, push ** 0.8));
    camera.lookAt(target);
    camera.setViewOffset(size.width, size.height, 0, size.height * lift * (1 - push), size.width, size.height);
    uniforms.uTime.value = clock;
    core.color.setRGB(lerp(0.12, 1, uniforms.uLight.value), lerp(0.1, 0.93, uniforms.uLight.value), lerp(0.09, 0.86, uniforms.uLight.value));
    renderer.render(scene, camera);
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    const gap = Math.max(0, now - last);
    last = now;
    const dt = Math.min(gap / 1000, 1 / 20);
    clock += dt;
    dived = settle(dived, diveTarget, 14, dt);
    uniforms.uLight.value = lightTarget;
    pointer.easedX = settle(pointer.easedX, pointer.x, 3.2, dt);
    pointer.easedY = settle(pointer.easedY, pointer.y, 3.2, dt);
    render();

    // Give up sharpness before smoothness when the machine is busy
    slowFrames = gap > 24 && gap < 200 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
    if (slowFrames > 24 && pixelRatio > 0.6) {
      pixelRatio = Math.max(0.6, pixelRatio - 0.25);
      slowFrames = 0;
      resize();
    }
  }

  function resize() {
    size.width = canvas.clientWidth || 1;
    size.height = canvas.clientHeight || 1;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    // The bust fills the height. On narrow screens it may run off the sides, but the visor never does.
    const halfTan = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
    const isTall = camera.aspect < 1.1;
    restDistance = Math.max((isTall ? 1.75 : 1.13) / halfTan, 0.68 / (halfTan * camera.aspect));
    lift = isTall ? 0.13 : 0.027;
    uniforms.uFadeFrom.value = isTall ? -0.3 : -0.8;
    render();
  }

  function play() {
    cancelAnimationFrame(frame);
    if (!active || still) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
  };

  await renderer.compileAsync(scene, camera);
  if (signal.aborted) {
    renderer.dispose();
    return null;
  }
  uniforms.uLight.value = lightTarget;
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  play();

  return {
    light(amount) {
      lightTarget = amount;
    },
    dive(progress) {
      diveTarget = progress;
      if (!active) dived = progress;
    },
    setActive(next) {
      if (next === active) return;
      active = next;
      play();
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      });
      renderer.dispose();
    },
  };
}

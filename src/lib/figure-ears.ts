import * as THREE from "three";
import { STUDIO_LIGHT } from "./studio-light";

/**
 * Ears for the hero figure. The base model's ears face sideways and lose their shape
 * from the front, so these are modelled for this view: a curved shell with the folds
 * of the ear drawn in light on it.
 *
 * Both the outline and the folds are in ear units: x from the outer rim to the cheek,
 * y from the top down, one unit being about a tenth of the ear's height.
 */

const OUTLINE: [number, number][] = [
  [3.45, 0.62], [2.9, 1.22], [2.0, 1.5], [1.48, 1.85], [1.06, 2.5], [0.88, 3.4], [0.83, 4.6], [0.9, 6.0], [1.08, 7.3], [1.4, 8.4], [1.8, 9.2], [2.3, 9.8], [2.9, 10.0], [3.5, 9.84], [4.0, 9.4],
  [4.36, 8.75], [5.3, 7.9], [6.1, 6.4], [6.3, 4.8], [6.1, 3.0], [5.4, 1.2], [4.4, 0.3],
];
const MIDDLE = new THREE.Vector2(2.9, 5.5);
/** Where the middle of the ear sits on the head, and the size of one ear unit there. */
const SEAT = new THREE.Vector3(0.431, 0.22, -0.2);
const UNIT = 0.0309;
const AROUND = 168;
const RINGS = 22;

/** How far the shell stands forward at a point. The rim leans back, away from the face. */
function depth(x: number, y: number, outward: number) {
  const rim = Math.exp(-(((outward - 0.9) / 0.1) ** 2));
  const bowl = Math.exp(-(((x - 2.6) / 0.95) ** 2 + ((y - 5.6) / 1.8) ** 2));
  return -0.36 * (MIDDLE.x - x) + 0.42 * rim - 0.75 * bowl;
}

function earGeometry(side: number) {
  const outline = new THREE.CatmullRomCurve3(OUTLINE.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal").getSpacedPoints(AROUND).slice(0, -1);
  const positions: number[] = [];
  const places: number[] = [];
  const edges: number[] = [];
  const index: number[] = [];
  // The front of the shell, then its back
  for (const front of [true, false]) {
    const first = positions.length / 3;
    for (let r = 0; r <= RINGS; r++) {
      const outward = r / RINGS;
      for (const point of outline) {
        const x = THREE.MathUtils.lerp(MIDDLE.x, point.x, outward);
        const y = THREE.MathUtils.lerp(MIDDLE.y, point.y, outward);
        const z = front ? depth(x, y, outward) : depth(point.x, point.y, 1) * outward - 1.3 * (1 - outward ** 3);
        positions.push(side * (SEAT.x - (x - MIDDLE.x) * UNIT), SEAT.y - (y - MIDDLE.y) * UNIT, SEAT.z + z * UNIT);
        // The back of the shell has no folds, so it points at an empty spot
        places.push(front ? x : 9, front ? y : 4);
        edges.push(front ? (1 - outward) * Math.hypot(point.x - MIDDLE.x, point.y - MIDDLE.y) : 0);
      }
    }
    const count = outline.length;
    for (let r = 0; r < RINGS; r++) {
      for (let a = 0; a < count; a++) {
        const next = (a + 1) % count;
        const [p, q, s, t] = [first + r * count + a, first + r * count + next, first + (r + 1) * count + a, first + (r + 1) * count + next];
        if (front === side > 0) index.push(p, q, s, q, t, s);
        else index.push(p, s, q, q, s, t);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aPlace", new THREE.Float32BufferAttribute(places, 2));
  geometry.setAttribute("aEdge", new THREE.Float32BufferAttribute(edges, 1));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const FOLDS: { name: string; points: [number, number][] }[] = [
  { name: "antihelix", points: [[2.42, 3.2], [2.02, 4.1], [1.66, 5.1], [1.5, 6.1], [1.64, 6.98], [2.2, 7.46], [3.05, 7.22], [3.66, 6.4]] },
  { name: "crus", points: [[3.1, 3.86], [2.66, 4.28], [2.14, 4.78], [1.78, 5.5], [1.6, 6.2]] },
  { name: "tragus", points: [[3.62, 2.3], [3.58, 2.9], [3.44, 3.6], [3.14, 4.3], [3.02, 4.9], [3.12, 5.5], [3.48, 6.08]] },
  { name: "hood", points: [[1.36, 2.8], [1.66, 2.46], [2.1, 2.42], [2.46, 2.74], [2.84, 3.3], [3.12, 3.74], [3.06, 3.96]] },
  { name: "gutter", points: [[1.14, 6.8], [1.26, 7.56], [1.62, 8.06], [2.08, 8.36], [2.48, 8.46], [2.74, 8.24], [2.86, 7.66]] },
];

/** A function for one fold: the distance to its curve, and how far along the curve that is. */
function foldGlsl({ name, points }: (typeof FOLDS)[number]) {
  const steps = 18;
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getSpacedPoints(steps);
  const list = curve.map(({ x, y }) => `vec2(${x.toFixed(3)}, ${y.toFixed(3)})`).join(", ");
  return `
  const vec2 ${name.toUpperCase()}[${steps + 1}] = vec2[${steps + 1}](${list});
  vec2 ${name}Fold(vec2 p) {
    vec2 best = vec2(100.0, 0.0);
    for (int i = 0; i < ${steps}; i++) {
      vec2 a = ${name.toUpperCase()}[i];
      vec2 along = ${name.toUpperCase()}[i + 1] - a;
      float h = clamp(dot(p - a, along) / dot(along, along), 0.0, 1.0);
      float d = length(p - a - along * h);
      if (d < best.x) best = vec2(d, (float(i) + h) / ${steps}.0);
    }
    return best;
  }`;
}

const VERTEX = /* glsl */ `
  attribute vec2 aPlace;
  attribute float aEdge;
  varying vec2 vPlace;
  varying float vEdge;
  varying float vSide;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPlace = aPlace;
    vEdge = aEdge;
    vSide = sign(position.x);
    vNormalW = mat3(modelMatrix) * normal;
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  uniform float uTime;
  varying vec2 vPlace;
  varying float vEdge;
  varying float vSide;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  ${STUDIO_LIGHT}
  const vec3 POOL = vec3(0.012, 0.400, 0.600);

  ${FOLDS.map(foldGlsl).join("")}
  float stroke(float d, float width) { float soft = max(fwidth(d), 0.02); return smoothstep(width + soft, width - soft * 0.6, d); }
  float bell(float d, float r) { return exp(-(d * d) / (r * r)); }

  void main() {
    vec2 p = vPlace;
    vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 glow = mix(ORANGE, HOT, 0.26);
    vec3 pale = mix(HOT, vec3(1.0, 0.80, 0.64), 0.45);
    // The left ear catches more of the teal, the right one more of the orange
    float cool = vSide < 0.0 ? 1.0 : 0.62;

    vec2 antihelix = antihelixFold(p);
    vec2 crus = crusFold(p);
    vec2 tragus = tragusFold(p);
    vec2 hood = hoodFold(p);
    vec2 gutter = gutterFold(p);

    // Skin in shade, turning teal in front of the ear canal and warm at the top
    vec3 color = vec3(0.003, 0.022, 0.034);
    float flap = smoothstep(-0.10, 0.25, p.x - (3.50 - 0.50 * bell(p.y - 4.95, 1.05))) * smoothstep(7.2, 5.6, p.y) * smoothstep(1.5, 2.6, p.y);
    color = mix(color, POOL * 0.34 * cool + ORANGE * 0.045, flap);
    color += glow * flap * exp(-tragus.x * 2.4) * 0.42;
    float crown = smoothstep(2.9, 1.5, p.y - 0.35 * max(p.x - 2.2, 0.0));
    color += (glow * 0.62 * bell(p.x - 2.35, 0.95) + POOL * 0.22 * cool * smoothstep(2.6, 3.5, p.x)) * crown;

    // The bowl of the ear: deep at the top, a pool of teal light at the bottom
    float bowl = smoothstep(0.05, 0.40, p.x - 1.55 - 0.16 * (6.2 - p.y) * step(p.y, 6.2)) * smoothstep(3.60, 2.7, p.x) * smoothstep(1.95, 1.75, length((p - vec2(2.5, 5.75)) * vec2(1.3, 1.0))) * smoothstep(3.9, 5.2, p.y);
    color = mix(color, vec3(0.002, 0.012, 0.020) + POOL * cool * (0.95 * bell(length((p - vec2(2.10, 6.30)) * vec2(0.9, 0.62)), 0.98) + 0.10), bowl);

    // The hollow under the hood stays black
    float hollow = bell(length((p - vec2(2.00, 3.30)) * vec2(1.0, 0.74)), 0.66);
    color *= 1.0 - 0.94 * clamp(hollow * 1.45, 0.0, 1.0);

    // Outer rim: the band between the edge and the first fold, brighter towards the lobe
    float rimBand = smoothstep(0.62, 0.20, vEdge) * smoothstep(3.0, 2.4, p.x);
    color += glow * rimBand * (0.06 + 0.40 * smoothstep(4.2, 6.6, p.y) * smoothstep(8.8, 7.6, p.y));

    // Lobe: one broad soft fold, then shade down to the edge
    vec2 a = vec2(2.02, 8.86);
    vec2 b = vec2(4.10, 7.40);
    float h = clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
    float cushion = length(p - a - (b - a) * h + vec2(0.0, -0.22 * sin(h * 3.14)));
    color += mix(glow, POOL, 0.16 * cool) * bell(cushion, 0.33) * (0.42 + 0.40 * h) * smoothstep(0.0, 0.2, h + 0.12);

    // The folds themselves: soft body, then one clean line of light
    float body = mix(0.09, 0.30, bell(antihelix.y - 0.24, 0.22));
    color = mix(color, mix(glow, POOL, 0.22 * cool) * 0.66, stroke(antihelix.x, body) * smoothstep(0.0, 0.10, antihelix.y) * 0.85);
    color = mix(color, glow * 0.46, stroke(crus.x, 0.13) * 0.65);
    color = mix(color, pale, stroke(antihelix.x, mix(0.030, 0.095, smoothstep(0.35, 0.80, antihelix.y))) * smoothstep(0.02, 0.25, antihelix.y));
    color = mix(color, mix(glow, pale, 0.45), stroke(tragus.x, 0.028 + 0.055 * bell(tragus.y - 0.35, 0.30)) * smoothstep(1.0, 0.86, tragus.y) * smoothstep(0.0, 0.12, tragus.y));
    color = mix(color, glow * 0.62, stroke(hood.x, 0.024) * 0.80);
    color = mix(color, glow * 0.80, stroke(gutter.x, 0.055) * smoothstep(0.0, 0.25, gutter.y));

    // The edge: thin along the rim, full and pale under the lobe, open where it meets the cheek
    float lobe = smoothstep(7.8, 9.4, p.y);
    float outer = smoothstep(4.42, 4.30, p.x) * smoothstep(0.70, 1.0, p.y);
    float line = stroke(vEdge, mix(0.085, 0.170, lobe)) * outer;
    color = mix(color, mix(mix(glow, pale, 0.30), pale, lobe), line);

    // Where the shell turns edge-on it catches the light
    color += glow * smoothstep(0.20, 0.04, dot(N, V)) * 0.35 * outer;

    color *= mix(0.14, 1.0, uLight);
    float peak = max(max(color.r, color.g), color.b);
    color /= max(1.0 + peak * 0.10, peak);
    gl_FragColor = vec4(pow(color, vec3(0.80)), 1.0);
  }
`;

export function buildEars(uniforms: Record<string, THREE.IUniform>) {
  const material = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms, side: THREE.DoubleSide });
  return new THREE.Group().add(new THREE.Mesh(earGeometry(-1), material), new THREE.Mesh(earGeometry(1), material));
}

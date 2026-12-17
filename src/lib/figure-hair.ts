import * as THREE from "three";

/**
 * Combed-back hair for the hero figure. The file holds only each strand's
 * centre line. Here every strand becomes a thin ribbon with a raised middle, lit
 * the way hair is: highlights run across the strands, not around the head.
 */

const HAIR_URL = "/models/hair.bin";
/** Strand widths are stored as bytes, in 1/1600 of the sculpting unit. */
const WIDTH_SCALE = 0.5761 / 1600;

const VERTEX = /* glsl */ `
  attribute vec3 aAlong;
  attribute vec2 aStrand;
  varying vec3 vNormalW;
  varying vec3 vAlong;
  varying vec3 vWorld;
  varying vec2 vStrand;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = mat3(modelMatrix) * normal;
    vAlong = mat3(modelMatrix) * aAlong;
    vWorld = world.xyz;
    vStrand = aStrand;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  uniform vec3 uVisor;
  varying vec3 vNormalW;
  varying vec3 vAlong;
  varying vec3 vWorld;
  varying vec2 vStrand;

  const vec3 INK    = vec3(0.004, 0.034, 0.048);
  const vec3 TEAL   = vec3(0.020, 0.480, 0.640);
  const vec3 ICE    = vec3(0.560, 0.930, 1.000);
  const vec3 ORANGE = vec3(1.000, 0.270, 0.010);
  const vec3 HOT    = vec3(1.000, 0.620, 0.360);

  // Light on a fibre is brightest where the half-way vector stands square to it
  float sheen(vec3 along, vec3 view, vec3 light, float shift, float tightness) {
    vec3 h = normalize(normalize(light) + view);
    float d = dot(normalize(along + shift * normalize(vNormalW)), h);
    return pow(max(1.0 - d * d, 0.0), tightness);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 T = normalize(vAlong);
    vec3 V = normalize(cameraPosition - vWorld);
    float along = vStrand.x;
    float tone = vStrand.y;
    float shift = (tone - 0.5) * 0.28;

    float above = max(dot(N, normalize(vec3(0.0, 0.75, 0.65))), 0.0);
    float aside = smoothstep(0.18, 0.80, abs(N.x));

    vec3 color = INK * (0.35 + 0.9 * tone);
    color += TEAL * above * (0.16 + 0.55 * tone);
    color += TEAL * sheen(T, V, vec3(0.0, 0.85, 0.55), shift, 22.0) * (0.25 + above) * 1.7 * tone;
    color += ICE * sheen(T, V, vec3(-0.15, 0.80, 0.60), shift + 0.06, 120.0) * (0.2 + above) * 1.15 * tone * tone;

    vec3 wall = vec3(sign(N.x) * 0.92, 0.18, 0.30);
    color += ORANGE * sheen(T, V, wall, shift, 46.0) * aside * (0.06 + 1.9 * tone * tone);
    color += HOT * sheen(T, V, wall, shift - 0.05, 130.0) * aside * 1.1 * tone * tone;

    vec3 toVisor = uVisor - vWorld;
    float reach = length(toVisor);
    color += ORANGE * max(dot(N, toVisor / reach), 0.0) * exp(-reach * 6.0) * 0.9 * (0.15 + tone);

    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    color += mix(ORANGE, HOT, rim) * rim * 0.5 * tone * tone;

    // Here and there one strand catches the light along its whole length
    float bright = smoothstep(0.66, 0.96, tone);
    color += (ORANGE * 0.75 * aside + TEAL * 0.85 * (1.0 - aside)) * bright * (0.35 + 0.65 * above);

    // Roots sit in shadow at the hairline
    color *= mix(0.5, 1.0, smoothstep(0.0, 0.10, along));
    color *= mix(0.14, 1.0, uLight);
    color = color / (1.0 + max(max(color.r, color.g), color.b) * 0.16);
    gl_FragColor = vec4(pow(color, vec3(0.80)), 1.0);
  }
`;

/** Widens each centre line into a ribbon: two edges and a ridge between them. */
function ribbons(data: ArrayBuffer) {
  const view = new DataView(data);
  const count = view.getUint16(0, true);
  const points = view.getUint16(2, true);
  const reach = view.getFloat32(4, true);
  const skull = new THREE.Vector3(0, view.getFloat32(8, true), view.getFloat32(12, true));
  const packed = new Int16Array(data, 16, count * points * 3);
  const meta = new Uint8Array(data, 16 + packed.byteLength, count * 2);

  const total = count * points * 3;
  const position = new Float32Array(total * 3);
  const normal = new Float32Array(total * 3);
  const alongs = new Float32Array(total * 3);
  const strand = new Float32Array(total * 2);
  const index = new Uint32Array(count * (points - 1) * 12);

  const here = new THREE.Vector3();
  const before = new THREE.Vector3();
  const after = new THREE.Vector3();
  const along = new THREE.Vector3();
  const out = new THREE.Vector3();
  const side = new THREE.Vector3();
  const bent = new THREE.Vector3();
  const read = (s: number, p: number, into: THREE.Vector3) => into.fromArray(packed, (s * points + p) * 3).multiplyScalar(reach / 32767);

  let v = 0;
  let i = 0;
  for (let s = 0; s < count; s++) {
    const width = meta[s * 2] * WIDTH_SCALE;
    const tone = meta[s * 2 + 1] / 255;
    for (let p = 0; p < points; p++) {
      read(s, p, here);
      read(s, Math.max(0, p - 1), before);
      read(s, Math.min(points - 1, p + 1), after);
      along.copy(after).sub(before).normalize();
      out.copy(here).sub(skull).normalize();
      side.crossVectors(along, out).normalize();
      out.crossVectors(side, along).normalize();
      const t = p / (points - 1);
      const half = width * Math.min(1, 0.25 + t * 7) * (1 - 0.35 * t);
      for (let edge = -1; edge <= 1; edge++) {
        bent.copy(here).addScaledVector(side, edge * half);
        if (edge === 0) bent.addScaledVector(out, half * 0.55);
        bent.toArray(position, v * 3);
        bent.copy(out).addScaledVector(side, edge * 0.85).normalize().toArray(normal, v * 3);
        along.toArray(alongs, v * 3);
        strand[v * 2] = t;
        strand[v * 2 + 1] = tone;
        v++;
      }
      if (p === points - 1) continue;
      const a = v - 3;
      for (const k of [0, 1]) {
        index.set([a + k, a + k + 1, a + k + 3, a + k + 1, a + k + 4, a + k + 3], i);
        i += 6;
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  geometry.setAttribute("aAlong", new THREE.BufferAttribute(alongs, 3));
  geometry.setAttribute("aStrand", new THREE.BufferAttribute(strand, 2));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  return geometry;
}

export async function loadHair(uniforms: Record<string, THREE.IUniform>, signal: AbortSignal) {
  const response = await fetch(HAIR_URL, { signal });
  if (!response.ok) throw new Error(`Figure hair: ${response.status}`);
  const material = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms, side: THREE.DoubleSide });
  return new THREE.Mesh(ribbons(await response.arrayBuffer()), material);
}

/**
 * The light every chrome object on the home page shares: a teal sky panel, orange
 * walls and a dark floor, in the logo's colours. Needs a uTime uniform.
 */
export const STUDIO_LIGHT = /* glsl */ `
  const vec3 INK    = vec3(0.004, 0.045, 0.062);
  const vec3 TEAL   = vec3(0.020, 0.560, 0.720);
  const vec3 ICE    = vec3(0.560, 0.930, 1.000);
  const vec3 ORANGE = vec3(1.000, 0.270, 0.010);
  const vec3 HOT    = vec3(1.000, 0.620, 0.360);

  float lobe(vec3 d, vec3 to, float tightness) { return pow(max(dot(d, normalize(to)), 0.0), tightness); }

  // Slow marbling, for the poured-metal look of the neck and shoulders
  vec3 pour(vec3 p) {
    vec3 q = p * vec3(8.5, 3.4, 8.5);
    for (int i = 0; i < 4; i++) {
      q += 0.72 * sin(q.yzx * 1.55 + vec3(0.0, 1.7, 3.1) + uTime * 0.10);
    }
    return cos(q);
  }

  // The studio the metal reflects: a teal sky panel, orange walls, dark floor.
  // The poured amount narrows the orange to fine seams, as in the neck and shoulders.
  vec3 studio(vec3 r, float poured) {
    vec3 c = INK * (0.35 + 0.65 * max(r.y, 0.0));
    c += TEAL * lobe(r, vec3(0.0, 0.90, 0.60), 9.0) * 1.10;
    c += ICE * lobe(r, vec3(-0.14, 0.78, 0.66), 60.0) * 0.90;
    c += TEAL * lobe(r, vec3(0.50, -0.25, 0.86), 26.0) * 0.50;
    float side = abs(r.x);
    float glow = smoothstep(0.42, 1.0, side);
    float seam = smoothstep(0.80, 0.87, side) * (1.0 - smoothstep(0.90, 0.97, side));
    c += ORANGE * mix(glow * glow * 1.15, seam * 1.5, poured);
    c += HOT * smoothstep(0.86, 0.90, side) * (1.0 - smoothstep(0.90, 0.94, side)) * mix(0.25, 0.8, poured);
    c += ORANGE * lobe(r, vec3(0.0, -1.0, 0.30), 12.0) * 0.34;
    return c;
  }
`;

export const GLASS_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalMatrix * normal;
    vView = -view.xyz;
    gl_Position = projectionMatrix * view;
  }
`;

/** The pale heart of every neon line. */
export const NEON_CORE = 0xfff1e6;

/** A tube that is hottest along its middle and fades out at its edges, like glowing gas. */
export const HALO_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uLight;
  varying vec3 vNormalV;
  varying vec3 vView;
  void main() {
    float middle = max(dot(normalize(vNormalV), normalize(vView)), 0.0);
    gl_FragColor = vec4(vec3(1.0, 0.34, 0.03), pow(middle, 2.4) * 0.42 * uLight);
  }
`;

import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLASS_VERTEX, HALO_FRAGMENT, NEON_CORE, STUDIO_LIGHT } from "./studio-light";

/**
 * Three chrome objects for the three ways people search: a magnifier, a map pin and
 * a speech bubble. Each one holds a piece of the same orange glass as the visor in
 * the hero, and the scene opens with the camera right up against the first.
 */

export type SearchScene = {
  /** Moves to a moment of the story. Moments are listed in STORY. */
  seek: (time: number) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
};

/** When each thing happens, in screens of scrolling from the start of the section. */
export const STORY = {
  google: { enter: [0.34, 1.08], leave: [1.6, 2.2] },
  maps: { enter: [1.6, 2.3], leave: [2.9, 3.5] },
  ai: { enter: [2.9, 3.56], leave: [4.16, 4.8] },
  together: { enter: [4.2, 4.86], leave: [5.5, 5.5] },
  length: 5.5,
} as const;

const CAMERA_FOV = 24;
const HALF_TAN = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
/** How close the camera starts to the magnifier's glass. */
const AGAINST_GLASS = 1.5;
const FLOOR_TILT = 0.46;
const { lerp, smoothstep, smootherstep } = THREE.MathUtils;

/* ---------- Materials ---------- */

const CHROME_VERTEX = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vModel;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vWorld = world.xyz;
    vModel = position;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const CHROME_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vModel;
  ${STUDIO_LIGHT}
  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(normalize(vNormalW) + pour(vModel * 0.62) * 0.20);
    vec3 R = reflect(-V, N);
    vec3 color = studio(R, 0.30) * 1.15 + vec3(0.004, 0.030, 0.042);
    color += TEAL * pow(max(N.y * 0.7 + N.z * 0.3, 0.0), 3.0) * 0.30;
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.2);
    color += mix(ORANGE, HOT, rim) * rim * 0.95 * smoothstep(-0.5, 0.6, abs(N.x) - N.y * 0.5);
    float peak = max(max(color.r, color.g), color.b);
    color /= max(1.0 + peak * 0.10, peak);
    gl_FragColor = vec4(pow(color, vec3(0.80)), 1.0);
  }
`;

/** Light through orange film, with one slow glint. */
const PANE_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec3 color = mix(vec3(0.96, 0.255, 0.004), vec3(1.0, 0.375, 0.030), vUv.y);
    float glint = smoothstep(0.16, 0.0, abs(vUv.x - 0.5 + (vUv.y - 0.5) * 0.35 - sin(uTime * 0.4) * 0.8));
    gl_FragColor = vec4(color + vec3(1.0, 0.62, 0.34) * glint * 0.12, 1.0);
  }
`;

/** A street map drawn in light. One orange route finds its way to the pin, and rings spread from it. */
const MAP_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uShown;
  uniform float uRoute;
  uniform vec3 uWords;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float line(float d, float width) {
    float soft = fwidth(d) * 1.2;
    return 1.0 - smoothstep(width, width + soft, d);
  }
  // Distance to one leg of the route, as far as the route has been drawn
  float leg(vec2 p, vec2 a, vec2 b, float before) {
    float size = length(b - a);
    float drawn = clamp(uRoute * 9.0 - before, 0.0, size);
    if (drawn <= 0.0) return 100.0;
    vec2 along = (b - a) / size;
    return length(p - a - along * clamp(dot(p - a, along), 0.0, drawn));
  }

  void main() {
    vec2 flat_ = (vUv - 0.5) * 2.0;
    float out_ = length(flat_);
    if (out_ > 1.0) discard;
    vec2 p = mat2(0.82, 0.57, -0.57, 0.82) * flat_ * 7.6;

    vec2 cell = floor(p);
    vec2 near = abs(fract(p + 0.5) - 0.5);
    // Some side streets are missing, so blocks come in different sizes
    float skipX = step(0.30, hash(vec2(floor(p.x + 0.5), cell.y) + 3.0));
    float skipY = step(0.30, hash(vec2(cell.x, floor(p.y + 0.5)) + 17.0));
    float mainX = step(abs(mod(floor(p.x + 0.5), 4.0)), 0.5);
    float mainY = step(abs(mod(floor(p.y + 0.5), 4.0)), 0.5);
    float streets = max(line(near.x, 0.018 + 0.026 * mainX) * max(skipX, mainX), line(near.y, 0.018 + 0.026 * mainY) * max(skipY, mainY));
    float avenue = line(abs(p.y * 0.8 + p.x * 0.6 + 3.1), 0.05);
    float river = abs(p.x * 0.45 - p.y - 4.4 + sin(p.x * 0.8) * 0.5);

    vec3 color = vec3(0.004, 0.055, 0.076) * (0.45 + 0.75 * hash(cell + 41.0));
    color += vec3(0.020, 0.420, 0.560) * max(streets, avenue) * 0.72;
    color = mix(color, vec3(0.010, 0.250, 0.350), line(river, 0.42));

    float route = min(min(leg(p, vec2(-6.0, 2.0), vec2(-3.0, 2.0), 0.0), leg(p, vec2(-3.0, 2.0), vec2(-3.0, -1.0), 3.0)),
      min(leg(p, vec2(-3.0, -1.0), vec2(0.0, -1.0), 6.0), leg(p, vec2(0.0, -1.0), vec2(0.0, 0.0), 8.0)));
    color += vec3(1.0, 0.27, 0.01) * exp(-route * 4.2) * 0.75;
    color = mix(color, vec3(1.0, 0.66, 0.42), line(route, 0.07));

    float landed = smoothstep(0.86, 1.0, uRoute);
    float ring = fract(uTime * 0.28);
    float spread = length(p);
    color += vec3(1.0, 0.30, 0.02) * line(abs(spread - ring * 3.4), 0.045) * (1.0 - ring) * landed;
    color += vec3(1.0, 0.27, 0.01) * exp(-spread * 1.5) * 0.75 * landed;

    // The streets go dark where the words stand
    float fade = smoothstep(1.0, 0.35, out_) * smoothstep(uWords.z * 0.55, uWords.z, length(flat_ - uWords.xy)) * uShown;
    gl_FragColor = vec4(pow(color, vec3(0.80)) * fade, fade);
  }
`;

/* ---------- Objects ---------- */

type Materials = { chrome: THREE.Material; pane: THREE.Material; core: THREE.Material; halo: THREE.Material };

const flatCurve = (points: THREE.Vector2[], z: number) => new THREE.CatmullRomCurve3(points.map(({ x, y }) => new THREE.Vector3(x, y, z)), true, "centripetal");

/** A glowing line around a closed outline. */
function neon(points: THREE.Vector2[], z: number, radius: number, { core, halo }: Materials) {
  const curve = flatCurve(points, z);
  const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, 260, radius * 4.2, 10, true), halo);
  glow.renderOrder = 2;
  return new THREE.Group().add(new THREE.Mesh(new THREE.TubeGeometry(curve, 260, radius, 8, true), core), glow);
}

/** A flat sheet of orange glass, with uvs that run 0 to 1 across it. */
function pane(shape: THREE.Shape, z: number, material: THREE.Material) {
  const geometry = new THREE.ShapeGeometry(shape, 48);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox!;
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) - min.x) / (max.x - min.x), (position.getY(i) - min.y) / (max.y - min.y));
  }
  geometry.translate(0, 0, z);
  return new THREE.Mesh(geometry, material);
}

const circle = (radius: number, x = 0, y = 0) => new THREE.Shape().absarc(x, y, radius, 0, Math.PI * 2, false);

/** A solid with fat rounded edges, centred on its own depth. */
function solid(shape: THREE.Shape, depth: number, round: number, material: THREE.Material) {
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: round, bevelSize: round, bevelOffset: -round, bevelSegments: 10, curveSegments: 64 });
  geometry.translate(0, 0, -depth / 2);
  // Extruded faces do not share corners, which would show as facets in the metal
  geometry.deleteAttribute("normal");
  geometry.deleteAttribute("uv");
  const smooth = mergeVertices(geometry, 1e-4);
  smooth.computeVertexNormals();
  geometry.dispose();
  return new THREE.Mesh(smooth, material);
}

function buildMagnifier(materials: Materials) {
  const RADIUS = 0.5;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(RADIUS + 0.055, 0.082, 32, 128), materials.chrome);
  const handle = new THREE.Mesh(
    new THREE.LatheGeometry(
      [[0, -0.86], [0.05, -0.855], [0.088, -0.82], [0.1, -0.76], [0.094, -0.4], [0.078, -0.16], [0.094, -0.14], [0.094, -0.08], [0.052, -0.06], [0.048, 0.06]].map(([x, y]) => new THREE.Vector2(x, y)),
      64,
    ),
    materials.chrome,
  );
  const reach = RADIUS + 0.14;
  const angle = -Math.PI / 4;
  handle.position.set(Math.cos(angle) * reach, Math.sin(angle) * reach, 0);
  handle.rotation.z = angle + Math.PI / 2;
  return new THREE.Group().add(ring, handle, pane(circle(RADIUS), 0, materials.pane), neon(circle(RADIUS - 0.055).getPoints(90).slice(0, -1), 0.03, 0.0085, materials));
}

function buildPin(materials: Materials) {
  // A drop: a large circle and a small one, joined by straight sides
  const radius = 0.43;
  const head = 1.1;
  const point = 0.118;
  const lean = Math.asin((radius - point) / (head - point));
  const shape = new THREE.Shape();
  shape.absarc(0, head, radius, -lean, Math.PI + lean, false);
  shape.absarc(0, point, point, Math.PI + lean, Math.PI * 2 - lean, false);
  shape.closePath();
  const front = 0.172;
  return new THREE.Group().add(
    solid(shape, 0.12, 0.11, materials.chrome),
    pane(circle(0.215, 0, head), front, materials.pane),
    neon(circle(0.228, 0, head).getPoints(70).slice(0, -1), front, 0.0085, materials),
  );
}

function roundedBox(width: number, height: number, radius: number) {
  const [w, h] = [width / 2, height / 2];
  const shape = new THREE.Shape();
  shape.absarc(w - radius, h - radius, radius, 0, Math.PI / 2, false);
  shape.absarc(-w + radius, h - radius, radius, Math.PI / 2, Math.PI, false);
  shape.absarc(-w + radius, -h + radius, radius, Math.PI, Math.PI * 1.5, false);
  shape.absarc(w - radius, -h + radius, radius, Math.PI * 1.5, Math.PI * 2, false);
  shape.closePath();
  return shape;
}

/** A four-pointed star, the same one that twinkles in the hero. */
function spark(size: number) {
  const shape = new THREE.Shape().moveTo(0, size);
  for (let i = 1; i <= 4; i++) {
    const at = Math.PI / 2 - (i * Math.PI) / 2;
    const between = at + Math.PI / 4;
    shape.quadraticCurveTo(Math.cos(between) * size * 0.16, Math.sin(between) * size * 0.16, Math.cos(at) * size, Math.sin(at) * size);
  }
  return shape;
}

function buildBubble(materials: Materials) {
  const [width, height, radius] = [1.5, 1.04, 0.32];
  const [w, h] = [width / 2, height / 2];
  const shape = new THREE.Shape();
  shape.absarc(w - radius, h - radius, radius, 0, Math.PI / 2, false);
  shape.absarc(-w + radius, h - radius, radius, Math.PI / 2, Math.PI, false);
  // The left side runs straight down into the tail
  const tail = 0.118;
  shape.absarc(-w + tail, -h - 0.16, tail, Math.PI, Math.PI * 1.5 + 0.75, false);
  shape.quadraticCurveTo(-w + 0.38, -h, -w + 0.6, -h);
  shape.absarc(w - radius, -h + radius, radius, Math.PI * 1.5, Math.PI * 2, false);
  shape.closePath();

  const front = 0.175;
  const inner = roundedBox(width - 0.3, height - 0.3, 0.2);
  const ink = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(0.008, 0.085, 0.112, THREE.LinearSRGBColorSpace) });
  const sparks = [[0, 0, 0.27], [0.36, 0.17, 0.11], [-0.34, -0.15, 0.085]].map(([x, y, size]) => {
    const star = new THREE.Mesh(new THREE.ShapeGeometry(spark(size), 20), ink);
    star.position.set(x, y, front + 0.012);
    return star;
  });
  const bubble = new THREE.Group().add(
    solid(shape, 0.12, 0.11, materials.chrome),
    pane(inner, front, materials.pane),
    neon(roundedBox(width - 0.275, height - 0.275, 0.212).getSpacedPoints(160).slice(0, -1), front, 0.0085, materials),
    ...sparks,
  );
  return { bubble, sparks };
}

/* ---------- Scene ---------- */

export async function createSearchScene(canvas: HTMLCanvasElement, signal: AbortSignal): Promise<SearchScene | null> {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const uniforms = { uTime: { value: 0 }, uLight: { value: 1 }, uShown: { value: 0 }, uRoute: { value: 0 }, uWords: { value: new THREE.Vector3() } };
  const materials: Materials = {
    chrome: new THREE.ShaderMaterial({ vertexShader: CHROME_VERTEX, fragmentShader: CHROME_FRAGMENT, uniforms }),
    pane: new THREE.ShaderMaterial({ vertexShader: GLASS_VERTEX, fragmentShader: PANE_FRAGMENT, uniforms, side: THREE.DoubleSide }),
    core: new THREE.MeshBasicMaterial({ color: NEON_CORE }),
    halo: new THREE.ShaderMaterial({ vertexShader: GLASS_VERTEX, fragmentShader: HALO_FRAGMENT, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  };

  const scene = new THREE.Scene();
  const magnifier = buildMagnifier(materials);
  const pin = buildPin(materials);
  const { bubble, sparks } = buildBubble(materials);
  const map = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 4.6),
    new THREE.ShaderMaterial({ vertexShader: GLASS_VERTEX, fragmentShader: MAP_FRAGMENT, uniforms, transparent: true, premultipliedAlpha: true, depthWrite: false }),
  );
  map.renderOrder = -1;
  scene.add(map, magnifier, pin, bubble);

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.05, 40);
  const size = { width: 1, height: 1 };
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  let distance = 5;
  let isTall = false;
  let target = 0;
  let time = 0;
  let clock = 0;
  let active = false;
  let frame = 0;
  let last = 0;
  let slowFrames = 0;
  let pixelRatio = Math.min(window.devicePixelRatio, 1.5);

  const during = ([from, to]: readonly [number, number]) => smootherstep(time, from, to);

  /** Places every object for the current moment. */
  function pose() {
    const [googleIn, googleOut] = [during(STORY.google.enter), during(STORY.google.leave)];
    const [mapsIn, mapsOut] = [during(STORY.maps.enter), during(STORY.maps.leave)];
    const aiIn = during(STORY.ai.enter);
    const together = during(STORY.together.enter);
    const swayX = pointer.easedX * 0.22 + Math.sin(clock * 0.55) * 0.07;
    const swayY = -pointer.easedY * 0.12 + Math.sin(clock * 0.7) * 0.03;
    const float = Math.sin(clock * 0.9) * 0.018;
    // In the last picture the three stand side by side
    const gap = isTall ? 0.62 : 1.16;
    const small = isTall ? 0.46 : 0.72;
    const row = isTall ? -0.42 : -0.34;
    // The bubble makes room for the words on its left
    const aside = isTall ? 0 : 0.34;
    const left = isTall ? -0.2 : -0.12;

    magnifier.visible = googleOut < 1 || together > 0;
    if (together > 0) {
      magnifier.position.set(lerp(-3.4, -gap, together), row + 0.1 * small + float, 0);
      magnifier.rotation.set(swayY, lerp(-1.6, 0.34, together) + swayX, 0);
      magnifier.scale.setScalar(small);
    } else {
      // Pulling back at an even pace on screen means moving evenly in one over the distance
      const away = 1 / lerp(1 / AGAINST_GLASS, 1 / distance, googleIn);
      const calm = googleIn * googleIn;
      magnifier.position.set(lerp(0, left, calm) - googleOut * 1.1, lerp(0, 0.16, calm) + googleOut * 2.3 + float * calm, distance - away + googleOut * 0.6);
      magnifier.rotation.set((swayY + 0.04) * calm - googleOut * 0.7, (swayX - 0.3) * calm + Math.sin(googleIn * Math.PI) * 0.5 + googleOut * 1.3, googleOut * 0.5);
      magnifier.scale.setScalar(lerp(1, isTall ? 1 : 1.16, calm));
    }

    const ground = -0.74;
    uniforms.uShown.value = smoothstep(mapsIn, 0.1, 0.7) * (1 - smoothstep(mapsOut, 0, 0.7));
    uniforms.uRoute.value = smoothstep(time, STORY.maps.enter[0] + 0.25, STORY.maps.enter[1] + 0.12);
    map.visible = uniforms.uShown.value > 0;
    map.position.set(0, ground - (1 - mapsIn) * 0.5 - mapsOut * 0.7, 0);
    map.rotation.set(-Math.PI / 2 + FLOOR_TILT, 0, swayX * 0.5 + lerp(0.5, 0, mapsIn) - mapsOut * 0.4);
    pin.visible = (mapsIn > 0 && mapsOut < 1) || together > 0;
    if (together > 0) {
      pin.position.set(0, row - 0.72 * small + (1 - together) * 2.6 + float, 0);
      pin.rotation.set(swayY, swayX, 0);
      pin.scale.setScalar(small);
    } else {
      // It falls onto its spot, then hovers a finger above it
      const fall = 1 - smoothstep(mapsIn, 0.25, 0.95);
      pin.position.set(0, ground + 0.05 + fall * fall * 3 + mapsOut * 2.8 + float, 0);
      pin.rotation.set(swayY + 0.06, swayX + fall * 2.2 - mapsOut * 1.4, 0);
      pin.scale.setScalar(1.08);
    }

    bubble.visible = aiIn > 0;
    bubble.position.set(lerp(aside, gap, together), lerp(lerp(-2.1, 0.1, aiIn), row + 0.08 * small, together) + float, 0);
    bubble.rotation.set(swayY + (1 - aiIn) * 0.9, lerp(lerp(1.2, 0.24, aiIn), -0.34, together) + swayX, (1 - aiIn) * -0.4);
    bubble.scale.setScalar(lerp(1.1, small * 0.82, together));
    sparks.forEach((star, i) => star.scale.setScalar(0.9 + 0.16 * Math.sin(clock * 1.7 + i * 2.1)));
  }

  function render() {
    pose();
    uniforms.uTime.value = clock;
    renderer.render(scene, camera);
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    const gap = Math.max(0, now - last);
    last = now;
    const dt = Math.min(gap / 1000, 1 / 20);
    const ease = (speed: number) => 1 - Math.exp(-speed * dt);
    clock += dt;
    time += (target - time) * ease(14);
    pointer.easedX += (pointer.x - pointer.easedX) * ease(3.2);
    pointer.easedY += (pointer.y - pointer.easedY) * ease(3.2);
    render();

    // Give up sharpness before smoothness when the machine is busy
    slowFrames = gap > 24 && gap < 200 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
    if (slowFrames > 24 && pixelRatio > 0.75) {
      pixelRatio = Math.max(0.75, pixelRatio - 0.25);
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
    isTall = camera.aspect < 1.1;
    if (isTall) uniforms.uWords.value.set(0, -1, 1.05);
    else uniforms.uWords.value.set(0.56, -0.22, 0.7);
    distance = Math.max((isTall ? 1.5 : 1.16) / HALF_TAN, 1.02 / (HALF_TAN * camera.aspect));
    camera.position.set(0, 0, distance);
    // Upright screens keep words below the object
    camera.setViewOffset(size.width, size.height, 0, size.height * (isTall ? 0.1 : 0), size.width, size.height);
    render();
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
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  resize();

  return {
    seek(next) {
      target = next;
      if (!active) time = next;
    },
    setActive(next) {
      if (next === active) return;
      active = next;
      cancelAnimationFrame(frame);
      if (!active) return;
      time = target;
      last = performance.now();
      frame = requestAnimationFrame(loop);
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

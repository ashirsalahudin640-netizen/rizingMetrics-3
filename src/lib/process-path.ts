/**
 * The line behind "how we work". One stroke crosses four equal panels:
 * a tangle, the few peaks that matter, steady steps, then a climb.
 */
export const PANEL_WIDTH = 1000;
export const PATH_HEIGHT = 620;

type Point = { x: number; y: number };

const BASE = 400;
const smooth = (t: number) => t * t * (3 - 2 * t);
const bump = (t: number, centre: number, width: number) => Math.exp(-(((t - centre) / width) ** 2));

/** `t` runs from 0 to 4, one unit per panel. */
function pointAt(t: number): Point {
  const x = t * PANEL_WIDTH;
  if (t < 1) {
    const calm = t < 0.12 ? smooth(t / 0.12) : 1 - smooth((t - 0.12) / 0.88);
    const turn = t * Math.PI * 15;
    return {
      x: x + 170 * (1 - t) + Math.sin(turn) * 210 * calm,
      y: BASE - 20 * calm + Math.cos(turn * 0.83) * 170 * calm - Math.sin(turn * 0.31) * 60 * calm,
    };
  }
  if (t < 2) {
    const peaks = 190 * bump(t, 1.24, 0.07) + 300 * bump(t, 1.5, 0.08) + 235 * bump(t, 1.76, 0.07);
    return { x, y: BASE - peaks };
  }
  if (t < 3) {
    const steps = (t - 2) * 4;
    const level = Math.floor(steps) + smooth(Math.min(1, (steps % 1) * 2.4));
    return { x, y: BASE + 110 * smooth(Math.min(1, (t - 2) * 5)) - level * 45 };
  }
  const k = t - 3;
  return { x, y: BASE - 70 - 290 * k ** 1.5 + Math.sin(k * Math.PI * 5) * 34 * (1 - k) };
}

export function buildProcessLine(panels: number) {
  const end = panels - 0.08;
  const count = 700;
  const points = Array.from({ length: count + 1 }, (_, i) => pointAt((i / count) * end));
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  const total = lengths[count];
  const d = points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

  /** How much of the stroke is drawn, and where its tip sits, at `progress` (0 to 1) across the panels. */
  const tipAt = (progress: number) => {
    const at = Math.min(1, Math.max(0, progress)) * count;
    const i = Math.min(count - 1, Math.floor(at));
    const mix = at - i;
    const lerp = (a: number, b: number) => a + (b - a) * mix;
    return {
      drawn: lerp(lengths[i], lengths[i + 1]) / total,
      x: lerp(points[i].x, points[i + 1].x),
      y: lerp(points[i].y, points[i + 1].y),
    };
  };
  return { d, tipAt };
}

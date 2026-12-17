"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { AUDIT_URL } from "@/lib/content";
import type { FigureScene } from "@/lib/figure-scene";
import { entranceDelay, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const WORDMARK = "RIZING";

/** Four-pointed stars: position in percent of the hero, size in pixels, and when each one twinkles. */
const STARS = [
  { x: 6.8, y: 11.7, size: 29, delay: 0.4 },
  { x: 72.6, y: 9.5, size: 29, delay: 2.1 },
  { x: 77.9, y: 31.5, size: 19, delay: 3.4 },
  { x: 11.3, y: 47.1, size: 31, delay: 1.2 },
  { x: 91.5, y: 44.1, size: 13, delay: 4.2 },
  { x: 29.4, y: 61.2, size: 23, delay: 2.8 },
  { x: 94.8, y: 82.6, size: 29, delay: 0.9 },
];

/** Neon rarely starts cleanly: brightness at each moment of switching on. */
const IGNITION = [
  { to: 0.75, duration: 0.06 },
  { to: 0.1, duration: 0.09 },
  { to: 0.9, duration: 0.05 },
  { to: 0.35, duration: 0.16 },
  { to: 1, duration: 0.5 },
];

/**
 * A chrome figure in front of the name. Scrolling tips the head down to meet
 * your eyes, then takes you through the glowing visor and out into the next scene.
 */
export default function FigureHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const figure = useRef<FigureScene | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    const still = !window.matchMedia(MOTION_OK).matches;
    const hero = root.current!;
    let ignition: gsap.core.Timeline | undefined;

    const start = async () => {
      const { createFigureScene } = await import("@/lib/figure-scene");
      const scene = await createFigureScene(canvas.current!, still, abort.signal);
      if (abort.signal.aborted) {
        scene?.dispose();
        return;
      }
      hero.dataset.figure = scene ? "ready" : "missing";
      if (!scene) return;
      figure.current = scene;
      if (still) return;
      const neon = { level: 0 };
      ignition = gsap.timeline({ delay: entranceDelay() + 0.25, onUpdate: () => scene.light(neon.level) });
      IGNITION.forEach(({ to, duration }) => ignition!.to(neon, { level: to, duration, ease: "none" }));
    };
    start();

    return () => {
      abort.abort();
      ignition?.kill();
      figure.current?.dispose();
      figure.current = null;
    };
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => figure.current?.setActive(self.isActive),
      });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const letters = gsap.utils.toArray<HTMLElement>(".figure-letter");
        const middle = (letters.length - 1) / 2;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => figure.current?.dive(Math.min(1, self.progress / 0.82)),
            },
          })
          .to(".figure-aside", { autoAlpha: 0, y: -40, duration: 0.2 }, 0)
          .to(letters, { xPercent: (i) => (i - middle) * 58, opacity: 0, duration: 0.5 }, 0.06)
          .to(".figure-stars", { scale: 1.5, opacity: 0, duration: 0.45 }, 0.1)
          .fromTo(".figure-flood", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.66)
          // The whole stage dissolves, and the next scene was behind it all along
          .to(".figure-stage", { autoAlpha: 0, duration: 0.17 }, 0.8)
          .to({}, { duration: 0.03 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="figure-hero">
      <div className="figure-stage">
        <div className="figure-glow" aria-hidden="true" />
        <div className="figure-stars" aria-hidden="true">
          {STARS.map(({ x, y, size, delay }) => (
            <svg key={`${x}-${y}`} viewBox="0 0 24 24" style={{ left: `${x}%`, top: `${y}%`, width: size, "--delay": `${delay}s` } as CSSProperties}>
              <path d="M12 0c.1 11.2.9 11.9 12 12-11.1.1-11.9.8-12 12-.1-11.2-.9-11.9-12-12 11.1-.1 11.9-.8 12-12Z" />
            </svg>
          ))}
        </div>

        <p className="figure-wordmark" aria-hidden="true">
          {[...WORDMARK].map((letter, i) => (
            <span key={i} className="figure-letter" style={{ "--order": i } as CSSProperties}><span>{letter}</span></span>
          ))}
        </p>
        <div className="figure-still" aria-hidden="true" />
        <canvas ref={canvas} className="figure-canvas" aria-hidden="true" />

        <h1 className="figure-headline figure-aside">Rise on Google and in AI answers.</h1>
        <p className="figure-note figure-aside">AI visibility does not replace SEO. One strategy carries both.</p>
        <div className="figure-actions figure-aside">
          <a className="line-button" href={AUDIT_URL} target="_blank" rel="noopener noreferrer">
            <span>Run the free AI audit</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
          </a>
          <a className="figure-call" href="#contact">Book a 15-minute call</a>
        </div>
        <div className="figure-card figure-aside">
          <p>A Maryland SEO agency for search, maps and AI answers.</p>
        </div>

        <div className="figure-flood" aria-hidden="true" />
      </div>
    </section>
  );
}

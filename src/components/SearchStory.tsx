"use client";
import Link from "next/link";
import { useEffect, useRef, type FocusEvent } from "react";
import { searches } from "@/lib/content";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { SearchScene } from "@/lib/search-scene";

/** One per entry in `searches`. Times are in screens of scrolling and match STORY in lib/search-scene. */
const CHAPTERS = [
  { name: "google", word: "GOOGLE", enter: 0.86, leave: 1.56 },
  { name: "maps", word: "MAPS", enter: 2.04, leave: 2.86 },
  { name: "ai", word: "AI", enter: 3.32, leave: 4.12 },
  { name: "together", word: "", enter: 4.5, leave: null },
];
const LENGTH = 5.5;

/**
 * How people search. The camera backs out of the hero's orange glass and finds it
 * was the lens of a magnifier. Then a pin lands on the map, and an AI answers.
 */
export default function SearchStory() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SearchScene | null>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    const abort = new AbortController();
    // The hero loads first
    const wait = window.setTimeout(async () => {
      const { createSearchScene } = await import("@/lib/search-scene");
      const created = await createSearchScene(canvas.current!, abort.signal);
      if (abort.signal.aborted) return created?.dispose();
      if (!created) return;
      scene.current = created;
      root.current!.dataset.scene = "ready";
      created.seek((trigger.current?.progress ?? 0) * LENGTH);
      created.setActive(trigger.current?.isActive ?? false);
    }, 2200);
    return () => {
      window.clearTimeout(wait);
      abort.abort();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const timeline = gsap.timeline({ defaults: { ease: "none" } });
        CHAPTERS.forEach(({ name, enter, leave }) => {
          const chapter = root.current!.querySelector<HTMLElement>(`[data-chapter="${name}"]`)!;
          const letters = [...chapter.querySelectorAll(".story-letter")];
          const lines = [...chapter.querySelector(".story-copy")!.children];
          const middle = (letters.length - 1) / 2;
          if (letters.length) {
            timeline.fromTo(letters, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, ease: "power2.out", stagger: 0.14 / letters.length }, enter - 0.24);
          }
          timeline.fromTo(lines, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power2.out", stagger: 0.05 }, enter);
          timeline.set(chapter, { pointerEvents: "auto" }, enter + 0.1);
          if (leave === null) return;
          timeline.set(chapter, { pointerEvents: "none" }, leave + 0.08);
          timeline.to(lines, { y: -44, opacity: 0, duration: 0.2, ease: "power1.in", stagger: 0.025 }, leave);
          timeline.to(letters, { xPercent: (i) => (i - middle) * 60, opacity: 0, duration: 0.36, ease: "power1.in" }, leave);
        });
        timeline.to({}, { duration: Math.max(0.001, LENGTH - timeline.duration()) });

        trigger.current = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          animation: timeline,
          onUpdate: (self) => scene.current?.seek(self.progress * LENGTH),
        });
        const inView = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          onToggle: (self) => scene.current?.setActive(self.isActive),
        });
        return () => {
          trigger.current = null;
          inView.kill();
        };
      });
    },
    { scope: root },
  );

  /** Tabbing to a link scrolls to the moment its chapter is on screen. */
  const showChapter = (event: FocusEvent, i: number) => {
    if (!trigger.current || !event.target.matches(":focus-visible")) return;
    const { start, end } = trigger.current;
    window.scrollTo({ top: start + ((CHAPTERS[i].enter + 0.42) / LENGTH) * (end - start), behavior: "instant" });
  };

  return (
    <section ref={root} className="story">
      <div className="story-stage">
        {searches.map((search, i) => {
          const { name, word } = CHAPTERS[i];
          return (
            <div key={name} className="story-chapter" data-chapter={name} onFocus={(event) => showChapter(event, i)}>
              {word && (
                <p className="story-word" aria-hidden="true">
                  {[...word].map((letter, n) => <span key={n} className="story-letter">{letter}</span>)}
                </p>
              )}
              <div className="story-copy">
                <h2 className="story-title">{search.title}</h2>
                <p>{search.body}</p>
                {search.link && (
                  <Link className="line-button" href={search.link.href}>
                    <span>{search.link.label}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
        <canvas ref={canvas} className="story-canvas" aria-hidden="true" />
      </div>
    </section>
  );
}

"use client";
import { useRef } from "react";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** The hero opens on the first half of the name. The page ends on the second. */
const WORD = "METRICS";

/**
 * The end of the name across the full page width, in the grey of the hero's
 * wordmark. Letters near the pointer light up in orange.
 */
export default function FooterName() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const letters = gsap.utils.toArray<HTMLElement>(".footer-letter");
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(letters, {
          yPercent: 100,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
        });
      });
      mm.add(FINE_POINTER, () => {
        const light = (index: number) =>
          letters.forEach((letter, i) => {
            const near = index < -0.5 ? 0 : Math.max(0, 1 - Math.abs(i - index) / 1.6);
            letter.style.setProperty("--lit", near.toFixed(2));
          });
        const onMove = (event: PointerEvent) => {
          const box = ref.current!.getBoundingClientRect();
          light(((event.clientX - box.left) / box.width) * letters.length - 0.5);
        };
        const onLeave = () => light(-1);
        const name = ref.current!;
        name.addEventListener("pointermove", onMove);
        name.addEventListener("pointerleave", onLeave);
        return () => {
          name.removeEventListener("pointermove", onMove);
          name.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="footer-name wrap" aria-hidden="true">
      {[...WORD].map((letter, i) => (
        <span key={i} className="footer-letter">{letter}</span>
      ))}
    </div>
  );
}

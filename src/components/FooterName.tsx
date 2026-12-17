"use client";
import { useRef } from "react";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const NAME = "Rizing Metrics";

/**
 * The name across the full page width. Letters near the pointer grow, and the
 * gaps between the others close up to make room.
 */
export default function FooterName() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const letters = gsap.utils.toArray<HTMLElement>(".footer-letter");
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(letters, {
          yPercent: 110,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.035,
          scrollTrigger: { trigger: ref.current, start: "top 96%", once: true },
        });
      });
      mm.add(FINE_POINTER, () => {
        const grow = (index: number) =>
          letters.forEach((letter, i) => {
            const near = index < 0 ? 0 : Math.max(0, 1 - Math.abs(i - index) / 3);
            gsap.to(letter, { "--stretch": 0.75 + near * 0.6, duration: 0.7, ease: "power3.out", overwrite: "auto" });
          });
        const onMove = (event: PointerEvent) => {
          const box = ref.current!.getBoundingClientRect();
          grow(((event.clientX - box.left) / box.width) * letters.length - 0.5);
        };
        const onLeave = () => grow(-1);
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
      {[...NAME].map((letter, i) => (
        <span key={i} className="footer-letter">
          {letter === " " ? " " : letter}
        </span>
      ))}
    </div>
  );
}

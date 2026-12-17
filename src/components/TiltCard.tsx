"use client";
import { useRef, type ReactNode } from "react";
import { FINE_POINTER, gsap, useGSAP } from "@/lib/gsap";

const MAX_TILT = 5;

/** Leans toward the pointer, then springs back. Mouse only. */
export default function TiltCard({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(FINE_POINTER, () => {
        gsap.set(card, { transformPerspective: 1100 });
        const turnX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
        const turnY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
        const onMove = (event: PointerEvent) => {
          const box = card.getBoundingClientRect();
          turnX((0.5 - (event.clientY - box.top) / box.height) * MAX_TILT);
          turnY(((event.clientX - box.left) / box.width - 0.5) * MAX_TILT * 2);
        };
        const onLeave = () => {
          turnX(0);
          turnY(0);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        return () => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: ref },
  );

  return <div ref={ref} className={className}>{children}</div>;
}

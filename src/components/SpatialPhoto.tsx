"use client";
import Image from "next/image";
import { useRef } from "react";
import { entranceDelay, FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import type { Photo } from "@/lib/photos";
import LineIcon from "./LineIcon";

/** A photo as a layered window: it tilts with the pointer, and its icon floats in front. */
export default function SpatialPhoto({ photo }: { photo: Photo }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const drawIcon = () => ref.current?.setAttribute("data-drawn", "true");
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const delay = entranceDelay();
        gsap.from(".spatial-window", { clipPath: "inset(50% 50% 50% 50% round 28px)", duration: 1.2, delay, ease: "expo.inOut" });
        gsap.from(".spatial-window img", { scale: 1.35, duration: 1.8, delay, ease: "expo.out" });
        gsap.from(".spatial-corner", { scale: 2.2, opacity: 0, duration: 0.9, delay: delay + 0.5, ease: "expo.out" });
        gsap.delayedCall(delay + 0.8, drawIcon);
        gsap.to(".spatial-scene", {
          yPercent: -9,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add(FINE_POINTER, () => {
        const turnX = gsap.quickTo(".spatial-scene", "rotationX", { duration: 0.9, ease: "power3.out" });
        const turnY = gsap.quickTo(".spatial-scene", "rotationY", { duration: 0.9, ease: "power3.out" });
        const onMove = (event: PointerEvent) => {
          turnX((0.5 - event.clientY / window.innerHeight) * 12);
          turnY((event.clientX / window.innerWidth - 0.5) * 16 - 6);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      mm.add("(prefers-reduced-motion: reduce)", drawIcon);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="spatial">
      <div className="spatial-scene">
        <div className="spatial-window">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="(max-width: 960px) 92vw, 44vw" />
        </div>
        <div className="spatial-frame" aria-hidden="true">
          {[0, 1, 2, 3].map((corner) => (
            <span key={corner} className="spatial-corner" />
          ))}
        </div>
        <div className="spatial-icon"><LineIcon name={photo.icon} /></div>
      </div>
    </div>
  );
}

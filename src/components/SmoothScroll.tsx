"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

/** Lenis drives the page, GSAP's ticker drives Lenis. Off for reduced motion. */
export default function SmoothScroll() {
  const ref = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.11, anchors: true, autoRaf: false });
      ref.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        ref.current = null;
      };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  // A new page must not inherit the momentum of the last one.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) ref.current?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      ref.current?.resize();
      if (hash) ref.current?.scrollTo(hash, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [path]);

  return null;
}

"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, MOTION_OK } from "@/lib/gsap";
import LogoMark from "./LogoMark";

/** The liquid sheet: its edges in percent of the screen, and how far the leading edge bends. */
type Sheet = { top: number; bottom: number; bulge: number };

const HIDDEN: Sheet = { top: 100, bottom: 100, bulge: 0 };

const sheetPath = ({ top, bottom, bulge }: Sheet) =>
  `M0 ${bottom} Q50 ${bottom - bulge} 100 ${bottom} L100 ${top} Q50 ${top - bulge} 0 ${top}Z`;

/** Rises over the old page, then drains off the top of the new one. */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const covered = useRef(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (event.defaultPrevented || event.button !== 0 || modified) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (covered.current || !window.matchMedia(MOTION_OK).matches) return;

      // Caught before React sees it, so the sheet can close before the route changes.
      event.preventDefault();
      event.stopPropagation();
      covered.current = true;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);

      const timeline = gsap.timeline({ onComplete: () => router.push(href) });
      gsap.set(root.current, { visibility: "visible" });
      root.current!.querySelectorAll("path.sheet").forEach((path, i) => {
        const sheet = { ...HIDDEN };
        const draw = () => path.setAttribute("d", sheetPath(sheet));
        const at = i * 0.09;
        timeline.to(sheet, { top: 0, duration: 0.5, ease: "power3.inOut", onUpdate: draw }, at);
        timeline.to(sheet, { bulge: 26, duration: 0.25, ease: "sine.out", yoyo: true, repeat: 1 }, at);
      });
      timeline.fromTo(".transition-logo", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power3.out" }, 0.3);
      timeline.fromTo(".transition-logo .logo-bar", { scaleY: 0.1 }, { scaleY: 1, duration: 0.35, stagger: 0.05, ease: "back.out(2)" }, 0.3);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!covered.current) return;
    const timeline = gsap.timeline({
      delay: 0.08,
      onComplete: () => {
        covered.current = false;
        gsap.set(root.current, { visibility: "hidden" });
      },
    });
    timeline.to(".transition-logo", { autoAlpha: 0, y: -40, duration: 0.22, ease: "power2.in" }, 0);
    [...root.current!.querySelectorAll("path.sheet")].reverse().forEach((path, i) => {
      const sheet: Sheet = { top: 0, bottom: 100, bulge: 0 };
      const draw = () => path.setAttribute("d", sheetPath(sheet));
      const at = 0.06 + i * 0.09;
      timeline.to(sheet, { bottom: 0, duration: 0.6, ease: "power3.inOut", onUpdate: draw }, at);
      timeline.to(sheet, { bulge: 24, duration: 0.3, ease: "sine.out", yoyo: true, repeat: 1 }, at);
    });
  }, [pathname]);

  return (
    <div ref={root} className="transition" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="sheet sheet-orange" d={sheetPath(HIDDEN)} />
        <path className="sheet sheet-ink" d={sheetPath(HIDDEN)} />
      </svg>
      <LogoMark className="transition-logo" />
    </div>
  );
}

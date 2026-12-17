"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Side index for long reading: each entry's line draws as its section is read. */
export default function ReaderRail({ items }: { items: { id: string; title: string }[] }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const links = gsap.utils.toArray<HTMLElement>("a", ref.current);
      links.forEach((link, i) => {
        const bar = link.querySelector("span")!;
        ScrollTrigger.create({
          trigger: document.getElementById(items[i].id),
          start: "top 45%",
          end: "bottom 45%",
          onUpdate: (self) => gsap.set(bar, { scaleY: self.progress }),
          onRefresh: (self) => gsap.set(bar, { scaleY: self.progress }),
          onToggle: (self) => {
            if (self.isActive) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <nav ref={ref} className="rail" aria-label="In this section">
      {items.map((s) => (
        <a key={s.id} href={`#${s.id}`}>
          <i aria-hidden="true"><span /></i>
          {s.title}
        </a>
      ))}
    </nav>
  );
}

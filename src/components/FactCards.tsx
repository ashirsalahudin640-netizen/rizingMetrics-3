"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Headline from "./Headline";
import Rich from "./Rich";

type Props = { title: string; intro?: string; items: { title: string; body: string }[] };

/** Short facts on panels that tip up into place, like windows in a room. */
export default function FactCards({ title, intro, items }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".fact-card", {
          rotateX: -38,
          y: 90,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".fact-cards", start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="facts">
      <div className="wrap">
        <div className="section-head">
          <Headline text={title} className="title-lg" />
          {intro && <p><Rich text={intro} /></p>}
        </div>
        <ul className="fact-cards">
          {items.map((item) => (
            <li key={item.title} className="fact-card">
              <h3 className="title-sm">{item.title}</h3>
              <p><Rich text={item.body} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

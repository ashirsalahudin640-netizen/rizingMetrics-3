"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Headline from "./Headline";
import Rich from "./Rich";

type Props = { title: string; intro?: string; steps: { title: string; body: string }[] };

/** Each row is 100 units tall. The line swings to the side the text leaves free. */
function routePath(rows: number) {
  let d = "M50 0";
  for (let i = 0; i < rows; i++) {
    const side = i % 2 ? 10 : 90;
    const top = i * 100;
    d += ` C50 ${top + 25} ${side} ${top + 20} ${side} ${top + 50} S50 ${top + 75} 50 ${top + 100}`;
  }
  return d;
}

/** A longer process as a winding route that draws itself while you read down it. */
export default function StepRoute({ title, intro, steps }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".route-drawn",
          { clipPath: "inset(0% -20% 100% -20%)" },
          {
            clipPath: "inset(0% -20% 0% -20%)",
            ease: "none",
            scrollTrigger: { trigger: ".route-list", start: "top 62%", end: "bottom 62%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>(".route-step").forEach((step, i) => {
          gsap.from(step.children, {
            x: i % 2 ? 60 : -60,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: step, start: "top 80%", once: true },
          });
        });
      });
    },
    { scope: ref },
  );

  const viewBox = `0 0 100 ${steps.length * 100}`;
  const d = routePath(steps.length);
  return (
    <section id="approach" ref={ref} className="route">
      <div className="wrap">
        <div className="section-head">
          <Headline text={title} className="title-lg" />
          {intro && <p><Rich text={intro} /></p>}
        </div>
        <div className="route-body">
          {["route-line", "route-line route-drawn"].map((name) => (
            <svg key={name} className={name} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
              <path d={d} />
            </svg>
          ))}
          <ol className="route-list">
            {steps.map((step) => (
              <li key={step.title} className="route-step">
                <h3 className="title-md">{step.title}</h3>
                <p><Rich text={step.body} /></p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

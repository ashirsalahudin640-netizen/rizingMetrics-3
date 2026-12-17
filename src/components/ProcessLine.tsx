"use client";
import { useRef, type CSSProperties } from "react";
import { steps } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { buildProcessLine, PANEL_WIDTH, PATH_HEIGHT } from "@/lib/process-path";
import Headline from "./Headline";

const line = buildProcessLine(steps.length);

/** Share of the scroll spent before the track starts to slide. */
const HOLD = 0.2;
/** Where the tip sits on screen when it does, as a share of the width. */
const TIP_AT = 0.62;

/** One line tells the whole process: it starts as a tangle and ends as a climb. */
export default function ProcessLine() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const track = ref.current!.querySelector<HTMLElement>(".process-track")!;
        const stroke = ref.current!.querySelector<SVGPathElement>(".process-stroke")!;
        const tip = ref.current!.querySelector<SVGGElement>(".process-tip")!;
        const panels = gsap.utils.toArray<HTMLElement>(".process-step", track);

        const draw = (tipProgress: number) => {
          const { drawn, x, y } = line.tipAt(tipProgress);
          stroke.style.strokeDashoffset = String(1 - drawn);
          tip.setAttribute("transform", `translate(${x} ${y})`);
          const current = Math.floor(x / PANEL_WIDTH + 0.12);
          panels.forEach((panel, i) => (panel.dataset.active = String(i <= current)));
        };

        // The line crosses the first screen alone. After that the track follows its tip.
        const update = (self: ScrollTrigger) => {
          const hold = Math.min(1, self.progress / HOLD);
          const slide = Math.max(0, (self.progress - HOLD) / (1 - HOLD));
          const opening = (window.innerWidth * TIP_AT) / track.offsetWidth;
          draw(0.02 + hold * (opening - 0.02) + slide * (1 - opening));
          gsap.set(track, { x: -slide * (track.offsetWidth - window.innerWidth) });
        };
        ScrollTrigger.create({ trigger: ref.current, start: "top top", end: "bottom bottom", onUpdate: update, onRefresh: update });
      });
    },
    { scope: ref },
  );

  return (
    <section id="approach" ref={ref} className="process" style={{ "--panels": steps.length } as CSSProperties}>
      <div className="process-stage">
        <div className="wrap">
          <Headline text="Four steps, always in this order" className="title-lg" />
        </div>
        <div className="process-track">
          <ol>
            {steps.map((step) => (
              <li key={step.title} className="process-step">
                <h3 className="process-title">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <svg className="process-line" viewBox={`0 0 ${PANEL_WIDTH * steps.length} ${PATH_HEIGHT}`} aria-hidden="true">
            <path className="process-stroke" d={line.d} pathLength={1} />
            <g className="process-tip">
              <circle className="process-halo" r="30" />
              <circle r="13" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

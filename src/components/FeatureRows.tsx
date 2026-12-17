"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import Headline from "./Headline";
import Rich from "./Rich";

export type FeatureRow = { title: string; body: ReactNode; href?: string };
type Props = { id?: string; title: string; intro?: string; rows: FeatureRow[] };

/** Ruled rows. A line draws above each, and the title widens while the row is read. */
export default function FeatureRows({ id, title, intro, rows }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".feature-row").forEach((row) => {
          gsap.from(row.querySelector(".feature-rule"), {
            scaleX: 0,
            duration: 1.2,
            ease: "expo.inOut",
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          });
          ScrollTrigger.create({
            trigger: row,
            start: "top 58%",
            end: "bottom 58%",
            onToggle: (self) => (row.dataset.active = String(self.isActive)),
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id={id} ref={ref} className="features">
      <div className="wrap">
        <div className="section-head">
          <Headline text={title} className="title-lg" />
          {intro && <p><Rich text={intro} /></p>}
        </div>
        <ul>
          {rows.map((row) => {
            const cells = (
              <>
                <h3 className="feature-title">{row.title}</h3>
                <div className="feature-body">{row.body}</div>
              </>
            );
            return (
              <li key={row.title} className="feature-row">
                <span className="feature-rule" aria-hidden="true" />
                {row.href ? (
                  <Link className="feature-cells feature-link" href={row.href}>{cells}</Link>
                ) : (
                  <div className="feature-cells">{cells}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

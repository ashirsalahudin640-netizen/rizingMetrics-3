"use client";
import { Fragment, useRef } from "react";
import { entranceDelay, gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  /** Use "\n" to fix a line break. */
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Above the fold: plays once the intro lifts instead of on scroll. */
  onLoad?: boolean;
};

/**
 * The site's voice: letters unfold from narrow to full width. This only splits
 * the text and says when. CSS plays the letters, off the main thread.
 */
export default function Headline({ text, as: Tag = "h2", className = "", onLoad = false }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const heading = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(heading, {
          type: "lines,words,chars",
          linesClass: "headline-line",
          charsClass: "headline-char",
          propIndex: true,
          autoSplit: true,
          onSplit: () => {
            // A resize splits again. Letters already shown must not replay.
            if (heading.dataset.shown) heading.dataset.settled = "true";
            heading.dataset.split = "true";
          },
        });
        const show = () => {
          heading.dataset.shown = "true";
        };
        if (onLoad) gsap.delayedCall(entranceDelay(), show);
        else ScrollTrigger.create({ trigger: heading, start: "top 88%", once: true, onEnter: show });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`headline ${onLoad ? "headline-entrance" : ""} ${className}`}>
      {text.split("\n").map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <> <br /></>}
          {line}
        </Fragment>
      ))}
    </Tag>
  );
}

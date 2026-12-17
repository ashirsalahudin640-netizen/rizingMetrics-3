"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { services } from "@/lib/content";
import { MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { servicePhotos } from "@/lib/photos";
import Headline from "./Headline";
import LineIcon from "./LineIcon";

const photoFor = (href: string) => servicePhotos[href.split("/").pop()!];

/**
 * Nine photo cards in one deck. Each card lies over the edge of the one before, so
 * opening one only slides the cards after it aside. Sideways on wide screens, downwards
 * on narrow ones. The distances are in home.css.
 */
export default function ServiceDeck() {
  const deck = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      const list = deck.current!;
      if (!window.matchMedia(MOTION_OK).matches) return;
      list.dataset.waiting = "true";
      ScrollTrigger.create({ trigger: list, start: "top 78%", once: true, onEnter: () => delete list.dataset.waiting });
    },
    { scope: deck },
  );

  const openOnHover = (event: PointerEvent, i: number) => {
    if (event.pointerType === "mouse") setOpen(i);
  };

  return (
    <section id="services" className="services surface">
      <div className="wrap">
        <div className="services-head">
          <Headline text="Nine ways to get you found" className="title-lg" />
          <Link className="link" href="/services">See all services</Link>
        </div>

        <ul ref={deck} className="deck">
          {services.map((service, i) => {
            const { src, icon, frame, face } = photoFor(service.href);
            const isOpen = open === i;
            return (
              <li
                key={service.name}
                className="deck-card"
                data-open={isOpen}
                data-aside={i > open}
                data-drawn={isOpen}
                style={{ "--i": i, "--frame": frame, "--face-x": face[0], "--face-y": face[1] } as CSSProperties}
                onPointerEnter={(event) => openOnHover(event, i)}
              >
                <div className="deck-photo">
                  <Image src={src} alt="" fill sizes="(max-width: 960px) 100vw, 720px" />
                </div>
                <button type="button" className="deck-tab" aria-expanded={isOpen} aria-controls={`service-${i}`} onClick={() => setOpen(i)}>
                  <span>{service.name}</span>
                </button>
                <div id={`service-${i}`} className="deck-body">
                  <LineIcon name={icon} />
                  <h3>{service.name}</h3>
                  <p>{service.body}</p>
                  <Link className="line-button" href={service.href}>
                    <span>See {service.name}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
                  </Link>
                </div>
                <span className="deck-glow" aria-hidden="true" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AUDIT_URL } from "@/lib/content";
import { ScrollTrigger } from "@/lib/gsap";
import { MENU_GROUPS } from "@/lib/menu-services";
import LogoMark from "./LogoMark";
import ServicesMenu from "./ServicesMenu";

const LINKS = [
  { label: "How we work", href: "/#approach" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const SHUT = "inset(0 0 100% 0 round 0 0 28px 28px)";
const WIDE = "inset(0 0 0% 0 round 0 0 28px 28px)";

/**
 * The menu is always light on dark. `overNight`: the page opens in the dark, so the menu
 * floats on it with no bar until the dark story ends. Elsewhere it sits on a dark glass bar.
 */
export default function Nav({ overNight = false }: { overNight?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [bare, setBare] = useState(overNight);
  const calm = useReducedMotion();

  // Gets out of the way going down, comes back going up.
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 300,
      end: "max",
      onUpdate: ({ direction }) => setHidden(direction === 1),
      onLeaveBack: () => setHidden(false),
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!overNight) return;
    // Only the end of the dark scene matters. The very top of the page counts as outside a trigger.
    const trigger = ScrollTrigger.create({ trigger: ".story", start: "bottom 40px", onEnter: () => setBare(false), onLeaveBack: () => setBare(true) });
    return () => trigger.kill();
  }, [overNight]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" data-hidden={hidden && !open} data-night="true" data-bar={!bare || open}>
      <div className="wrap nav-row">
        <Link href="/" className="nav-logo" aria-label="Rizing Metrics home">
          <LogoMark withName />
        </Link>
        <nav className="nav-links" aria-label="Main">
          <ServicesMenu />
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <a className="btn nav-cta" href={AUDIT_URL} target="_blank" rel="noopener noreferrer">
          <span>Free AI audit</span>
        </a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="nav-toggle-lines" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="nav-sheet"
            aria-label="Menu"
            initial={calm ? { opacity: 0 } : { clipPath: SHUT }}
            animate={calm ? { opacity: 1 } : { clipPath: WIDE }}
            exit={{ ...(calm ? { opacity: 0 } : { clipPath: SHUT }), transition: { duration: 0.2 } }}
            transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
          >
            <details className="sheet-services">
              <summary>Services<i aria-hidden="true" /></summary>
              {MENU_GROUPS.map((group) => (
                <div key={group.title} className="sheet-group">
                  <p>{group.title}</p>
                  <ul>
                    {[...group.items, group.all].map((service) => (
                      <li key={service.href}>
                        <Link href={service.href} onClick={() => setOpen(false)}>{service.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <a className="btn" href={AUDIT_URL} target="_blank" rel="noopener noreferrer"><span>Free AI audit</span></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

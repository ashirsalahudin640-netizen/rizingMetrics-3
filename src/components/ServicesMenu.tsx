"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MENU_GROUPS } from "@/lib/menu-services";

const OPEN_DELAY = 70;
const CLOSE_DELAY = 200;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * "Services" in the menu opens a dark panel with both lists: SEO and AI visibility,
 * then IT and development. A highlight glides to the service you point at, its number
 * lights up and an arrow slides in.
 */
export default function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const calm = useReducedMotion();
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(0);

  const later = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };

  // Closes on Escape and on a click elsewhere
  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onTriggerKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    setOpen(true);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(".svc-item")?.focus());
  };

  // Up and down move between services, in reading order
  const onPanelKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const items = [...root.current!.querySelectorAll<HTMLElement>(".svc-item")];
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    event.preventDefault();
    items[(at + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  };

  /** The panel is centred on the page, so it is told where the button sits to grow out of it. */
  const growFromButton = (panel: HTMLDivElement | null) => {
    if (!panel || !trigger.current) return;
    const button = trigger.current.getBoundingClientRect();
    panel.style.transformOrigin = `${button.left + button.width / 2 - panel.getBoundingClientRect().left}px 0`;
  };

  const close = () => setOpen(false);
  let order = 0;

  return (
    <div
      ref={root}
      className="svc"
      onPointerEnter={(event) => event.pointerType === "mouse" && later(true, OPEN_DELAY)}
      onPointerLeave={(event) => event.pointerType === "mouse" && later(false, CLOSE_DELAY)}
    >
      <button
        ref={trigger}
        type="button"
        className="svc-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        onKeyDown={onTriggerKey}
      >
        Services
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
      </button>

      <div className="svc-place">
        <AnimatePresence>
          {open && (
            <motion.div
              ref={growFromButton}
              id={panelId}
              className="svc-panel"
              onKeyDown={onPanelKey}
              onPointerLeave={() => setActive("")}
              initial={calm ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
              animate={calm ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
              exit={calm ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -4, transition: { duration: 0.14, ease: "easeIn" } }}
            >
              {MENU_GROUPS.map((group) => (
                <div key={group.title} className="svc-group">
                  <p className="svc-group-title">{group.title}<span>{group.items.length}</span></p>
                  <ul>
                    {group.items.map((service, i) => {
                      const isActive = active === service.href;
                      const delay = 0.04 + order++ * 0.014;
                      return (
                        <motion.li
                          key={service.href}
                          initial={calm ? false : { opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT, delay } }}
                        >
                          <Link
                            href={service.href}
                            className="svc-item"
                            onClick={close}
                            onPointerEnter={() => setActive(service.href)}
                            onFocus={() => setActive(service.href)}
                          >
                            {isActive && <motion.span layoutId="svc-glide" className="svc-glide" transition={calm ? { duration: 0 } : { type: "spring", duration: 0.34, bounce: 0.14 }} />}
                            <span className="svc-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                            <span className="svc-name">{service.name}</span>
                            <svg className="svc-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                  <Link href={group.all.href} className="svc-all" onClick={close}>
                    {group.all.name}
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
                  </Link>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

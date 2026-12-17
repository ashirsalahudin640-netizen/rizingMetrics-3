"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { AUDIT_URL, checks } from "@/lib/content";
import Headline from "./Headline";

const MIN = 6;
const clamp = (n: number) => Math.min(100, Math.max(MIN, n));
const KEYS: Record<string, number> = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 20, PageDown: -20, Home: -100, End: 100 };

/** Two identical wavelengths, so sliding by half its width loops without a seam. */
const WAVE = "M0 12 Q50 -6 100 12 T200 12 T300 12 T400 12 V24 H0Z";

type BarProps = { label: string; value: number; seen: boolean; low: boolean; onChange: (n: number) => void };

/** A vessel of liquid. Drag or use the arrow keys to set its level. */
function Bar({ label, value, seen, low, onChange }: BarProps) {
  const track = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const spring = useSpring(0, { stiffness: 260, damping: 22 });
  const transform = useTransform(spring, (v) => `translateY(${100 - v}%)`);

  useEffect(() => {
    if (!seen) return;
    if (calm) spring.jump(value);
    else spring.set(value);
  }, [seen, value, calm, spring]);

  const fromPointer = (e: PointerEvent) => {
    const box = track.current!.getBoundingClientRect();
    onChange(clamp(Math.round(((box.bottom - e.clientY) / box.height) * 100)));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!(e.key in KEYS)) return;
    e.preventDefault();
    onChange(clamp(value + KEYS[e.key]));
  };

  return (
    <div className="check-col">
      <div
        ref={track}
        className="check-track"
        data-low={low}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation="vertical"
        aria-valuemin={MIN}
        aria-valuemax={100}
        aria-valuenow={value}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
        }}
      >
        <motion.div className="check-fill" style={{ transform }}>
          <svg className="check-wave" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
          <span className="check-grip" />
        </motion.div>
      </div>
      <span className="check-label" aria-hidden="true">{label}</span>
    </div>
  );
}

/** The visitor's own guess, not a measurement. The audit does the measuring. */
export default function SelfCheck() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const live = useInView(ref);
  const [values, setValues] = useState(checks.map((c) => c.start));
  const low = values.indexOf(Math.min(...values));
  const start = checks[low];

  return (
    <section className="check" data-live={live}>
      <div className="wrap check-grid">
        <div className="check-copy">
          <Headline text="How visible are you today?" className="title-lg" />
          <p className="lead">Drag each bar to your honest guess. The shortest one is where to begin.</p>
          <div className="check-result" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={start.name}
                className="title-sm"
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.1 } }}
                transition={{ duration: 0.2 }}
              >
                Start with <Link className="link" href={start.href}>{start.name}</Link>.
              </motion.p>
            </AnimatePresence>
          </div>
          <a className="btn" href={AUDIT_URL} target="_blank" rel="noopener noreferrer"><span>Run the free AI audit</span></a>
          <p className="small">It measures the real figures in minutes. No login.</p>
        </div>
        <div ref={ref} className="check-bars">
          {checks.map((c, i) => (
            <Bar
              key={c.label}
              label={c.label}
              value={values[i]}
              seen={seen}
              low={i === low}
              onChange={(n) => setValues((v) => v.map((old, k) => (k === i ? n : old)))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

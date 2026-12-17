"use client";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { Plan } from "@/lib/content";
import { PLAN_EVENT } from "@/lib/plan-choice";
import Headline from "./Headline";
import TiltCard from "./TiltCard";

const LOOKS = ["plan-light", "plan-orange", "plan-ink"];
const LYING = "perspective(1400px) rotateX(-32deg) translateY(120px)";
const STANDING = "perspective(1400px) rotateX(0deg) translateY(0px)";
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Price digits roll like a counter when the billing period changes. */
function Counter({ value }: { value: number }) {
  const calm = useReducedMotion();
  const text = value.toLocaleString("en-US");
  return (
    <span className="counter">
      <span className="sr-only">${text}</span>
      <span aria-hidden="true" className="counter-row">
        <span>$</span>
        {[...text].map((ch, i) =>
          ch === "," ? (
            <span key={`comma-${i}`}>,</span>
          ) : (
            <span key={text.length - i} className="counter-slot">
              <motion.span
                className="counter-reel"
                initial={false}
                animate={{ transform: `translateY(${Number(ch) * -10}%)` }}
                transition={calm ? { duration: 0 } : { type: "spring", duration: 0.7, bounce: 0.15, delay: i * 0.04 }}
              >
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </motion.span>
            </span>
          ),
        )}
      </span>
    </span>
  );
}

type Props = { plans: Plan[]; title: string; intro?: string; full?: boolean };

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** `full` is the pricing page: complete feature lists and the yearly saving. */
export default function Plans({ plans, title, intro, full = false }: Props) {
  const [yearly, setYearly] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const calm = useReducedMotion();

  return (
    <section id="plans" className="plans surface">
      <div className="wrap">
        <div className="plans-head">
          <div className="plans-title">
            <Headline text={title} className="title-lg" />
            {intro && <p>{intro}</p>}
            {!full && <Link className="link" href="/pricing">See everything in each plan</Link>}
          </div>
          <div className="toggle" role="group" aria-label="Billing period">
            {[false, true].map((y) => (
              <button key={String(y)} type="button" aria-pressed={yearly === y} onClick={() => setYearly(y)}>
                {yearly === y && (
                  <motion.span layoutId="toggle" className="toggle-thumb" transition={calm ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.15 }} />
                )}
                <span className="toggle-text">{y ? "Yearly, 20% off" : "Monthly"}</span>
              </button>
            ))}
          </div>
        </div>
        <div ref={ref} className="plans-bars">
          {plans.map((p, i) => (
            <TiltCard key={p.name} className="plan-slot">
              <motion.article
                className={`plan ${LOOKS[i]}`}
                initial={false}
                animate={{ transform: seen ? STANDING : LYING, opacity: seen ? 1 : 0 }}
                transition={calm ? { duration: 0 } : { type: "spring", stiffness: 80, damping: 17, delay: i * 0.09 }}
              >
                <h3 className="title-sm">{p.name}</h3>
                <p className="plan-price">
                  {p.monthly && p.yearly ? (
                    <>
                      <Counter value={yearly ? p.yearly : p.monthly} />
                      <span>{yearly ? "a year" : "a month"}</span>
                    </>
                  ) : (
                    <span className="plan-talk">Priced on a call</span>
                  )}
                </p>
                {full && p.monthly && p.yearly && (
                  <p className="plan-save">
                    {yearly
                      ? `Saves ${usd(p.monthly * 12 - p.yearly)} a year. About ${usd(p.yearly / 12)} a month, billed annually.`
                      : "Monthly rolling. Cancel anytime."}
                  </p>
                )}
                <p>{p.tagline}</p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  className="btn btn-plan"
                  href="#contact"
                  onClick={() => {
                    const billing = p.monthly ? (yearly ? ", billed yearly" : ", billed monthly") : "";
                    window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: p.name + billing }));
                  }}
                >
                  <span>{p.cta}</span>
                </a>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

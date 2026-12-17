"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

/** Seconds before page entrances start, so they play as the intro lifts. */
export const entranceDelay = () => (document.documentElement.classList.contains("intro-seen") ? 0.15 : 1.35);

export { gsap, ScrollTrigger, SplitText, useGSAP };

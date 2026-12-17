"use client";
import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

const SEEN_KEY = "rizing-intro-seen";

/** Runs before first paint: a visitor who saw the intro this session skips it. */
const SKIP_SCRIPT = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.classList.add("intro-seen")}catch{}`;

/** The logo draws, fills and lifts away. Pure CSS, so it never waits for scripts. */
export default function IntroLoader() {
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private browsing can refuse storage. The intro then plays on each load.
    }
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      {!lifted && (
        <div className="intro" aria-hidden="true" onAnimationEnd={(event) => event.animationName === "intro-lift" && setLifted(true)}>
          <LogoMark className="intro-logo" />
        </div>
      )}
    </>
  );
}

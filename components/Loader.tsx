"use client";

import { useEffect, useState } from "react";
import { A_PATH, SHIELD_PATH } from "./Icons";

/**
 * Opening animation: the shield draws, fills, the "A" pops in and "Aarma"
 * rises letter by letter (about 1.8 s). It fades once the page has loaded.
 * CSS hides it after 3 s even if scripts never run, and "reduce motion"
 * hides it entirely.
 */
export default function Loader() {
  const [state, setState] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const start = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    const finish = () => {
      const wait = reduce ? 0 : Math.max(0, 1800 - (performance.now() - start));
      timer = window.setTimeout(() => {
        setState("fade");
        timer = window.setTimeout(() => setState("gone"), 500);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.removeEventListener("load", finish);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={state === "fade" ? "loader done" : "loader"} aria-hidden="true">
      <div className="loader-inner">
        <div className="loader-mark">
          <span className="loader-ring" />
          <svg width="88" height="97" viewBox="0 0 100 110">
            <path className="loader-shield" pathLength={1} d={SHIELD_PATH} />
            <path className="loader-a" d={A_PATH} fillRule="evenodd" />
          </svg>
        </div>
        <div className="loader-name">
          {"Aarma".split("").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

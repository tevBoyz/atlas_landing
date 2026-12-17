"use client";

import { useEffect } from "react";

/**
 * Sections with `.reveal` rise in as they scroll into view. Browsers with
 * CSS scroll-driven animations do it in CSS; this is the fallback.
 */
export default function Reveal() {
  useEffect(() => {
    if (CSS.supports?.("animation-timeline: view()")) return;
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}

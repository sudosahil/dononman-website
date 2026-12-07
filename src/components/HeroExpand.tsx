"use client";

import { useEffect } from "react";

/** Sets --p (0 to 1) on the hero as the page scrolls, so its inset frame opens to full screen. */
export function HeroExpand() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero, .phead");
    if (!hero) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => hero.style.setProperty("--p", reduced ? "1" : String(Math.min(1, Math.max(0, scrollY / (innerHeight * 0.55)))));
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return null;
}

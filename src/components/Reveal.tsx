"use client";

import { useEffect } from "react";

// Photographs and labels marked data-reveal uncover once as they come on screen (a clip from the foot and a
// slight settle). The elements are looked up on every check, never held, so a re-render cannot leave the
// watcher on nodes that are gone. Without script, or under reduced motion, everything is simply shown.
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("rv-on");
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = innerHeight * 0.94;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < line && r.bottom > 0) el.classList.add("is-in");
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    const late = setTimeout(check, 400);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); clearTimeout(late); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

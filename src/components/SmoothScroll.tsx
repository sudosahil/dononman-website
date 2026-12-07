"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial smooth scrolling for the whole page. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
    let frame = requestAnimationFrame(function tick(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    });
    const toggle = () => { document.body.style.overflow === "hidden" ? lenis.stop() : lenis.start(); };
    const watch = new MutationObserver(toggle);
    watch.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); lenis.destroy(); };
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";

const TARGETS = "[data-rv]";

/** Gentle reveal-on-scroll for marked blocks. Skipped for reduced motion and when the page is opened with ?static. */
export function SiteMotion() {
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("static");
    if (calm) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const seen = new Map<Element, number>();
    items.forEach((el) => {
      const parent = el.parentElement;
      const i = parent ? (seen.get(parent) ?? 0) : 0;
      if (parent) seen.set(parent, i + 1);
      el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
      el.classList.add("rv");
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

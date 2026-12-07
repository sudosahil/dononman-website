"use client";

import { useEffect, useRef } from "react";

/** A paragraph whose words light up one by one as it scrolls through the screen. */
export function Statement({ text }: { text: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll("span"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => s.classList.add("is-lit"));
      return;
    }
    const update = () => {
      const r = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.45 + r.height * 0.6)));
      const lit = Math.round(progress * spans.length);
      spans.forEach((s, i) => s.classList.toggle("is-lit", i < lit));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  return (
    <p className="statement__text" ref={box} aria-label={text}>
      {words.map((w, i) => <span key={i} aria-hidden="true">{w}{i < words.length - 1 ? " " : ""}</span>)}
    </p>
  );
}

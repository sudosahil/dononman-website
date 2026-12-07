"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Review = { readonly quote: string; readonly name: string };

const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
  </svg>
);

/** One review per slide; swipe, arrows, dots or the arrow keys. */
export function ReviewCarousel({ reviews }: { reviews: ReadonlyArray<Review> }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      const at = slides.reduce((best, s, i) => (Math.abs(s.offsetLeft - el.offsetLeft - el.scrollLeft) < Math.abs(slides[best].offsetLeft - el.offsetLeft - el.scrollLeft) ? i : best), 0);
      setIndex(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 ? slides.length - 1 : at);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback((to: number) => {
    const el = track.current;
    if (!el) return;
    const next = (to + reviews.length) % reviews.length;
    const slide = el.children[next] as HTMLElement;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [reviews.length]);

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Client reviews">
      <div
        className="carousel__track"
        ref={track}
        tabIndex={0}
        data-lenis-prevent=""
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
        }}
      >
        {reviews.map((r, i) => (
          <figure key={r.name} className="carousel__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${reviews.length}`}>
            <blockquote>{r.quote}</blockquote>
            <figcaption>{r.name}, Google review</figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel__bar">
        <span className="carousel__count" aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}</span>
        <div className="carousel__dots">
          {reviews.map((r, i) => (
            <button key={r.name} type="button" className="carousel__dot" aria-label={`Review ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />
          ))}
        </div>
        <div className="carousel__arrows">
          <button type="button" className="carousel__arrow" aria-label="Previous review" onClick={() => go(index - 1)}><Chevron flip /></button>
          <button type="button" className="carousel__arrow" aria-label="Next review" onClick={() => go(index + 1)}><Chevron /></button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MAIN_ACTION, PHOTO } from "@/lib/site";

// The home hero Sahil liked on the earlier version: Dononman's own photographs (three garments side by side) in a rounded card inset from the screen edges,
// the nav laid over its top, the headline large and light on its dark lower half. As the page scrolls, the card
// opens to the full screen and the photograph settles (Motion, spring-smoothed). The headline rises word by word
// once on load. Reduced motion: the card at rest, no movement.
export function HeroCard() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(useTransform(scrollYProgress, [0, 0.55], [0, 1], { clamp: true }), { stiffness: 140, damping: 30, mass: 0.4 });
  // the card starts below the nav (nav height + 12px) and 16px in from the sides, and opens to the full section
  const top = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 68 : 72);
  const inset = useTransform(p, (v) => `inset(${(1 - v) * top()}px ${(1 - v) * 16}px ${(1 - v) * 16}px ${(1 - v) * 16}px round ${(1 - v) * 24}px)`);
  const scale = useTransform(p, [0, 1], [1.08, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);
  const textO = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const words = "Custom suit tailoring at your door".split(" ");

  return (
    <section ref={ref} className="hero hcard" data-enter aria-labelledby="hero-h">
      <motion.div className="hcard__frame" style={still ? undefined : { clipPath: inset }}>
        <motion.div className="hcard__trio" style={still ? undefined : { scale }}>
          {[PHOTO.suitBlue, PHOTO.heroBlazer, PHOTO.blazerBeige].map((ph, i) => (
            <img
              key={ph.src}
              src={ph.src}
              alt={ph.alt}
              width={ph.w}
              height={ph.h}
              fetchPriority={i === 1 ? "high" : undefined}
              style={{ objectPosition: ph.pos }}
            />
          ))}
        </motion.div>
        <span className="hcard__shade" aria-hidden="true" />
      </motion.div>
      <div className="wrap hcard__wrap">
        <motion.div className="hcard__text" style={still ? undefined : { y: textY, opacity: textO }}>
          <h1 id="hero-h" aria-label={words.join(" ")}>
            {words.map((w, i) => (
              <span key={i}><span className="hcard__w" aria-hidden="true">
                <motion.span
                  initial={still ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >{w}</motion.span></span>{i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <motion.p
            className="hcard__lead"
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >A tailor measures you at home or in your office in Mumbai. We make your suit, tuxedo or shirt in our workshop and deliver it in 7 to 10 days.</motion.p>
          <motion.div
            className="hcard__btns"
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <a className="hcard__btn hcard__btn--solid" href="/book/">{MAIN_ACTION}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></a>
            <a className="hcard__btn hcard__btn--glass" href="/how-it-works/">How it works</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

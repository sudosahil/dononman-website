"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MAIN_ACTION, PHOTO } from "@/lib/site";

// The home hero after Black Lapel (Sahil's pick, 11 Dec 2026): photographs edge to edge under a clear nav, the
// words centred on them, one line with a fact, one outline pill button. Three of Dononman's garments side by
// side, so no photograph is ever drawn larger than it is. It settles from a slight zoom once on load.
export function HeroFull() {
  const still = useReducedMotion();
  // the hero's entrance waits for the opening film to finish, so it is seen
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!document.documentElement.classList.contains("intro")) { setReady(true); return; }
    const go = () => setReady(true);
    window.addEventListener("intro:done", go);
    return () => window.removeEventListener("intro:done", go);
  }, []);
  const ease = [0.22, 1, 0.36, 1] as const;
  const rise = (d: number) => (still ? {} : { initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }, transition: { duration: 0.9, delay: d, ease } });
  return (
    <section className="hero hfull" data-enter aria-labelledby="hero-h">
      <motion.div className="hfull__media" aria-hidden="true" {...(still ? {} : { initial: { scale: 1.08 }, animate: ready ? { scale: 1 } : { scale: 1.08 }, transition: { duration: 2.2, ease } })}>
        {[PHOTO.suitBlue, PHOTO.heroBlazer, PHOTO.jacketCharcoal].map((ph, i) => (
          <img key={ph.src} src={ph.src} alt="" width={ph.w} height={ph.h} fetchPriority={i === 1 ? "high" : undefined} style={{ objectPosition: ph.pos }} />
        ))}
      </motion.div>
      <div className="wrap hfull__text">
        <motion.h1 id="hero-h" {...rise(0.15)}>Custom suits, tailored at your door</motion.h1>
        <motion.p {...rise(0.35)}>Measured at your home or office in Mumbai. Delivered in 7 to 10 days.</motion.p>
        <motion.a className="hfull__btn" href="/book/" {...rise(0.5)}>{MAIN_ACTION}</motion.a>
      </div>
    </section>
  );
}

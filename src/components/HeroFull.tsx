"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MAIN_ACTION, PHOTO, type Photo } from "@/lib/site";

// The home hero after Black Lapel (Sahil's pick, 11 Dec 2026): photographs edge to edge under a clear nav, the
// words centred on them, one line with a fact, a main button like a sewn label and a quiet text link. One restyled photograph of a Dononman
// garment, or two side by side on inner pages. It settles from a slight zoom once on load,
// held at the top edge so the nav never crops a head.
type Props = { title?: string; line?: string; photos?: Photo[]; cta?: { href: string; label: string } | null; second?: { href: string; label: string } };

// The running stitch inside the main button's edge, like a label sewn onto cloth; it moves along on hover.
function Stitch() {
  return <svg className="hfull__stitch" aria-hidden="true"><rect /></svg>;
}

export function HeroFull({
  title = "Premium tailoring, brought to your doorstep",
  line = "From business suits to wedding tuxedos, tailored to you in the comfort of your home, hotel or office.",
  photos = [PHOTO.hero],
  cta = { href: "/book/", label: MAIN_ACTION },
  second,
}: Props) {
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
  // with reduced motion the words are shown at once (an empty prop set left them at the server-rendered opacity 0)
  const rise = (d: number) => (still ? { initial: false as const, animate: { opacity: 1, y: 0 } } : { initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }, transition: { duration: 0.9, delay: d, ease } });
  return (
    <section className={`hero hfull hfull--${photos.length}`} data-enter aria-labelledby="hero-h">
      <motion.div className={`hfull__media hfull__media--${photos.length}`} aria-hidden="true" style={{ transformOrigin: "50% 0%" }} {...(still ? {} : { initial: { scale: 1.08 }, animate: ready ? { scale: 1 } : { scale: 1.08 }, transition: { duration: 2.2, ease } })}>
        {photos.map((ph, i) => (
          <img key={ph.src} src={ph.src} srcSet={[...[800, 1200].filter((w) => w < ph.w).map((w) => `${ph.src.replace(/\.webp$/, "")}-${w}.webp ${w}w`), `${ph.src} ${ph.w}w`].join(", ")} sizes={`${Math.round(100 / photos.length)}vw`} alt="" width={ph.w} height={ph.h} fetchPriority={i === 0 ? "high" : undefined} style={{ objectPosition: ph.pos }} />
        ))}
      </motion.div>
      <div className="wrap hfull__text">
        <motion.h1 id="hero-h" {...rise(0.15)}>{title}</motion.h1>
        <motion.p {...rise(0.35)}>{line}</motion.p>
        {cta || second ? (
          <motion.div className="hfull__btns" {...rise(0.5)}>
            {cta ? <a className="hfull__btn" href={cta.href}><Stitch />{cta.label}</a> : null}
            {second ? <a className="hfull__more" href={second.href}>{second.label}<span className="hfull__arrow" aria-hidden="true">&rarr;</span></a> : null}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

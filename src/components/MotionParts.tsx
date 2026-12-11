"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

// Rises a little and fades in once, when it comes on screen.
export function Rise({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "figure" | "p" }) {
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M className={className} initial={still ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </M>
  );
}

// Uncovers a picture from its foot once, when it comes on screen. The outer element is the one watched (a
// clipped element reports no visible area, so it would never count as on screen); the clip is on the inner one.
export function Uncover({ children, delay = 0, className, as = "div", id }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "figure"; id?: string }) {
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M id={id} className={className} initial={still ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="uncover"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </M>
  );
}

// A full-bleed photograph that moves a little slower than the page (parallax) inside its band.
export function ParallaxImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { className, style, ...rest } = props;
  return (
    <div ref={ref} className={className} aria-hidden={rest.alt === "" ? true : undefined}>
      <motion.img {...(rest as object)} style={still ? style : { ...style, y, scale: 1.18 }} />
    </div>
  );
}

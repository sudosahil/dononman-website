"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { PHOTO, type Photo } from "@/lib/site";

// 21st.dev "Scroll media expansion": the photograph starts as a panel beside the words and opens to the full screen.
// The words stay on the pale wall of the photograph. On phones the picture stands above the words and nothing is pinned.
export function OpeningHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const open = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const clipPath = useTransform(open, (v) => `inset(${v * 5}% ${v * 4}% ${v * 7}% ${v * 48}%)`);
  const scale = useTransform(open, [0, 1], [1, 1.06]);
  return (
    <section className="open" ref={ref} aria-labelledby="hero-h">
      <div className="open__stage">
        <motion.div className="open__photo" style={{ clipPath }}>
          <motion.div style={{ scale }}>
            <picture>
              <source media="(max-width: 899px)" srcSet="/photos/hero-campaign-tall-800.webp 800w, /photos/hero-campaign-tall-1200.webp 1200w" sizes="100vw" width={1440} height={1802} />
              <img src={PHOTO.heroCampaign.src} srcSet="/photos/hero-campaign-1200.webp 1200w, /photos/hero-campaign.webp 2400w" sizes="100vw" alt={PHOTO.heroCampaign.alt} width={2400} height={1350} fetchPriority="high" />
            </picture>
          </motion.div>
        </motion.div>
        <div className="wrap open__words">
          <h1 id="hero-h">Premium Tailoring, Brought to Your Doorstep</h1>
          <p>From business suits to wedding tuxedos, experience personalised tailoring in the comfort of your home, hotel or office.</p>
          <div className="actions"><a className="button" href="#fitting">Request a Home Fitting</a><a className="more" href="/demo2/tailoring/">Explore Our Collection</a></div>
        </div>
      </div>
    </section>
  );
}

function Word({ word, at, progress }: { word: string; at: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, at, [0.22, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

// 21st.dev "Text scroll reveal": the sentence inks in as it is read down the page.
export function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return <p className="statement" ref={ref}>{words.map((w, i) => <Word key={i} word={w} at={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />)}</p>;
}

export type Step = { title: string; line: string; photo: Photo };

// 21st.dev "Sticky scroll": the steps pass by a photograph that stays and changes with them.
export function PinnedSteps({ steps }: { steps: Step[] }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const io = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) setOn(items.indexOf(e.target)); }, { rootMargin: "-50% 0px -50% 0px" });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="pin">
      <div className="pin__photo" aria-hidden="true">
        {steps.map((s, i) => <img key={s.title} className={i === on ? "is-on" : undefined} src={s.photo.src} alt="" width={s.photo.w} height={s.photo.h} loading="lazy" style={{ objectPosition: s.photo.pos }} />)}
      </div>
      <ol className="pin__steps" ref={list}>
        {steps.map((s, i) => (
          <li key={s.title} className={i === on ? "is-on" : undefined}>
            <img src={s.photo.src.replace(".webp", "-800.webp")} alt={s.photo.alt} width={s.photo.w} height={s.photo.h} loading="lazy" style={{ objectPosition: s.photo.pos }} />
            <span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

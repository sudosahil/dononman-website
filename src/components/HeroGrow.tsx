"use client";

import { useEffect, useRef } from "react";
import { Pic } from "./Pic";
import { MArrow } from "./kit";
import { MAIN_ACTION, PHOTO } from "@/lib/site";

// The home hero, at Sahil's request (11 Dec 2026): it opens as the dealt split (words left, the green blazer in its
// frame on the right). As the page scrolls through the first screen, the frame grows to fill the whole hero
// and uncovers the beige blazer and the tweed jacket beside it; the words step back and a navy card with the
// workshop line rises. Three real photographs side by side, so none is ever drawn larger than it is.
// Phones, tablets and reduced motion get the split hero at rest (no pin, no growth).
export function HeroGrow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = root.current;
    if (!hero) return;
    const stage = hero;
    const slot = hero.querySelector<HTMLElement>(".grow__slot");
    const frame = hero.querySelector<HTMLElement>(".grow__frame");
    if (!stage || !slot || !frame) return;
    const wide = matchMedia("(min-width: 1024px) and (min-height: 640px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const update = () => {
      raf = 0;
      // the frame exists only once the page has scrolled: at rest the hero is the plain split
      const live = wide.matches && !still.matches && scrollY > 0;
      hero.classList.toggle("is-growing", live);
      if (!live) { frame.removeAttribute("style"); hero.style.removeProperty("--p"); return; }
      // the frame opens over the first 60% of a screen of scroll, as the hero itself moves up
      const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6)));
      const k = ease(p);
      const s = stage.getBoundingClientRect();
      const a = slot.getBoundingClientRect();
      const from = { x: a.left - s.left, y: a.top - s.top, w: a.width, h: a.height };
      // it opens to the full width and ends 104px above the hero foot, so the next section keeps its gap
      const to = { x: 0, y: 0, w: s.width, h: s.height - 104 };
      const lerp = (u: number, v: number) => u + (v - u) * k;
      frame.style.left = `${lerp(from.x, to.x)}px`;
      frame.style.top = `${lerp(from.y, to.y)}px`;
      frame.style.width = `${lerp(from.w, to.w)}px`;
      frame.style.height = `${lerp(from.h, to.h)}px`;
      frame.style.setProperty("--panel", `${from.w}px`);
      hero.style.setProperty("--p", k.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    wide.addEventListener("change", onScroll);
    still.addEventListener("change", onScroll);
    return () => {
      removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll);
      wide.removeEventListener("change", onScroll); still.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = "Custom suit tailoring at your door in Mumbai".split(" ");
  return (
    <section ref={root} className="hero hero--split hero--grow" data-enter aria-labelledby="hero-h">
        <div className="wrap"><div className="hero-text grid hero__grid">
          <div className="hero__text span-5 grow__words">
            <h1 id="hero-h" className="rise" aria-label={words.join(" ")}>
              {words.map((w, i) => <span key={i}><span className="rise__w" aria-hidden="true" style={{ "--i": i } as React.CSSProperties}><span>{w}</span></span>{i < words.length - 1 ? " " : ""}</span>)}
            </h1>
            <p className="hero__lead">A tailor measures you at home or in your office. We make your suit, tuxedo or shirt in our workshop and deliver it in 7 to 10 days.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/book/">{MAIN_ACTION}<MArrow /></a>
              <a className="btn btn--secondary" href="/pricing/">See the prices</a>
            </div>
            <p className="grow__fact"><img src="/logo/bowtie-brass.png" alt="" width={24} height={15} />Home visit ₹700, adjusted against your final invoice</p>
          </div>
          <div className="hero__media span-6 start-7 grow__slot">
            <Pic photo={PHOTO.heroBlazer} priority sizes="(max-width: 1023px) 100vw, 45vw" />
          </div>
        </div></div>
        <div className="grow__frame" aria-hidden="true">
          <div className="grow__strip">
            <img src="/photos/blazer-beige-front-800.webp" alt="" loading="lazy" />
            <img src="/photos/blazer-green-pinstripe-front.webp" alt="" />
            <img src="/photos/blazer-navy-tweed-lining-open.webp" alt="" loading="lazy" />
          </div>
          <div className="grow__note">
            <img src="/logo/bowtie-ivory.png" alt="" width={32} height={20} />
            <p className="grow__line">Every jacket is cut and stitched in our own workshop</p>
            <p className="grow__sub">Measured at your door in Mumbai, Thane and Navi Mumbai</p>
          </div>
        </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { PHOTO, vars, type Photo } from "@/lib/site";

const OCCASIONS: { name: string; line: string; cta: string; href: string; photo: Photo }[] = [
  { name: "Business & Corporate", line: "Business suits, formal shirts and trousers for the modern professional.", cta: "Explore Business Suits", href: "/occasions/business-suits/", photo: PHOTO.occasionBusiness },
  { name: "Weddings", line: "Tuxedos, three-piece suits and Jodhpuri suits for your wedding celebrations.", cta: "Explore Wedding Suits", href: "/occasions/wedding-suits/", photo: PHOTO.occasionWeddings },
  { name: "Evening & Black Tie", line: "Refined tuxedos and dinner jackets for formal evenings and receptions.", cta: "Explore Evening Wear", href: "/occasions/evening-wear/", photo: PHOTO.occasionEvening },
  { name: "Smart Casual", line: "Blazers, sport jackets and trousers for a relaxed yet refined look.", cta: "Explore Smart Casual", href: "/occasions/smart-casual/", photo: PHOTO.occasionCasual },
];
const LAST = OCCASIONS.length - 1;
const STAY = 1300; // ms each photograph stays at least, however fast the page is scrolled

// One screen that stays in place while the page scrolls: each photograph fades away to show the next one behind it.
// Every occasion has the same stretch of scroll. Scrolling only decides which one is due; the photographs then follow one
// at a time, each staying a while, so a quick flick does not skip any and the fade never rests on two faces at once.
export function OccasionFade() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const shown = useRef(0);
  const since = useRef(0);
  const chosen = useRef<number | null>(null); // picked on the bars: go straight there, not past the ones between

  const show = (i: number) => { shown.current = i; since.current = performance.now(); setOn(i); };

  // how far the section has scrolled since it began to hold still, and the stretch each occasion has
  const measure = () => {
    if (!wrap.current || !stage.current) return null;
    const box = wrap.current.getBoundingClientRect();
    return { passed: parseFloat(getComputedStyle(stage.current).top) - box.top, step: (box.height - stage.current.offsetHeight) / OCCASIONS.length, seen: box.bottom > 0 && box.top < innerHeight };
  };

  useEffect(() => {
    let frame = 0;
    let timer = 0;
    const update = () => {
      frame = 0;
      clearTimeout(timer);
      const m = measure();
      if (!m) return;
      const due = Math.min(LAST, Math.max(0, Math.floor(m.passed / m.step)));
      if (chosen.current !== null) { if (due === chosen.current) chosen.current = null; return; }
      if (due === shown.current) return;
      if (!m.seen) { show(due); return; }
      const wait = since.current + STAY - performance.now();
      if (wait <= 0) show(shown.current + Math.sign(due - shown.current));
      timer = window.setTimeout(update, wait > 0 ? wait : STAY);
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    const free = () => { chosen.current = null; };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    window.addEventListener("wheel", free, { passive: true });
    window.addEventListener("touchmove", free, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      window.removeEventListener("wheel", free);
      window.removeEventListener("touchmove", free);
    };
  }, []);

  const goTo = (i: number) => {
    const m = measure();
    if (!m || i === shown.current) return;
    chosen.current = i;
    show(i);
    window.scrollBy({ top: (i + 0.3) * m.step - m.passed, behavior: "smooth" });
  };

  return (
    <section className="fade" ref={wrap} aria-labelledby="occasions-h" style={vars({ "--steps": OCCASIONS.length })}>
      <div className="fade__stage" ref={stage}>
        {OCCASIONS.map((o, i) => {
          const file = o.photo.src.replace(".webp", "");
          return <img key={o.name} className={i < on ? "is-past" : undefined} style={{ zIndex: LAST - i }} src={o.photo.src} srcSet={`${file}-1200.webp 1200w, ${o.photo.src} 2400w`} sizes="(max-width: 899px) 1200px, 100vw" alt={i === on ? o.photo.alt : ""} width={o.photo.w} height={o.photo.h} loading="lazy" />;
        })}
        <div className="fade__panel">
          <h2 id="occasions-h">Tailored for Every Occasion</h2>
          <ul className="fade__texts">
            {OCCASIONS.map((o, i) => (
              <li key={o.name} className={i === on ? "is-on" : undefined}>
                <h3>{o.name}</h3><p>{o.line}</p><a className="more" href={o.href}>{o.cta}</a>
              </li>
            ))}
          </ul>
          <div className="fade__nav">
            {OCCASIONS.map((o, i) => <button key={o.name} type="button" aria-label={`Show ${o.name}`} aria-current={i === on ? "true" : undefined} onClick={() => goTo(i)} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

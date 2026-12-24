"use client";

import { useEffect, useRef, useState } from "react";
import { PHOTO, vars, type Photo } from "@/lib/site";

const OCCASIONS: { name: string; line: string; cta: string; href: string; photo: Photo }[] = [
  { name: "Business & Corporate", line: "Business suits, formal shirts and trousers", cta: "Explore Business Suits", href: "/occasions/business-suits/", photo: PHOTO.occasionBusiness },
  { name: "Weddings", line: "Tuxedos, three-piece suits and Jodhpuri suits", cta: "Explore Wedding Suits", href: "/occasions/wedding-suits/", photo: PHOTO.occasionWeddings },
  { name: "Evening & Black Tie", line: "Tuxedos and dinner jackets", cta: "Explore Tuxedos", href: "/demo/tailoring/#tuxedos", photo: PHOTO.occasionEvening },
  { name: "Smart Casual", line: "Blazers, sport jackets and trousers", cta: "Explore Blazers", href: "/demo/tailoring/#blazers", photo: PHOTO.occasionCasual },
];
const LAST = OCCASIONS.length - 1;
const HOLD = 0.8; // extra scroll on the last photograph, as a share of one step, so it is seen before the page moves on

// One screen that stays in place while the page scrolls: each photograph fades away to show the next one behind it.
// Scrolling only decides which one is on; the fade then finishes by itself, so it never rests on two faces at once.
export function OccasionFade() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  // how far the section has scrolled since it began to hold still, and how far it is to the last photograph
  const measure = () => {
    if (!wrap.current || !stage.current) return null;
    const box = wrap.current.getBoundingClientRect();
    return { passed: parseFloat(getComputedStyle(stage.current).top) - box.top, length: (box.height - stage.current.offsetHeight) * (LAST / (LAST + HOLD)) };
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m) return;
      setOn(Math.round(Math.min(1, Math.max(0, m.passed / m.length)) * LAST));
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);

  const goTo = (i: number) => {
    const m = measure();
    if (m) window.scrollBy({ top: (i / LAST) * m.length - m.passed, behavior: "smooth" });
  };

  return (
    <section className="fade" ref={wrap} aria-labelledby="occasions-h" style={vars({ "--steps": LAST + HOLD })}>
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

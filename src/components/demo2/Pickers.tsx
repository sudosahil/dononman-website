"use client";

import { useRef, useState } from "react";
import { PHOTO, type Photo } from "@/lib/site";

export type Item = { id?: string; name: string; line: string; from?: string; href: string; photo: Photo };
const small = (p: Photo, w: 400 | 800 | 1200) => p.src.replace(".webp", `-${w}.webp`);

// 21st.dev "Interactive image accordion": the panel pointed at or focused opens. On phones it is a row to swipe.
export function Panels({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  return (
    <ul className="panels">
      {items.map((g, i) => (
        <li key={g.name} className={i === on ? "is-on" : undefined}>
          <a href={g.href} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <img src={small(g.photo, 800)} alt={g.photo.alt} width={g.photo.w} height={g.photo.h} loading="lazy" style={{ objectPosition: g.photo.pos }} />
            <span className="panels__text"><strong>{g.name}</strong><span>Stitching from {g.from}</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// 21st.dev "Index list image gallery": large names, and one photograph that follows the name pointed at.
export function IndexList({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="index">
      <ul className="index__list">
        {items.map((o, i) => (
          <li key={o.name} className={i === on ? "is-on" : undefined}>
            <a href={o.href} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <img src={small(o.photo, 400)} alt="" width={400} height={533} loading="lazy" style={{ objectPosition: o.photo.pos }} />
              <strong>{o.name}</strong><span>{o.from ? `from ${o.from}` : o.line}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="index__photo" aria-hidden="true">
        {items.map((o, i) => <img key={o.name} className={i === on ? "is-on" : undefined} src={small(o.photo, 1200)} alt="" width={1200} height={1600} loading={i ? "lazy" : undefined} style={{ objectPosition: o.photo.pos }} />)}
      </div>
    </div>
  );
}

// x and y are percentages of the jacket photograph. TODO(client): production to confirm the choices offered.
const POINTS = [
  { name: "Lapels", line: "Notch, peak or shawl, in the width that suits you.", x: 78.3, y: 27 },
  { name: "Cloth", line: "Chosen from samples at your door, or your own.", x: 92, y: 45 },
  { name: "Pockets", line: "Flap, jetted or patch, outside and inside.", x: 85.5, y: 71 },
  { name: "Lining", line: "Plain and quiet, or a colour only you see.", x: 70, y: 66 },
  { name: "Initials", line: "Your initials, sewn inside the jacket.", x: 58.9, y: 54 },
];

// The points on the jacket and the list beside it are the same five choices.
export function JacketPoints() {
  const [on, setOn] = useState(0);
  return (
    <div className="points">
      <div className="points__frame"><div className="points__photo">
        <img src={PHOTO.craft.src} srcSet="/photos/craft-lining-1200.webp 1200w, /photos/craft-lining.webp 2400w" sizes="(max-width: 899px) 190vw, 100vw" alt={PHOTO.craft.alt} width={PHOTO.craft.w} height={PHOTO.craft.h} loading="lazy" />
        {POINTS.map((p, i) => <button key={p.name} type="button" className={i === on ? "is-on" : undefined} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={p.name} aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={() => setOn(i)} />)}
      </div></div>
      <div className="points__card">
        <h2 id="detail-h">Every Detail, Tailored to You</h2>
        <ul>
          {POINTS.map((p, i) => (
            <li key={p.name} className={i === on ? "is-on" : undefined}>
              <button type="button" aria-expanded={i === on} onClick={() => setOn(i)}>{p.name}</button>
              <div><p>{p.line}</p></div>
            </li>
          ))}
        </ul>
        <a className="more" href="/fabrics-craft/">Explore Our Craftsmanship</a>
      </div>
    </div>
  );
}

// 21st.dev "Editorial testimonial": one quote at a time, large.
export function Quotes({ reviews }: { reviews: readonly { name: string; quote: string }[] }) {
  const [on, setOn] = useState(0);
  const go = (d: number) => setOn((on + d + reviews.length) % reviews.length);
  return (
    <div className="say">
      <div className="say__quotes" aria-live="polite">
        {reviews.map((r, i) => <figure key={r.name} className={i === on ? "is-on" : undefined} aria-hidden={i !== on}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}, on Google</figcaption></figure>)}
      </div>
      <div className="say__nav">
        <Arrow back label="Previous review" onClick={() => go(-1)} /><Arrow label="Next review" onClick={() => go(1)} />
        <span aria-hidden="true">{reviews.map((r, i) => <i key={r.name} className={i === on ? "is-on" : undefined} />)}</span>
      </div>
    </div>
  );
}

function Arrow({ back, label, onClick }: { back?: boolean; label: string; onClick: () => void }) {
  return <button className="arrow" type="button" aria-label={label} onClick={onClick}><svg viewBox="0 0 20 20" aria-hidden="true"><path d={back ? "M16 10H4m5-5-5 5 5 5" : "M4 10h12m-5-5 5 5-5 5"} /></svg></button>;
}

// 21st.dev "Case studies" row: slides by swipe, by the arrows or by the keyboard.
export function Rail({ items, label }: { items: Item[]; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const go = (d: number) => row.current?.scrollBy({ left: d * ((row.current.firstElementChild?.clientWidth ?? 400) + 12), behavior: "smooth" });
  return (
    <div className="rail">
      <div className="wrap rail__nav"><Arrow back label={`Previous, ${label}`} onClick={() => go(-1)} /><Arrow label={`Next, ${label}`} onClick={() => go(1)} /></div>
      <ul ref={row} tabIndex={0} aria-label={label}>
        {items.map((g) => (
          <li key={g.name} id={g.id}><a href={g.href}>
            <span className="rail__photo"><img src={small(g.photo, 800)} alt={g.photo.alt} width={g.photo.w} height={g.photo.h} loading="lazy" style={{ objectPosition: g.photo.pos }} /></span>
            <h3>{g.name}</h3><p>{g.line}</p><p className="card__price">Stitching from {g.from}</p>
          </a></li>
        ))}
      </ul>
    </div>
  );
}

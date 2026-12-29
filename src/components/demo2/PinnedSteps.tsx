"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/site";

export type Step = { title: string; line: string; photo: Photo; clip?: string };

// A short silent film in place of a photograph. It loads and plays only while it is on the screen, and stays a still
// picture for visitors who ask for less movement.
function Clip({ src, photo, className, hidden, playing = true }: { src: string; photo: Photo; className?: string; hidden?: boolean; playing?: boolean }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = film.current;
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => undefined); else el.pause(); });
    io.observe(el);
    return () => { io.disconnect(); el.pause(); };
  }, [playing]);
  return <video ref={film} className={className} src={src} poster={photo.src} width={photo.w} height={photo.h} style={{ objectPosition: photo.pos }} muted loop playsInline preload="none" aria-label={hidden ? undefined : photo.alt} />;
}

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
        {steps.map((s, i) => s.clip ? <Clip key={s.title} src={s.clip} photo={s.photo} className={i === on ? "is-on" : undefined} playing={i === on} hidden /> : <img key={s.title} className={i === on ? "is-on" : undefined} src={s.photo.src} alt="" width={s.photo.w} height={s.photo.h} loading="lazy" style={{ objectPosition: s.photo.pos }} />)}
      </div>
      <ol className="pin__steps" ref={list}>
        {steps.map((s, i) => (
          <li key={s.title} className={i === on ? "is-on" : undefined}>
            {s.clip ? <Clip src={s.clip} photo={s.photo} /> : <img src={s.photo.src.replace(".webp", "-800.webp")} alt={s.photo.alt} width={s.photo.w} height={s.photo.h} loading="lazy" style={{ objectPosition: s.photo.pos }} />}
            <h3>{s.title}</h3><p>{s.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

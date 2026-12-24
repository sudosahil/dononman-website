"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/site";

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
            <h3>{s.title}</h3><p>{s.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

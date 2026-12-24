"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT, collection, occasions, type DemoBase, type DemoLink } from "./menu";

const Links = ({ links }: { links: readonly DemoLink[] }) => <ul>{links.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>;

// Sticky header. Panels open on hover or on a press of their button; Escape, a link or a press outside closes them.
export function DemoHeader({ base = "/demo", logo = "/logo/dononman-wordmark.png", tools }: { base?: DemoBase; logo?: string; tools?: React.ReactNode }) {
  const COLLECTION = collection(base);
  const OCCASIONS = occasions(base);
  const FITTING = `${base}/home/#fitting`;
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, []);

  const panel = (id: string, label: string, body: React.ReactNode, wide = false) => (
    <li
      className={wide ? "top__wide" : "top__drop"}
      onPointerEnter={(e: React.PointerEvent) => { if (e.pointerType === "mouse") setOpen(id); }}
      onPointerLeave={(e: React.PointerEvent) => { if (e.pointerType === "mouse") setOpen(null); }}
    >
      <button type="button" aria-expanded={open === id} aria-controls={`menu-${id}`} onClick={(e: React.MouseEvent<HTMLButtonElement>) => setOpen(open === id && e.detail === 0 ? null : id)}>
        {label}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
      </button>
      <div className="top__panel" id={`menu-${id}`} hidden={open !== id}>{body}</div>
    </li>
  );
  const menu = open === "menu";

  return (
    <header className="top" ref={root} onClick={(e: React.MouseEvent<HTMLElement>) => { if ((e.target as Element).closest("a")) setOpen(null); }}>
      <div className="wrap top__bar">
        <a className="top__logo" href={`${base}/home/`}><img src={logo} alt="Dononman, home" width={640} height={89} /></a>
        <nav className="top__nav" aria-label="Main">
          <ul>
            {panel("collection", "Our Collection", (
              <div className="wrap mega">
                {COLLECTION.map((c) => <div key={c.title}><p>{c.title}</p><Links links={c.links} /></div>)}
                <a className="mega__photo" href={`${base}/tailoring/#three-piece-suits`}><img src="/photos/tile-three-piece-400.webp" alt="" width={400} height={533} fetchPriority="low" /><span>Three-Piece Suits</span></a>
              </div>
            ), true)}
            {panel("occasions", "Occasions", <Links links={OCCASIONS} />)}
            <li><a href="/how-it-works/">How It Works</a></li>
            <li><a href="/fabrics-craft/">Fabrics &amp; Craft</a></li>
            <li><a href="/pricing/">Pricing</a></li>
            {panel("about", "About Us", <Links links={ABOUT} />)}
          </ul>
        </nav>
        {tools}
        <a className="button top__cta" href={FITTING}>Request a Home Fitting</a>
        <button className="top__toggle" type="button" aria-expanded={menu} aria-controls="menu-phone" onClick={() => setOpen(menu ? null : "menu")}>{menu ? "Close" : "Menu"}</button>
      </div>
      <nav className="sheet" id="menu-phone" aria-label="Menu" hidden={!menu}>
        <details><summary>Our Collection</summary>{COLLECTION.map((c) => <div key={c.title}><p>{c.title}</p><Links links={c.links} /></div>)}</details>
        <details><summary>Occasions</summary><Links links={OCCASIONS} /></details>
        <a href="/how-it-works/">How It Works</a>
        <a href="/fabrics-craft/">Fabrics &amp; Craft</a>
        <a href="/pricing/">Pricing</a>
        <details><summary>About Us</summary><Links links={ABOUT} /></details>
        <a className="button" href={FITTING}>Request a Home Fitting</a>
      </nav>
    </header>
  );
}

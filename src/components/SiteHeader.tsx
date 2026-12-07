"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { sitePath } from "@/lib/site";

const LEFT = [
  { href: "/tailoring/", label: "Tailoring" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/fabrics-craft/", label: "Fabrics & craft" },
] as const;
const RIGHT = [
  { href: "/pricing/", label: "Pricing" },
  { href: "/client-stories/", label: "Stories" },
] as const;

export function SiteHeader() {
  const path = sitePath(usePathname());
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    const onScroll = () => {
      const under = document.elementsFromPoint(window.innerWidth / 2, 12).find((el) => el.closest("main, footer"));
      setLight(under ? !under.closest(".on-ink, .hero, .phead, .footer, .closing, .cat") : false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const link = (item: { href: string; label: string }) => (
    <a key={item.href} className="nav__link" href={item.href} aria-current={path === item.href ? "page" : undefined}>{item.label}</a>
  );

  return (
    <>
      <header className={`nav${light && !open ? " is-light" : ""}${open ? " is-open" : ""}`}>
        <a className="skip" href="#top">Skip to content</a>
        <div className="wrap nav__bar">
          <a className="nav__logo logo" href="/" aria-label="Dononman, home" />
          <nav className="nav__side nav__side--mid" aria-label="Main">{[...LEFT, ...RIGHT].map(link)}</nav>
          <div className="nav__side nav__side--right">
            <a className="btn nav__cta" href="/book/">Book a fitting</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>
      </header>
      <div className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        {[...LEFT, ...RIGHT].map((item) => (
          <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
        <a className="btn btn--solid" href="/book/" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Request a home fitting</a>
      </div>
    </>
  );
}

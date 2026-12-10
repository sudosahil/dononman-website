"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MAIN_ACTION, NAV, sitePath } from "@/lib/site";

export function SiteHeader() {
  const path = sitePath(usePathname());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`nav${open ? " is-open" : ""}`}>
        <div className="wrap nav__bar">
          <a className="skip" href="#top">Skip to content</a>
          <a className="logo" href="/" aria-label="Dononman, home" />
          <nav className="nav__links" aria-label="Main">
            {NAV.map((item) => (
              <a key={item.href} className="nav__link" href={item.href} aria-current={path === item.href ? "page" : undefined}>{item.label}</a>
            ))}
          </nav>
          <a className="btn" href="/book/">{MAIN_ACTION}</a>
          <button className="nav__toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>
      </header>
      <nav id="menu" className={`menu${open ? " is-open" : ""}`} aria-label="Menu" aria-hidden={!open}>
        {NAV.map((item) => (
          <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
        <a className="btn" href="/book/" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{MAIN_ACTION}</a>
      </nav>
    </>
  );
}

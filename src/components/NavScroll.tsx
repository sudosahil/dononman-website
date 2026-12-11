"use client";

import { useEffect } from "react";

// On the home page the nav lies over the hero card, clear, its links in a glass pill. Once the hero has
// scrolled away it turns into the solid bar.
export function NavScroll() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("header.nav");
    const hero = document.querySelector<HTMLElement>(".hfull, .hcard");
    if (!nav || !hero) return;
    nav.classList.add("nav--over");
    const update = () => nav.classList.toggle("is-solid", hero.getBoundingClientRect().bottom < 96);
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); nav.classList.remove("nav--over", "is-solid"); };
  }, []);
  return null;
}

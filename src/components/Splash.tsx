"use client";

import { useEffect, useRef } from "react";

/** Loading screen: the logo alone fades in on a plain ground, then flies into the navbar. Once per session. */
export function Splash() {
  const screen = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const overlay = screen.current;
    const mark = logo.current;
    if (!html.classList.contains("splash") || !overlay || !mark) return;
    try { sessionStorage.setItem("dm-splash", "1"); } catch { /* private mode */ }

    const finish = () => { html.classList.remove("splash"); overlay.remove(); };
    const timers: number[] = [];
    timers.push(window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(".nav__logo");
      if (!target || !target.getBoundingClientRect().width) return finish();
      const from = mark.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const base = mark.offsetWidth;
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const endColour = getComputedStyle(target).color;
      overlay.classList.add("is-leaving");
      const fly = mark.animate(
        [
          { transform: "translate(0, 0) scale(2.6)", color: "#ffffff" },
          { transform: `translate(${dx}px, ${dy}px) scale(${to.width / base})`, color: endColour },
        ],
        { duration: 1000, easing: "cubic-bezier(.65, 0, .25, 1)", fill: "forwards" },
      );
      fly.onfinish = () => {
        html.classList.add("splash-landed");
        timers.push(window.setTimeout(finish, 120));
      };
    }, 1600));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <div className="splash-screen" ref={screen} aria-hidden="true">
      <div className="splash__logo" ref={logo} />
    </div>
  );
}

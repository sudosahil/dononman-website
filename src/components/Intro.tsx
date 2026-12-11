"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion";

// The opening (Sahil, 11 Dec 2026): on the first page of a visit, the gold thread film plays full screen
// (public/intro/skeleton.mp4: a needle threads a bow tie and the DONONMAN wordmark appears). When the wordmark
// has formed, a matching gold logo takes its place, shrinks and flies into the nav's logo, turning navy, while
// the black lifts off the site. Once per visit; a click, a key or the Skip button ends it; reduced motion and
// a returning visit skip it entirely (the head script decides before the first paint: html.intro).
const KEY = "dn-intro-seen";

export function Intro() {
  const [on, setOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro")) setOn(true);
  }, []);

  useEffect(() => {
    if (!on) return;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }
      document.documentElement.classList.remove("intro", "intro--lifting");
      window.dispatchEvent(new Event("intro:done"));
      setOn(false);
    };

    const fly = async () => {
      if (done.current) return;
      const el = root.current, v = video.current, l = logo.current;
      const target = document.querySelector<HTMLImageElement>("header.nav .logo-img .logo-ink");
      if (!el || !v || !l || !target) return finish();
      // where the wordmark sits in the film: centred, about 78% of the film's width
      const vr = v.getBoundingClientRect();
      const w0 = vr.width * 0.78, h0 = w0 * (89 / 640);
      const x0 = vr.left + (vr.width - w0) / 2, y0 = vr.top + vr.height * 0.5 - h0 / 2;
      const t = target.getBoundingClientRect();
      Object.assign(l.style, { left: `${x0}px`, top: `${y0}px`, width: `${w0}px`, height: `${h0}px`, opacity: "1" });
      await animate(v, { opacity: 0 }, { duration: 0.35 });
      // the black layer the head script laid before the first paint lifts with the film's own ground
      document.documentElement.classList.add("intro--lifting");
      const ease = [0.65, 0, 0.35, 1] as const;
      await Promise.all([
        animate(l, { left: `${t.left}px`, top: `${t.top}px`, width: `${t.width}px`, height: `${t.height}px` }, { duration: 1.1, ease }),
        // gold while it crosses the black, navy as the white page shows through
        animate(l.querySelector(".intro__gold") as Element, { opacity: 0 }, { duration: 0.4, delay: 0.75, ease }),
        animate(el, { backgroundColor: "rgba(0,0,0,0)" }, { duration: 0.7, delay: 0.05, ease }),
      ]);
      finish();
    };

    const v = video.current;
    const skip = () => fly();
    const onKey = () => fly();
    v?.addEventListener("ended", fly);
    // the wordmark has formed by about 3.2s; start the flight a moment before the film's last frame
    const onTime = () => { if (v && v.currentTime >= 3.4) { v.removeEventListener("timeupdate", onTime); fly(); } };
    v?.addEventListener("timeupdate", onTime);
    // React does not write the muted attribute, and an unmuted film may not autoplay: set it on the element itself
    if (v) { v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute("muted", ""); }
    v?.play().catch(() => fly());
    const guard = setTimeout(fly, 6000);
    window.addEventListener("keydown", onKey);
    root.current?.addEventListener("click", skip);
    return () => { clearTimeout(guard); window.removeEventListener("keydown", onKey); v?.removeEventListener("ended", fly); v?.removeEventListener("timeupdate", onTime); };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={root} className="intro" role="dialog" aria-label="Dononman" aria-live="off">
      <video ref={video} className="intro__film" src="/intro/skeleton.mp4" muted playsInline preload="auto" aria-hidden="true" />
      <div ref={logo} className="intro__logo" aria-hidden="true">
        <img className="intro__gold" src="/logo/dononman-wordmark-gold.png" alt="" />
        <img className="intro__navy" src="/logo/dononman-wordmark.png" alt="" />
      </div>
      {/* a click anywhere, the Skip button included, starts the logo's flight at once */}
      <button type="button" className="intro__skip">Skip</button>
    </div>
  );
}

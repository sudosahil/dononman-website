"use client";

import { useEffect, useState } from "react";
import type { DemoBase } from "./menu";

// The phone's booking button. It stays away while another booking button or the form is on the screen.
export function StickyCta({ base = "/demo" }: { base?: DemoBase }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }
      setShow(seen.size === 0);
    });
    document.querySelectorAll(".hero, .open, .indexhero, #fitting, .closing, .foot").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <a className="stickycta button" href={`${base}/home/#fitting`} hidden={!show}>Request a Home Fitting</a>;
}

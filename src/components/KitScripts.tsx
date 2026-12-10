"use client";

import { useEffect } from "react";

// Runs the taste-skill kit (public/assets) after React has hydrated, so the kit's changes to the page
// (the phone menu, the peek list, the moments, the hover layer) are never undone by hydration.
export function KitScripts() {
  useEffect(() => {
    const load = new Function("u", "return import(u)") as (u: string) => Promise<unknown>;
    ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"].forEach((u) => { load(u).catch(() => {}); });
  }, []);
  return null;
}

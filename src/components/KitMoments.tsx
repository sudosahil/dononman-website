"use client";

import { useEffect } from "react";

type Kit = { mountAll: () => Promise<unknown> };

// Mounts the taste-skill moment kit (public/kit/moments) after React has hydrated the page, so the moment's
// word spans are never thrown away by hydration. Without script the statement stays plain ink.
export function KitMoments() {
  useEffect(() => {
    (window as unknown as { __momentsManual?: boolean }).__momentsManual = true;
    const load = new Function("u", "return import(u)") as (u: string) => Promise<Kit>;
    load("/kit/moments/moments.js").then((m) => m.mountAll()).catch(() => {});
  }, []);
  return null;
}

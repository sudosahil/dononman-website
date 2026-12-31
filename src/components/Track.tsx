"use client";

import { useEffect } from "react";
import { GA_ID, GTM_ID, META_PIXEL_ID } from "@/lib/site";
import { visit } from "@/lib/visit";

type Queue = { (...args: unknown[]): void; queue: unknown[][]; loaded: boolean; version: string; callMethod?: (...args: unknown[]) => void };
type Tracked = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: Queue; _fbq?: Queue };

// The page events of the plan (section 26.2), by address.
const VIEWS: [RegExp, string][] = [
  [/^\/tailoring\/.+/, "view_product"], [/^\/(tailoring|occasions)\//, "view_collection"], [/^\/pricing\//, "view_pricing"],
  [/^\/fabrics(-craft)?\//, "view_fabrics"], [/^\/locations\//, "view_location"],
];

// Only the real site counts visits. On staging and on a developer's machine nothing is loaded, so tests never reach the
// client's reports; opening a page there with ?tracking=on switches it on for that tab, to check it with Tag Assistant.
function isCounted(): boolean {
  if (/^(www\.)?dononman\.com$/.test(location.hostname)) return true;
  try {
    if (new URLSearchParams(location.search).get("tracking") === "on") sessionStorage.setItem("dn-tracking", "on");
    return sessionStorage.getItem("dn-tracking") === "on";
  } catch {
    return false;
  }
}

const addScript = (src: string) => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); };

// Tag Manager brings GA4 with it, which counts page views, scrolls, outbound clicks and form_start by itself. The Pixel counts only what is named here:
// autoConfig is off, so it does not also report button clicks and form fields.
function load() {
  const w = window as unknown as Tracked;
  if (w.gtag) return;
  const layer = (w.dataLayer ??= []);
  w.gtag = function gtag() { layer.push(arguments); }; // eslint-disable-line prefer-rest-params -- Google reads only an arguments object
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);

  const fbq = ((...args: unknown[]) => { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args); }) as Queue;
  Object.assign(fbq, { queue: [], loaded: true, version: "2.0", push: fbq });
  w.fbq = w._fbq = fbq;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

// GA4 ignores an event that does not name it (send_to), because Tag Manager loaded it.
// Names and pages only: never a detail that a visitor typed. A stored enquiry is also a "Lead" for Meta.
export function sendEvent(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as Tracked;
  w.gtag?.("event", name, { ...params, send_to: GA_ID });
  if (name === "generate_lead") w.fbq?.("track", "Lead");
}

export function Track() {
  useEffect(() => {
    visit();
    if (isCounted()) load();
    const view = VIEWS.find(([re]) => re.test(location.pathname));
    if (view) sendEvent(view[1], { page_path: location.pathname });
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) sendEvent("phone_click", { link_url: href });
      else if (href.includes("wa.me")) sendEvent("whatsapp_click", { page_path: location.pathname });
      else if (href.startsWith("/book/")) sendEvent("booking_click", { page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

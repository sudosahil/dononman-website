"use client";

import { useEffect } from "react";
import Script from "next/script";
import { visit } from "@/lib/visit";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

// GA4 is loaded only when NEXT_PUBLIC_GA_ID is set. TODO(client): the GA4 measurement ID.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// Google Tag Manager carries Meta Pixel, Google Ads and Clarity when the team sets them up. TODO(client): the GTM ID.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// The page events of the plan (section 26.2), by address.
const VIEWS: [RegExp, string][] = [
  [/^\/tailoring\/.+/, "view_product"], [/^\/(tailoring|occasions)\//, "view_collection"], [/^\/pricing\//, "view_pricing"],
  [/^\/fabrics(-craft)?\//, "view_fabrics"], [/^\/locations\//, "view_location"],
];

// Names and pages only: never a detail that a visitor typed. With both IDs set, GTM must not carry the same GA4 property,
// or each event counts twice.
export function sendEvent(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  if (w.gtag) w.gtag("event", name, params);
  if (GTM_ID) (w.dataLayer ??= []).push({ event: name, ...params });
}

export function Track() {
  useEffect(() => {
    visit();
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

  return (
    <>
      {GTM_ID ? <Script id="gtm" strategy="afterInteractive">{`(function(w,d,i){w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(s)})(window,document,'${GTM_ID}')`}</Script> : null}
      {GA_ID ? <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
      </> : null}
    </>
  );
}

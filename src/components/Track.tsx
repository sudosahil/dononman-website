"use client";

import { useEffect } from "react";
import Script from "next/script";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

// GA4 is loaded only when NEXT_PUBLIC_GA_ID is set. TODO(client): the GA4 measurement ID.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function sendEvent(name: string, params: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}

export function Track() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) sendEvent("phone_click", { link_url: href });
      else if (href.includes("wa.me")) sendEvent("whatsapp_click", { link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}

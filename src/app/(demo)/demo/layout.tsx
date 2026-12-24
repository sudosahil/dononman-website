import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { DemoFooter } from "@/components/demo/DemoFooter";
import { DemoHeader } from "@/components/demo/DemoHeader";
import { Social } from "@/components/demo/Social";
import { StickyCta } from "@/components/demo/StickyCta";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/site";
import "./demo.css";

// The design of the client's plan (Dononman_Website_Plan_Final, 23 Dec 2026) shown on two pages only: /demo/home/ and
// /demo/tailoring/. It has its own layout, font and CSS, so nothing here can change the live pages.
// latin-ext carries the rupee sign; the browser fetches it only where the sign is used.
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: { index: false, follow: false }, icons: { icon: "/icon.png" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14224f" };

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={montserrat.variable}>
      <body>
        <a className="skip" href="#top">Skip to content</a>
        <div className="strip"><div className="wrap"><a href={PHONE_TEL}>{PHONE_DISPLAY}</a><Social /></div></div>
        <DemoHeader />
        <main id="top">{children}</main>
        <DemoFooter />
        <StickyCta />
      </body>
    </html>
  );
}

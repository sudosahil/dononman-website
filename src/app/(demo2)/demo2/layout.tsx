import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import { Intro } from "@/components/Intro";
import { DemoFooter } from "@/components/demo/DemoFooter";
import { DemoHeader } from "@/components/demo/DemoHeader";
import { StickyCta } from "@/components/demo/StickyCta";
import { BOOT } from "@/components/demo2/boot";
import { ThemeToggle } from "@/components/demo2/ThemeToggle";
import { SITE_URL } from "@/lib/site";
import "../../(demo)/demo/demo.css";
import "./demo2.css";

// Sahil's version (24 Dec 2026): Sahil's own site (hero, film, tiles, teal band, black on white) carrying the client's plan
// (menu, text, prices, form), with a new typeface, a dark mode and a few ideas from 21st.dev. demo.css holds the shared base.
const text = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font", display: "swap" });
const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--serif", display: "swap" });


export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: { index: false, follow: false }, icons: { icon: "/icon.png" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function Demo2Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <a className="skip" href="#top">Skip to content</a>
        <DemoHeader base="/demo2" logo="/logo/dononman-wordmark-black.png" tools={<ThemeToggle />} />
        <main id="top">{children}</main>
        <DemoFooter base="/demo2" />
        <StickyCta base="/demo2" />
        <Intro logoAt=".top__logo img" />
      </body>
    </html>
  );
}

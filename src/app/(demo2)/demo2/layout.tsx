import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import { DemoFooter } from "@/components/demo/DemoFooter";
import { DemoHeader } from "@/components/demo/DemoHeader";
import { StickyCta } from "@/components/demo/StickyCta";
import { THEME_SCRIPT, ThemeToggle } from "@/components/demo2/ThemeToggle";
import { SITE_URL } from "@/lib/site";
import "../../(demo)/demo/demo.css";
import "./demo2.css";

// Sahil's version (24 Dec 2026): the client's plan as in /demo, with Sahil's Bodoni headings and edge-to-edge
// tiles, centred text, a dark mode, and layout ideas from 21st.dev, written here by hand. demo.css holds the shared base.
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font", display: "swap" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], variable: "--serif", display: "swap", adjustFontFallback: false });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: { index: false, follow: false }, icons: { icon: "/icon.png" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14224f" };

export default function Demo2Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${montserrat.variable} ${bodoni.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a className="skip" href="#top">Skip to content</a>
        <DemoHeader base="/demo2" tools={<ThemeToggle />} />
        <main id="top">{children}</main>
        <DemoFooter base="/demo2" />
        <StickyCta base="/demo2" />
      </body>
    </html>
  );
}

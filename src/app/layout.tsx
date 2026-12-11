import type { Metadata, Viewport } from "next";
import { Playfair_Display, Instrument_Sans } from "next/font/google";
import { Footer } from "@/components/kit";
import { KitScripts } from "@/components/KitScripts";
import { Track } from "@/components/Track";
import { JsonLd } from "@/components/JsonLd";
import { EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

// The dealt pairing (start.mjs brand, instrument-serif), self-hosted by next/font as brief 4.3 asks.
// Bold display face (Sahil, 11 Dec 2026): Playfair Display, a high-contrast serif that holds its shape at 600 to 700.
const display = Playfair_Display({ subsets: ["latin"], variable: "--nf-display", display: "swap", style: ["normal", "italic"], adjustFontFallback: false });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--nf-text", display: "swap", axes: ["wdth"], adjustFontFallback: false });

const TITLE = "Dononman: custom suit tailoring at your door in Mumbai";
const DESCRIPTION =
  "A tailor measures you at home or in your office, and Dononman makes your suit, tuxedo or shirt in its workshop and delivers it. Mumbai, Thane and Navi Mumbai.";

// Staging stays out of search until launch. Set NEXT_PUBLIC_INDEXABLE=1 for the production build.
const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "1";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Dononman" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png" },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_IN", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
  // TODO(client): Search Console and Bing verification codes
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f5f2eb" };

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/logo/dononman-logo.png`, email: EMAIL, telephone: "+918879121121" },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#org` } },
    {
      "@type": "Tailor",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/share.jpg`,
      logo: `${SITE_URL}/logo/dononman-logo.png`,
      telephone: "+918879121121",
      email: EMAIL,
      description: "Custom suit tailoring at the client's door: a tailor measures at home or office, garments are made in the Dononman workshop.",
      address: { "@type": "PostalAddress", addressLocality: "Sewri, Mumbai", addressRegion: "Maharashtra", postalCode: "400015", addressCountry: "IN" },
      areaServed: ["Mumbai", "Thane", "Navi Mumbai"],
      // TODO(client): openingHours and the street address (question 7). No AggregateRating until confirmed.
    },
  ],
};

// The kit's palette as start.mjs brand printed it (the logo's navy as the one accent, an ivory ground),
// the faces pointed at next/font's self-hosted files.
const ROOT = `:root {
  --p-bg: #f5f2eb; --p-surface: #e9e3d6; --p-ink: #14161d; --p-muted: #5a5c63;
  --p-accent: #0d204b; --p-accent-ink: #f5f2eb; --p-action: #0d204b; --p-action-ink: #f5f2eb;
  --p-inv-bg: #14161d; --p-inv-surface: #212229; --p-inv-ink: #f5f2eb; --p-inv-muted: #969695;
  --p-inv-accent: #f5f2eb; --p-inv-accent-ink: #14161d; --p-inv-action: #f5f2eb; --p-inv-action-ink: #14161d;
  --font-display: var(--nf-display), "Playfair Display", Georgia, serif;
  --font-text: var(--nf-text), "Instrument Sans", system-ui, sans-serif;
  --display-weight: 600;
  --display-tracking: -0.012em;
  --display-tracking-xl: -0.016em;
  --ly-scale: 1.12;
}`;

const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-type="service" data-radius="sharp" data-buttons="arrow" data-motion="" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        {/* the page CSS loads after the kit, so it wins over the kit where it says so */}
        <link rel="stylesheet" href="/site.css" />
        <style dangerouslySetInnerHTML={{ __html: ROOT }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body suppressHydrationWarning>
        {/* type: service · deal: hero split (re-dealt from photo: the client's photographs are 1200px wide at most),
            nav nav-mega, close close-type, footer footer-columns (re-dealt from footer-visit: there is no shop door),
            rhythm space, buttons arrow, mark: the client's own logo · moments: pinned-chapters (home #process),
            picture-develops (home #prices) */}
        {children}
        <Footer />
        <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="/book/">Request a home fitting</a></nav>
        <KitScripts />
        <Track />
        <JsonLd data={SCHEMA} />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { Footer } from "@/components/kit";
import { KitScripts } from "@/components/KitScripts";
import { Intro } from "@/components/Intro";
import { Track } from "@/components/Track";
import { JsonLd } from "@/components/JsonLd";
import { EMAIL, SITE_NAME, SITE_URL, STREET_ADDRESS } from "@/lib/site";

// The dealt pairing (start.mjs brand, instrument-serif), self-hosted by next/font as brief 4.3 asks.
// Canali's type (Sahil's pick, 11 Dec 2026): Bodoni Moda at its regular weight for headings, Jost for text.
const display = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--nf-display", display: "swap", adjustFontFallback: false });
const text = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--nf-text", display: "swap", adjustFontFallback: false });

const TITLE = "Dononman: bespoke suits, tailored at your door";
const DESCRIPTION =
  "A tailor measures you at your home, hotel or office. Your suit, tuxedo or shirt is cut and stitched in the Dononman workshop and brought back to your door.";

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

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0d204b" };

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
      description: "Bespoke tailoring at the client's door: a tailor measures at home, hotel or office, and garments are made in the Dononman workshop.",
      address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Mumbai", addressRegion: "Maharashtra", postalCode: "400015", addressCountry: "IN" },
      areaServed: ["Mumbai", "Thane", "Navi Mumbai", "Pune"], // TODO(client): confirm Pune
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "21:00" },
      sameAs: ["https://www.instagram.com/donon_man/", "https://www.facebook.com/Dononmanmenstailoratdoorstep/"],
      // Hours from dononman.com/get-in-touch (19 Dec 2026). No AggregateRating until confirmed.
    },
  ],
};

// Dononman's brand colours (team feedback, 19 Dec 2026, section 1): navy for buttons, headings, nav and footer;
// warm ivory for section grounds and forms; gold for dividers, icons and small highlights; charcoal for text; white.
const ROOT = `:root {
  --navy: #0d204b; --navy-2: #172c5e; --ivory: #f7f3ea; --ivory-2: #efe7d6; --gold: #b4975a; --gold-lt: #d4bc85; --charcoal: #2e2e30;
  --p-bg: #ffffff; --p-surface: #f7f3ea; --p-ink: #2e2e30; --p-muted: #5a5a5e;
  --p-accent: #0d204b; --p-accent-ink: #ffffff; --p-action: #0d204b; --p-action-ink: #ffffff;
  --p-inv-bg: #0d204b; --p-inv-surface: #172c5e; --p-inv-ink: #ffffff; --p-inv-muted: #c9cfdd;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #0d204b; --p-inv-action: #ffffff; --p-inv-action-ink: #0d204b;
  --font-display: var(--nf-display), "Bodoni Moda", Georgia, serif;
  --font-text: var(--nf-text), "Jost", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.012em;
  --display-tracking-xl: -0.016em;
  --ly-scale: 1.12;
}`;

// The opening film plays on the first page of a visit only, and never under reduced motion (components/Intro.tsx).
const INTRO = "try{if(!sessionStorage.getItem('dn-intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}";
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
        <script dangerouslySetInnerHTML={{ __html: INTRO + ENTER }} />
        <link rel="preload" href="/intro/skeleton.mp4" as="video" type="video/mp4" />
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
        <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="/book/">Request a Home Fitting</a></nav>
        <Intro />
        <KitScripts />
        <Track />
        <JsonLd data={SCHEMA} />
      </body>
    </html>
  );
}

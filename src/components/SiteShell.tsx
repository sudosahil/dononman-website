import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { DemoFooter } from "@/components/demo/DemoFooter";
import { StickyCta } from "@/components/demo/StickyCta";
import { Intro } from "@/components/Intro";
import { Track } from "@/components/Track";
import { JsonLd } from "@/components/JsonLd";
import { EMAIL, SITE_NAME, SITE_URL, SOCIALS, STREET_ADDRESS } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import "@/app/(demo)/demo/demo.css";
import "./inner.css";

// The html, head and frame of every page of the site; the 404 page uses it too, as it sits outside the site's layout.
// Its design is the client's demo (Sahil, 28 Dec 2026): navy, ivory and gold, Montserrat. latin-ext carries the rupee sign.
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font", display: "swap" });

const TITLE = "Bespoke Suit Tailor in Mumbai at Your Doorstep | Dononman";
const DESCRIPTION =
  "Discover bespoke and made-to-measure suits, tuxedos and blazers in Mumbai. Our master tailor visits your home, hotel or office. Request a home fitting.";

// Staging stays out of search until launch. Set NEXT_PUBLIC_INDEXABLE=1 for the production build.
const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "1";

export const siteMetadata: Metadata = {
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

export const siteViewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#14224f" };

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
      description: "Bespoke and made-to-measure tailoring at the client's door: a tailor measures at home, hotel or office, and garments are made in the Dononman workshop.",
      address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Mumbai", addressRegion: "Maharashtra", postalCode: "400015", addressCountry: "IN" },
      areaServed: PLACES.map((p) => ({ "@type": "City", name: p.name })),
      // the hours of the Google Business Profile; home appointments start at 10 am (HOURS in lib/site.ts)
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" },
      sameAs: SOCIALS.map((s) => s.href),
      // No AggregateRating until Dononman confirms the figure.
    },
  ],
};

// The opening film plays on the first page of a visit only, and never under reduced motion (components/Intro.tsx).
const INTRO = "try{if(!sessionStorage.getItem('dn-intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={montserrat.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO }} />
        <a className="skip" href="#top">Skip to content</a>
        {children}
        <DemoFooter base="" />
        <StickyCta base="" />
        <Intro logoAt=".top__logo img" ink="/logo/dononman-wordmark.png" />
        <Track />
        <JsonLd data={SCHEMA} />
      </body>
    </html>
  );
}

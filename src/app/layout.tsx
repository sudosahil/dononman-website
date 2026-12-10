import type { Metadata, Viewport } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./luxury.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Track } from "@/components/Track";
import { JsonLd } from "@/components/JsonLd";
import { EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

const display = Newsreader({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["opsz"], adjustFontFallback: false });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text", display: "swap", adjustFontFallback: false });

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
  // TODO(client): Search Console and Bing verification codes
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f3efe6" };

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.png`, email: EMAIL, telephone: "+918879121121" },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#org` } },
    {
      "@type": "Tailor",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/share.jpg`,
      telephone: "+918879121121",
      email: EMAIL,
      description: "Custom suit tailoring at the client's door: a tailor measures at home or office, garments are made in the Dononman workshop.",
      address: { "@type": "PostalAddress", addressLocality: "Sewri, Mumbai", addressRegion: "Maharashtra", postalCode: "400015", addressCountry: "IN" },
      areaServed: ["Mumbai", "Thane", "Navi Mumbai"],
      // TODO(client): openingHours and the full street address (question 7). No AggregateRating until confirmed.
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* the hero enters once on load (motion.md); without script it simply shows */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter')" }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Track />
        <JsonLd data={SCHEMA} />
      </body>
    </html>
  );
}

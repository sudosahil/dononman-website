import type { Metadata, Viewport } from "next";
import "./luxury.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Splash } from "@/components/Splash";
import { SiteMotion } from "@/components/SiteMotion";
import { SmoothScroll } from "@/components/SmoothScroll";

const TITLE = "Dononman: custom suit tailoring at your door in Mumbai";
const DESCRIPTION =
  "A tailor measures you at home or in your office, and Dononman makes your suit, tuxedo or shirt in its workshop. Stitching from ₹1,250.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dononman.com"),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: "/icon.png" },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

// Shows the splash once per browser session. ?nosplash skips it, ?splash replays it.
const SPLASH_GUARD =
  "try{var q=location.search;if(q.indexOf('splash')>-1&&q.indexOf('nosplash')<0)sessionStorage.removeItem('dm-splash');if(q.indexOf('nosplash')<0&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('dm-splash')){document.documentElement.classList.add('splash');setTimeout(function(){document.documentElement.classList.remove('splash')},6000)}}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: SPLASH_GUARD }} />
      </head>
      <body>
        <Splash />
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteMotion />
        <SmoothScroll />
      </body>
    </html>
  );
}

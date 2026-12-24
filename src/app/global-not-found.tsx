import type { Metadata } from "next";
import { Hero, Nav } from "@/components/kit";
import { SiteShell, siteMetadata } from "@/components/SiteShell";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = { ...siteMetadata, title: "Page not found | Dononman", robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function GlobalNotFound() {
  return (
    <SiteShell>
      <Nav />
      <main id="top">
        <Hero title="This page does not exist" lead="The link may be from our old website. Start from the home page, or request a home fitting." photo={PHOTO.greenBlazer} secondary={{ href: "/", label: "See the home page" }} />
      </main>
    </SiteShell>
  );
}

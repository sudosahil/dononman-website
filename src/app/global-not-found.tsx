import type { Metadata } from "next";
import { Nav, PageHero } from "@/components/kit";
import { SiteShell, siteMetadata } from "@/components/SiteShell";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = { ...siteMetadata, title: "Page not found | Dononman", robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function GlobalNotFound() {
  return (
    <SiteShell>
      <Nav />
      <main id="top">
        <PageHero title="This Page Does Not Exist" line="The link may be from our old website. Start from the home page, or request a home fitting." photos={[PHOTO.greenBlazer]} second={{ href: "/", label: "See the Home Page" }} />
      </main>
    </SiteShell>
  );
}

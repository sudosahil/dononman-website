import type { Metadata } from "next";
import { Closing, Nav, PageHead } from "@/components/kit";
import { Crumbs } from "@/components/Parts";
import { PAGE_GROUPS } from "@/lib/pages";

export const metadata: Metadata = { title: "Sitemap", description: "Every page of the Dononman website.", alternates: { canonical: "/sitemap/" } };

export default function SitemapPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Crumbs trail={[["/sitemap/", "Sitemap"]]} />
        <PageHead title="Sitemap" />
        <section className="band"><div className="wrap sitemap">
          {PAGE_GROUPS.map((g) => (
            <div key={g.title}><h2>{g.title}</h2><ul>{g.pages.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
          ))}
        </div></section>
        <Closing />
      </main>
    </>
  );
}

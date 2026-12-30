import type { Metadata } from "next";
import { Closing, Nav, PageHero } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, PostList } from "@/components/Parts";
import { PHOTO, SITE_URL } from "@/lib/site";
import { CATEGORIES, FEATURED, longDate } from "@/lib/journal";

export const metadata: Metadata = {
  title: "The Dononman Journal: suit and tailoring guides",
  description: "Guides to suits, fabrics, weddings, prices and tailoring in Mumbai, Navi Mumbai, Thane and Pune, from Dononman.",
  alternates: { canonical: "/blog/" },
  openGraph: { title: "The Dononman Journal: suit and tailoring guides | Dononman", description: "Guides to suits, fabric, weddings and prices.", images: [PHOTO.blueShirt.src] },
};

export default function JournalPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "The Dononman Journal", url: `${SITE_URL}/blog/`, publisher: { "@id": `${SITE_URL}/#org` } }} />
      <main id="top">
        <PageHero title="The Dononman Journal" line="Guides to suits, fabric, weddings and prices." photos={[PHOTO.blueShirt, PHOTO.flannelTrousers]} cta={{ href: "#start", label: "Start Reading" }} />
        <Crumbs trail={[["/blog/", "Journal"]]} />
        <nav className="jump" aria-label="Categories"><ul className="wrap">{CATEGORIES.map((c) => <li key={c.id}><a href={`#${c.id}`}>{c.name}</a></li>)}</ul></nav>
        <section className="band band--slim" id="start" aria-labelledby="start-h">
          <div className="wrap">
            <div className="head"><h2 id="start-h">Start Here</h2></div>
            <ul className="cards cards--three news">
              {FEATURED.map((p) => (
                <li className="card" key={p.slug}><a href={`/${p.slug}/`}>
                  <span className="card__photo"><img src={p.image.src} alt="" width={p.image.width} height={p.image.height} loading="lazy" decoding="async" /></span>
                  <h3>{p.title}</h3><p>{longDate(p.date)}, {p.minutes} min</p>
                </a></li>
              ))}
            </ul>
          </div>
        </section>
        {CATEGORIES.map((c) => <PostList key={c.id} id={c.id} title={c.name} posts={c.posts} />)}
        <Closing />
      </main>
    </>
  );
}

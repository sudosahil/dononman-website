import type { Metadata } from "next";
import { Closing, Nav, PageHero } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { Crumbs } from "@/components/Parts";
import { CLIENT_PHOTOS, GOOGLE_REVIEWS, PHOTO, STORIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client stories: real garments and Google reviews",
  description: "Dononman clients in the suits, jackets and shirts we made for them, and what clients wrote on Google about the fit, the trial and the delivery.",
  alternates: { canonical: "/client-transformations/" },
  openGraph: { title: "Dononman client stories", description: "Real clients, real garments and their own words." },
};

export default function ClientStoriesPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <PageHero title="Client Stories" line="Our clients in their own garments, photographed at hotels, homes and offices, and what they wrote on Google." photos={[PHOTO.clientRedJacket, PHOTO.clientTweed]} second={{ href: GOOGLE_REVIEWS, label: "Read Google Reviews" }} />
        <Crumbs trail={[["/about-dononman/", "About Us"], ["/client-transformations/", "Client Stories"]]} />
        <section className="band" id="garments" aria-labelledby="garments-h">
          <div className="wrap">
            <div className="head"><h2 id="garments-h">Made for Our Clients</h2><a className="more" href="/tailoring/">See Our Collection</a></div>
            <ul className="cards cards--three worn">
              {CLIENT_PHOTOS.map((c) => <li className="card" key={c.garment}><a href={c.href}><span className="card__photo"><Pic photo={c.photo} sizes="(max-width: 899px) 50vw, 33vw" /></span><h3>{c.garment}</h3><p>{c.line}</p></a></li>)}
            </ul>
          </div>
        </section>
        {/* TODO(client): a photograph and the fabric for each story, so a review and its garment can stand together */}
        <section className="band band--ivory" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="head"><h2 id="reviews-h">In Our Clients&rsquo; Words</h2><a className="more" href={GOOGLE_REVIEWS}>Read Google Reviews</a></div>
            <ul className="says stories">
              {STORIES.map((r) => <li key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><p>{r.name}<small>{r.garment}. {r.occasion}.</small></p></li>)}
            </ul>
          </div>
        </section>
        <Closing title="Start Your Own Story" />
      </main>
    </>
  );
}

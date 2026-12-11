import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav } from "@/components/kit";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client reviews of Dononman on Google",
  description: "What clients wrote on Google about home measurements, trials at home and on-time delivery.",
  alternates: { canonical: "/client-stories/" },
  openGraph: { title: "Dononman client reviews", description: "Home measurements, trials at home and on-time delivery, in clients' words." },
};

export default function ClientStoriesPage() {
  return (
    <>
      <Nav current="/client-stories/" />
      <main id="top">
        <HeroFull title="Client reviews" line="Measured at home, tried on at home, delivered when promised: three Google reviews in our clients' words." photos={[PHOTO.suitBlue, PHOTO.jacketRed, PHOTO.jacketCheck]} cta={{ href: GOOGLE_REVIEWS, label: "Read them on Google" }} />
        {/* TODO(client): permission to show client photos and to quote the newer Google and LinkedIn reviews (question 9) */}
        <section className="section lux-reviews" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="lux-head lux-head--center"><h2 id="reviews-h">In our clients&rsquo; words</h2></div>
            <div className="lux-quotes">
              {REVIEWS.map((r) => <figure key={r.name}><img src="/logo/bowtie-brass.png" alt="" width={36} height={22} /><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}</figcaption></figure>)}
            </div>
          </div>
        </section>
        <CatalogueSection label="Garments made for our clients" title="Garments made for our clients" rows={[{ kind: "four", tiles: [{ title: "Suits", href: "/tailoring/#suits", cta: "See suits", photos: [PHOTO.suitBlue] }, { title: "Sport jackets", href: "/tailoring/#jackets", cta: "See jackets", photos: [PHOTO.jacketRed] }, { title: "Check jackets", href: "/tailoring/#jackets", cta: "See jackets", photos: [PHOTO.jacketCheck] }, { title: "Light suits", href: "/tailoring/#suits", cta: "See suits", photos: [PHOTO.suitGrey] }] }]} />
      </main>
    </>
  );
}

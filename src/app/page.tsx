import { Nav } from "@/components/kit";
import { HeroFull } from "@/components/HeroFull";
import { NavScroll } from "@/components/NavScroll";
import { CatalogueRow } from "@/components/Catalogue";
import { Rise } from "@/components/MotionParts";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS } from "@/lib/site";

// Home, after Sahil's picks (11 Dec 2026): Black Lapel's hero, Boggi's catalogue of photo tiles, Canali's type
// and colours. Dononman's own photographs only.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroFull />

        <section className="catsec" aria-label="Suits and blazers">
          <CatalogueRow kind="two" tiles={[
            { title: "Suits", href: "/tailoring/#suits", cta: "See suits", line: "Two-piece and three-piece, from ₹8,000", photos: [PHOTO.suitBlue] },
            { title: "Blazers", href: "/tailoring/#blazers", cta: "See blazers", line: "Half or full canvas, from ₹6,500", photos: [PHOTO.heroBlazer] },
          ]} />
        </section>

        <section className="catsec" aria-label="More garments">
          <CatalogueRow kind="four" tiles={[
            { title: "Sport jackets", href: "/tailoring/#jackets", cta: "Shop now", photos: [PHOTO.jacketCharcoal] },
            { title: "Waistcoats", href: "/tailoring/#waistcoats", cta: "Shop now", photos: [PHOTO.waistcoatNavy] },
            { title: "Shirts", href: "/tailoring/#shirts", cta: "Shop now", photos: [PHOTO.shirtWhite] },
            { title: "Trousers", href: "/tailoring/#trousers", cta: "Shop now", photos: [PHOTO.suitGrey] },
          ]} />
        </section>

        <section className="catsec" aria-label="Our workshop">
          <CatalogueRow kind="wide" tiles={[
            { title: "Made in our own workshop", href: "/fabrics-craft/", cta: "See fabrics and craft", line: "Every jacket is cut and stitched by our tailors and carries the Dononman label.", photos: [PHOTO.tweedOpen, PHOTO.liningLabel, PHOTO.tweedLabel] },
          ]} />
        </section>

        <section className="catsec" aria-label="How it works and prices">
          <CatalogueRow kind="two" tiles={[
            { title: "The home fitting", href: "/how-it-works/", cta: "See the four steps", line: "The tailor comes to you with fabric samples", photos: [PHOTO.suitNavyFit] },
            { title: "Prices", href: "/pricing/", cta: "See the rate card", line: "Home visit ₹700, adjusted against your invoice", photos: [PHOTO.blazerBeige] },
          ]} />
        </section>

        <section className="section lux-reviews" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="lux-head lux-head--center"><h2 id="reviews-h">What clients wrote on Google</h2></div>
            <div className="lux-quotes">
              {REVIEWS.map((r, i) => (
                <Rise as="figure" key={r.name} delay={i * 0.12}>
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>{r.name}</figcaption>
                </Rise>
              ))}
            </div>
            <p className="lux-center"><a className="link" href={GOOGLE_REVIEWS}>Read the reviews on Google</a></p>
          </div>
        </section>
      </main>
      <NavScroll />
    </>
  );
}

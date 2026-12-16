import { Nav } from "@/components/kit";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueRow, GarmentList } from "@/components/Catalogue";
import { Rise } from "@/components/MotionParts";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS } from "@/lib/site";

// Home, after Sahil's picks (11 Dec 2026): Black Lapel's hero, Boggi's catalogue of photo tiles, Canali's type
// and colours. Garments are restyled with Nano Banana (13 Dec 2026); the tailor at work is real, from Dononman's own footage.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroFull second={{ href: "/pricing/", label: "See the prices" }} />

        <section className="catsec" aria-label="Suits and blazers">
          <CatalogueRow kind="two" tiles={[
            { title: "Suits", href: "/tailoring/#suits", cta: "See suits", line: "Two-piece and three-piece, from ₹8,000", photos: [PHOTO.greySuit] },
            { title: "Blazers", href: "/tailoring/#blazers", cta: "See blazers", line: "Half or full canvas, from ₹6,500", photos: [PHOTO.greenBlazer] },
          ]} />
        </section>

        <GarmentList title="Also made to measure" rows={[
          { name: "Sport jackets", line: "Tweed, wool and colour", price: "from ₹6,500", href: "/tailoring/#jackets" },
          { name: "Waistcoats and Nehru jackets", line: "To wear alone or with a suit", price: "from ₹4,000", href: "/tailoring/#waistcoats" },
          { name: "Shirts", line: "Your fabric or ours", price: "from ₹1,250", href: "/tailoring/#shirts" },
          { name: "Trousers", line: "Made to go with a jacket", price: "from ₹1,500", href: "/tailoring/#trousers" },
          { name: "Tuxedos", line: "For evenings and weddings", price: "from ₹9,999", href: "/tailoring/#tuxedos" },
        ]} />

        <section className="catsec" aria-label="The home fitting">
          <CatalogueRow kind="wide" tiles={[
            { title: "The home fitting", href: "/how-it-works/", cta: "See the four steps", line: "The tailor comes to you with fabric samples, and checks the fit on you before the suit is finished.", photos: [PHOTO.fittingWide], align: "left" },
          ]} />
        </section>

        <section className="catsec" aria-label="Our workshop and prices">
          <CatalogueRow kind="two" tiles={[
            { title: "Made in our own workshop", href: "/fabrics-craft/", cta: "See fabrics and craft", line: "Cut and stitched by our own tailors", photos: [PHOTO.stitching] },
            { title: "Prices", href: "/pricing/", cta: "See the rate card", line: "Home visit ₹700, adjusted against your invoice", photos: [PHOTO.redJacket] },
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
    </>
  );
}

import { Nav, MArrow } from "@/components/kit";
import { HeroGrow } from "@/components/HeroGrow";
import { Reveal } from "@/components/Reveal";
import { Pic } from "@/components/Pic";
import { GOOGLE_REVIEWS, MAIN_ACTION, PHOTO, REVIEWS, STOCK, TAILORING, type Photo } from "@/lib/site";

const STEPS: { title: string; text: string; photo: Photo }[] = [
  { title: "Booking the home fitting", text: "Tell us your name, area and what you need by form, call or WhatsApp. We confirm a day and a time.", photo: STOCK.swatches },
  { title: "Choose the fabric and be measured at home", text: "The tailor brings fabric samples to your home or office, takes your measurements and agrees the design with you.", photo: STOCK.sleeve },
  { title: "Tailoring in our workshop", text: "Standard orders take 7 to 10 days. Express takes 3 days for select garments.", photo: PHOTO.blazerAngle },
  { title: "Fitting and delivery at your door", text: "We bring the garment on the agreed date. If the fit needs adjusting, the alterations are free.", photo: STOCK.fitting },
];

// Section compositions, each one different (after Henry Poole, Huntsman and Kiton, 11 Dec 2026):
// growing hero, centred statement, edge-to-edge collection grid, arch trio, full-bleed photo band,
// navy process band, half-bleed split, large-type reviews.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroGrow />

        {/* 1. the statement: centred, large serif, one line of facts */}
        <section className="section lux-statement" id="intro" aria-labelledby="intro-h">
          <div className="wrap">
            <p className="lux-label" data-reveal>Doorstep tailoring in Mumbai</p>
            <h2 id="intro-h" data-reveal>No store. The tailor comes to you with fabric samples, measures you at home or in your office, and we make the garment in our own workshop.</h2>
            <ul className="lux-facts" data-reveal>
              <li><b>7 to 10 days</b><span>standard orders</span></li>
              <li><b>₹700</b><span>home visit, adjusted against your invoice</span></li>
              <li><b>Free</b><span>alterations</span></li>
            </ul>
          </div>
        </section>

        {/* 2. the collection: an edge-to-edge grid of tall tiles, small tracked captions */}
        <section className="section lux-collection" id="garments" aria-labelledby="garments-h">
          <div className="wrap lux-head">
            <p className="lux-label">The collection</p>
            <h2 id="garments-h">Garments made to your measurements</h2>
            <a className="link" href="/tailoring/">See all tailoring</a>
          </div>
          <div className="lux-grid">
            {TAILORING.map((t) => (
              <a className="lux-tile" href={`/tailoring/#${t.key === "occasion" ? "occasionwear" : `${t.key}s`}`} key={t.key} data-reveal>
                <span className="lux-tile__img"><Pic photo={t.photo} sizes="(max-width: 1023px) 50vw, 20vw" /></span>
                <span className="lux-tile__cap"><span>{t.name}</span><span>{t.from}</span></span>
              </a>
            ))}
          </div>
        </section>

        {/* 3. the workshop: three arch-topped frames, one wide and two narrow */}
        <section className="section lux-arches" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="lux-head lux-head--split">
              <div><p className="lux-label">Our workshop</p><h2 id="work-h">Cut and stitched by our own tailors</h2></div>
              <p>Every jacket is made in the Dononman workshop and carries our label inside. Choose how it is built, from Classic to a fully handmade jacket, then the cloth.</p>
            </div>
            <div className="lux-arch-row">
              <figure className="lux-arch lux-arch--wide" data-reveal><Pic photo={PHOTO.liningLabel} sizes="(max-width: 1023px) 100vw, 50vw" /></figure>
              <figure className="lux-arch" data-reveal><Pic photo={PHOTO.tweedOpen} sizes="(max-width: 1023px) 50vw, 25vw" /></figure>
              <figure className="lux-arch" data-reveal><Pic photo={PHOTO.tweedLabel} sizes="(max-width: 1023px) 50vw, 25vw" /></figure>
            </div>
          </div>
        </section>

        {/* 4. the band: one photograph across the screen, the words centred on its dark part */}
        <section className="section lux-band" id="visit" aria-labelledby="visit-h" data-reveal>
          <Pic className="lux-band__img" photo={STOCK.measuring} sizes="100vw" />
          <div className="wrap lux-band__text">
            <p className="lux-label">Mumbai · Thane · Navi Mumbai</p>
            <h2 id="visit-h">The tailor comes to your door</h2>
            <a className="lux-btn" href="/how-it-works/">See how it works</a>
          </div>
        </section>

        {/* 5. the process on the navy house band: the steps hold while their picture changes */}
        <section className="section lux-navy" id="process" style={{ "--h": 2, "--hm": 2 } as React.CSSProperties} data-moment="pinned-chapters" aria-labelledby="process-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <p className="lux-label">The process</p>
              <h2 id="process-h">A home fitting in 4 steps</h2>
              <ol className="mo-pc__steps">
                {STEPS.map((s) => (
                  <li className="mo-pc__step" key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <figure className="mo-pc__visual"><Pic photo={s.photo} sizes="(max-width: 1023px) 100vw, 50vw" /></figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        {/* 6. prices: the photograph runs to the screen's left edge, the list on the right */}
        <section className="section lux-half" id="prices" aria-labelledby="prices-h">
          <figure className="lux-half__img develop" data-moment="picture-develops"><Pic photo={PHOTO.blazerBeige} sizes="(max-width: 1023px) 100vw, 50vw" /></figure>
          <div className="lux-half__text">
            <p className="lux-label">Pricing</p>
            <h2 id="prices-h">Prices for a made-to-measure suit</h2>
            <p>The stitching charge plus the fabric you choose is your quotation. Prices include GST.</p>
            <ul className="rows">
              <li><span className="rows__name">Home visit<small>Adjusted against your final invoice</small></span><span className="rows__value">₹700</span></li>
              <li><span className="rows__name">Shirt</span><span className="rows__value">from ₹1,250</span></li>
              <li><span className="rows__name">Blazer</span><span className="rows__value">from ₹6,500</span></li>
              <li><span className="rows__name">Two-piece suit</span><span className="rows__value">from ₹8,000</span></li>
              <li><span className="rows__name">Suiting fabric</span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
            </ul>
            <div className="btn-row"><a className="btn btn--primary" href="/book/">{MAIN_ACTION}<MArrow /></a><a className="link" href="/pricing/">See the full rate card</a></div>
          </div>
        </section>

        {/* 7. reviews: large type on the sand ground, the bow tie as the mark */}
        <section className="section lux-reviews" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="lux-head lux-head--center">
              <p className="lux-label">Client reviews</p>
              <h2 id="reviews-h">What clients wrote on Google</h2>
            </div>
            <div className="lux-quotes">
              {REVIEWS.map((r, i) => (
                <figure key={r.name} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                  <img src="/logo/bowtie-brass.png" alt="" width={36} height={22} />
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>{r.name}</figcaption>
                </figure>
              ))}
            </div>
            <p className="lux-center"><a className="link" href={GOOGLE_REVIEWS}>Read the reviews on Google</a></p>
          </div>
        </section>
      </main>
      <Reveal />
    </>
  );
}

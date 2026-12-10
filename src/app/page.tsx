import { Hero, Nav } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS, STOCK, TAILORING, type Photo } from "@/lib/site";

const STEPS: { title: string; text: string; photo: Photo }[] = [
  { title: "Booking the home fitting", text: "Tell us your name, area and what you need. We confirm a day and a time for the home fitting.", photo: STOCK.swatches },
  { title: "Choose the fabric and be measured at home", text: "The tailor brings fabric samples to your home or office, takes your measurements and agrees the design with you.", photo: STOCK.sleeve },
  { title: "Tailoring in our workshop", text: "Standard orders take 7 to 10 days. Express takes 3 days for select garments.", photo: PHOTO.blazerAngle },
  { title: "Fitting and delivery at your door", text: "We bring the garment on the agreed date. If the fit needs adjusting, the alterations are free.", photo: STOCK.fitting },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero
          title="Custom suit tailoring at your door in Mumbai"
          lead="A tailor measures you at home or in your office. We make your suit, tuxedo or shirt in our workshop and deliver it in 7 to 10 days."
          photo={PHOTO.heroBlazer}
          secondary={{ href: "/pricing/", label: "See the prices" }}
          float={{ row: ["Home visit", "₹700"], title: "Adjusted against your final invoice" }}
        />

        <section className="section" id="garments" aria-labelledby="garments-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head"><h2 id="garments-h">Garments made to your measurements</h2><p>Stitching prices include GST. Bring your own fabric or choose ours at the visit.</p></div>
            <div className="grid grid--top fill" data-peek>
              <ul className="rows span-6">
                {TAILORING.map((t) => (
                  <li key={t.key} data-peek-to={t.key} tabIndex={0}>
                    <span className="rows__name">{t.name}</span>
                    <p>{t.line}</p>
                    <span className="rows__value">{t.from}</span>
                  </li>
                ))}
              </ul>
              <div className="frame frame--photo frame--fill span-6 start-7">
                {TAILORING.map((t, i) => (
                  <img key={t.key} className="frame__img" data-peek-for={t.key} src={t.photo.src.replace(/\.webp$/, "-800.webp")} alt={t.photo.alt} width={t.photo.w} height={t.photo.h} hidden={i > 0} loading="lazy" style={{ objectPosition: ("pos" in t.photo ? t.photo.pos : undefined) ?? "50% 30%" }} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head"><h2 id="work-h">Made in our own workshop</h2><p>Every jacket is cut and stitched by our tailors and carries the Dononman label inside.</p></div>
            <div className="grid">
              <div className="frame frame--photo span-6 pair"><Pic className="frame__img" photo={PHOTO.liningLabel} /></div>
              <div className="frame frame--photo span-6 pair"><Pic className="frame__img" photo={PHOTO.tweedOpen} /></div>
            </div>
          </div>
        </section>

        <section className="section" id="process" style={{ "--h": 2, "--hm": 2 } as React.CSSProperties} data-moment="pinned-chapters" aria-labelledby="process-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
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

        <section className="section" id="prices" aria-labelledby="prices-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head"><h2 id="prices-h">Prices for a made-to-measure suit</h2><p>The stitching charge plus the fabric you choose is your quotation. Prices include GST.</p></div>
              <ul className="rows">
                <li><span className="rows__name">Home visit<small>Adjusted against your final invoice</small></span><span className="rows__value">₹700</span></li>
                <li><span className="rows__name">Shirt<small>Classic stitching</small></span><span className="rows__value">from ₹1,250</span></li>
                <li><span className="rows__name">Blazer<small>Classic stitching</small></span><span className="rows__value">from ₹6,500</span></li>
                <li><span className="rows__name">Two-piece suit<small>Classic stitching</small></span><span className="rows__value">from ₹8,000</span></li>
                <li><span className="rows__name">Suiting fabric<small>Chosen at the visit</small></span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
              </ul>
              <p style={{ marginTop: "var(--s-6)" }}><a className="link" href="/pricing/">See the full rate card</a></p>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <Pic photo={PHOTO.tweedLabel} sizes="(max-width: 1023px) 100vw, 50vw" />
            </figure>
          </div>
        </section>

        <section className="section" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap grid grid--top">
            <div className="span-6 stack-6">
              <div className="section-head"><h2 id="reviews-h">Client reviews on Google</h2><p>Three reviews of our home fittings, in the clients&rsquo; words.</p></div>
              <div className="quotes">
                {REVIEWS.map((r) => (
                  <figure key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}, on Google</figcaption></figure>
                ))}
              </div>
              <a className="link" href={GOOGLE_REVIEWS}>Read the reviews on Google</a>
            </div>
            <div className="frame frame--photo frame--square span-6 start-7"><Pic className="frame__img" photo={PHOTO.blazerSide} /></div>
          </div>
        </section>

      </main>
    </>
  );
}

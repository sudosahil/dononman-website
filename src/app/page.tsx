import { Arrow } from "@/components/Arrow";
import { Pic } from "@/components/Pic";
import { KitMoments } from "@/components/KitMoments";
import { AREAS, GOOGLE_REVIEWS, MAIN_ACTION, PHOTO, REVIEWS, STEPS, STOCK, TAILORING } from "@/lib/site";

export default function Home() {
  return (
    <main id="top">
      <KitMoments />
      <section className="hero" data-enter aria-labelledby="hero-h">
        <div className="wrap split">
          <div className="stack hero-text">
            <h1 id="hero-h" className="h1">Custom suit tailoring at your door in Mumbai</h1>
            <p className="lede">A tailor measures you at home or in your office. We make your suit, tuxedo or shirt in our workshop and bring it back to you.</p>
            <a className="btn" href="/book/">{MAIN_ACTION}<Arrow /></a>
            <p className="hero__fact small muted">The home visit costs ₹700, adjusted against your final invoice.</p>
          </div>
          <div className="pic"><Pic photo={PHOTO.heroBlazer} priority /></div>
        </div>
      </section>

      <section className="sec" data-moment="word-highlight" aria-labelledby="intro-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="intro-h" className="h2">Tailoring without a store</h2>
            {/* screen readers read the plain copy; the lit-up copy is drawn for the eye only */}
            <p className="sr-only">No store. The tailor comes to you with fabric samples, measures you and agrees the design. We make the garment in our own workshop and bring it back to your door.</p>
            <p className="mo-wh__text statement" aria-hidden="true"><strong>No store.</strong> The tailor comes to you with fabric samples, measures you and agrees the design. We make the garment in our own workshop and bring it back to your door.</p>
            <dl className="facts">
              <div><dt>Where</dt><dd>Mumbai, Thane, Navi Mumbai</dd></div>
              <div><dt>Fitting</dt><dd>At your home or office</dd></div>
              <div><dt>Delivery</dt><dd>7 to 10 days</dd></div>
              <div><dt>Alterations</dt><dd>Free</dd></div>
            </dl>
          </div>
          <div className="pic"><Pic photo={PHOTO.tweedOpen} /></div>
        </div>
      </section>

      <section className="sec sec--sand" id="tailoring" aria-labelledby="tailoring-h">
        <div className="wrap">
          <div className="shead">
            <h2 id="tailoring-h" className="h2">Garments made to your measurements</h2>
            <a className="link" href="/tailoring/">See all tailoring</a>
          </div>
          <div className="cats">
            {TAILORING.map((item) => (
              <a key={item.key} className="cat" href="/tailoring/">
                <div className="cat__img"><Pic photo={item.photo} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 30vw" /></div>
                <div className="cat__cap">
                  <span className="cat__name">{item.name}</span>
                  <span className="cat__from">{item.from}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="process" aria-labelledby="process-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="process-h" className="h2">The home fitting in four steps</h2>
            <ol className="steps">
              {STEPS.map((step, i) => (
                <li key={step.title} className="step">
                  <span className="step__n" aria-hidden="true">{i + 1}</span>
                  <h3 className="h3">{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <a className="link" href="/how-it-works/">See the full process</a>
          </div>
          <div className="pic"><Pic photo={STOCK.measuring} /></div>
        </div>
      </section>

      <section className="sec sec--sand" aria-labelledby="craft-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="craft-h" className="h2">The Dononman workshop</h2>
            <p className="lede">Every garment is cut and stitched in our own workshop, and every jacket carries the Dononman label inside. Choose how it is built, from Classic to a fully handmade jacket, then the cloth.</p>
            <a className="link" href="/fabrics-craft/">See fabrics and craft</a>
          </div>
          <div className="pic"><Pic photo={PHOTO.liningLabel} /></div>
        </div>
      </section>

      <section className="sec" aria-labelledby="visit-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="visit-h" className="h2">Fittings for visitors to Mumbai</h2>
            <p className="lede">Send your dates. We confirm a day and a time for the fitting in {AREAS}.</p>
            {/* TODO(client): hotel fittings, shipping abroad and express service are unconfirmed (questions 1 and 2) */}
            <ul className="lines">
              <li><b>Fitting</b><p>The tailor comes to your home or office with fabric samples.</p></li>
              <li><b>Timing</b><p>Standard orders take 7 to 10 days.</p></li>
              <li><b>Alterations</b><p>Free if the fit needs adjusting.</p></li>
              <li><b>Price</b><p>In rupees, including GST.</p></li>
            </ul>
            <a className="link" href="/pricing/">See the rate card</a>
          </div>
          <div className="pic"><Pic photo={PHOTO.blazerSide} /></div>
        </div>
      </section>

      <section className="sec sec--sand" id="clients" aria-labelledby="clients-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="clients-h" className="h2">Client reviews on Google</h2>
            <div className="quotes">
              {REVIEWS.map((r) => (
                <figure key={r.name} className="review">
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>{r.name}</figcaption>
                </figure>
              ))}
            </div>
            <a className="link" href={GOOGLE_REVIEWS}>Read more reviews on Google</a>
          </div>
          <div className="pic"><Pic photo={PHOTO.tweedLabel} /></div>
        </div>
      </section>
    </main>
  );
}

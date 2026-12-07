import { Arrow } from "@/components/Arrow";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { JacketViewer } from "@/components/JacketViewer";
import { Statement } from "@/components/Statement";
import { MAIN_ACTION, REVIEWS, STEPS, STEP_PICS, TAILORING } from "@/lib/site";

export default function Home() {
  return (
    <main id="top">
      <section className="hero hero--stage on-ink" aria-labelledby="hero-h">
        <div className="hero__pic"><JacketViewer /></div>
        <div className="wrap hero__inner">
          <div className="hero__text">
            <p className="label">Custom tailoring · Mumbai</p>
            <h1 id="hero-h" className="h-xxl">Custom suit tailoring at your door</h1>
            <p className="lede">A tailor measures you at home or in your office. We make your suit, tuxedo or shirt in our workshop and deliver it. Stitching from ₹1,250, fabric priced separately.</p>
            <div className="btn-row">
              <a className="btn btn--brass" href="/book/">{MAIN_ACTION}<Arrow /></a>
              <a className="btn" href="/how-it-works/">How it works</a>
            </div>
          </div>
        </div>
        <dl className="facts">
          <div><dt>Where</dt><dd>Mumbai, Thane, Navi Mumbai</dd></div>
          <div><dt>Delivery</dt><dd>7 to 10 days</dd></div>
          <div><dt>Stitching from</dt><dd>₹1,250</dd></div>
          <div><dt>Alterations</dt><dd>Free</dd></div>
        </dl>
      </section>

      <section className="sec statement" aria-labelledby="intro-h">
        <div className="wrap">
          <p className="label">How it works</p>
          <h2 id="intro-h" className="sr-only">No store. The tailor comes to you.</h2>
          <Statement text="No store. The tailor comes to you. A tailor brings fabric samples to your home or office, measures you and agrees the design with you, then we make the garment in our own workshop and bring it back to your door." />
          <a className="link" href="/how-it-works/">The home fitting process</a>
          <dl className="stats">
            <div><b>7–10 days</b><span>Standard delivery</span></div>
            <div><b>3 days</b><span>Express, select garments</span></div>
            <div><b>Free</b><span>Alterations on every order</span></div>
          </dl>
        </div>
      </section>

      <section className="sec sec--flush on-white" id="tailoring" aria-labelledby="tailoring-h">
        <div className="wrap">
          <div className="shead">
            <div className="shead__lead"><p className="label">The collection</p><h2 id="tailoring-h" className="h-lg">Made to your measurements</h2></div>
            <a className="link" href="/tailoring/">All tailoring</a>
          </div>
        </div>
        <div className="cats">
            {TAILORING.map((item, i) => (
              <a key={item.key} className="cat" href="/tailoring/">
                <div className="cat__img"><img src={item.src} alt={item.alt} loading="lazy" style={{ objectPosition: item.pos }} /></div>
                <div className="cat__cap">
                  <span className="cat__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat__name">{item.name}</span>
                  <span className="cat__price">{item.from}</span>
                </div>
              </a>
            ))}
        </div>
      </section>

      <section className="sec on-ink" id="process" aria-labelledby="process-h">
        <div className="wrap">
          <div className="shead">
            <div className="shead__lead"><p className="label">The home fitting</p><h2 id="process-h" className="h-lg">Four steps, from message to your door</h2></div>
            <a className="link" href="/how-it-works/">See the full process</a>
          </div>
          <ol className="steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className="step">
                <div className="step__img"><img src={STEP_PICS[i].src} alt={STEP_PICS[i].alt} loading="lazy" style={{ objectPosition: STEP_PICS[i].pos }} /></div>
                <span className="step__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" id="clients" aria-labelledby="clients-h">
        <div className="wrap">
          <div className="shead">
            <div className="shead__lead"><p className="label">Google reviews</p><h2 id="clients-h" className="h-lg">What clients say</h2></div>
            <a className="link" href="/client-stories/">Read all client stories</a>
          </div>
          <ReviewCarousel reviews={REVIEWS} />
        </div>
      </section>
    </main>
  );
}

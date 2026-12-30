import { BookingForm } from "@/components/BookingForm";
import { Pic } from "@/components/Pic";
import { DemoFaqs, FabricBrands } from "@/components/demo/DemoParts";
import { OccasionFade } from "@/components/demo/OccasionFade";
import { EXPERIENCE, panels } from "@/components/demo/items";
import type { DemoBase } from "@/components/demo/menu";
import { Panels } from "@/components/demo2/Pickers";
import { PinnedSteps } from "@/components/demo2/PinnedSteps";
import { FAQ_HOME } from "@/lib/faqs";
import { PLACES } from "@/lib/locations";
import { CLIENT_PHOTOS, GOOGLE_REVIEWS, PHONE_DISPLAY, PHONE_TEL, PHOTO, RATES, REVIEWS, WHATSAPP } from "@/lib/site";

const TRUST = ["Personal doorstep consultation", "Premium fabric selection", "Made to your measurements", "In-house tailoring workshop", "Trial and fitting assistance", "Doorstep delivery"];
const DETAILS = ["Lapel styles", "Button options", "Pocket styles", "Inner lining", "Personal initials", "Collar styles", "Sleeve finishing", "Trouser details"];
const WHY = [
  ["No store visits", "The consultation, the trial and the delivery all happen at your address."],
  ["Help with style", "The tailor advises on cloth, colour and cut for where you will wear it."],
  ["Cut for one person", "Each garment starts from your measurements, never from a stock size."],
  ["Our own workshop", "Your garment is cut and stitched by our tailors in Sewri."],
] as const;
const PRICED = ["Shirt", "Blazer", "Two-piece suit", "Three-piece suit", "Jodhpuri or Prince suit"];

// The home page, on the site itself (base "") and on the client's demo it was approved on.
export function HomeView({ base }: { base: DemoBase }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <picture>
          <source media="(max-width: 899px)" srcSet="/photos/hero-campaign-tall-800.webp 800w, /photos/hero-campaign-tall-1200.webp 1200w" sizes="100vw" width={1440} height={1802} />
          <img className="hero__photo" src={PHOTO.heroCampaign.src} srcSet="/photos/hero-campaign-1200.webp 1200w, /photos/hero-campaign.webp 2400w" sizes="100vw" alt={PHOTO.heroCampaign.alt} width={2400} height={1350} fetchPriority="high" />
        </picture>
        <div className="wrap hero__words">
          <h1 id="hero-h">Premium Tailoring, Brought to Your Doorstep</h1>
          <p>From business suits to wedding tuxedos, experience personalised tailoring in the comfort of your home, hotel or office.</p>
          <div className="actions"><a className="button" href="#fitting">Request a Home Fitting</a><a className="button button--line" href={`${base}/tailoring/`}>Explore Our Collection</a></div>
        </div>
      </section>

      <section className="trust" aria-label="What you get"><ul className="wrap">{TRUST.map((t) => <li key={t}>{t}</li>)}</ul></section>

      <section className="band" id="collection" aria-labelledby="collection-h">
        <div className="wrap">
          <div className="head"><h2 id="collection-h">Explore Our Collection</h2><a className="more" href={`${base}/tailoring/`}>View All Collections</a></div>
        </div>
        <Panels items={panels(base)} />
      </section>

      <OccasionFade />

      <section className="band band--ivory experience" aria-labelledby="steps-h">
        <div className="wrap"><h2 id="steps-h">The Dononman Experience</h2><PinnedSteps steps={EXPERIENCE} /></div>
      </section>

      {base ? null : (
        <section className="band band--slim" aria-labelledby="why-h">
          <div className="wrap">
            <div className="head"><h2 id="why-h">Why Choose Dononman</h2><a className="more" href="/about-dononman/">About Dononman</a></div>
            <ul className="why">{WHY.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
          </div>
        </section>
      )}

      <section className="detail" aria-labelledby="detail-h">
        <Pic className="detail__photo" photo={PHOTO.liningLabel} sizes="(max-width: 899px) 100vw, 50vw" />
        <div className="wrap"><div className="detail__card">
          <h2 id="detail-h">Every Detail, Tailored to You</h2>
          <p>Choose your fabric, lapel, buttons, lining and finishing details with the guidance of our master tailor.</p>
          <ul>{DETAILS.map((d) => <li key={d}>{d}</li>)}</ul>
          <a className="more" href="/fabrics-craft/">Explore Our Craftsmanship</a>
        </div></div>
      </section>

      <section className="band band--slim" aria-labelledby="fabric-h">
        <div className="wrap cloth">
          <div>
            <h2 id="fabric-h">Fabrics &amp; Craftsmanship</h2>
            <p>Feel the cloth before you choose it, or use your own.</p>
            <dl className="facts">
              <div><dt>Shirting fabric</dt><dd>₹1,100 to ₹4,500 a metre</dd></div>
              <div><dt>Suiting fabric</dt><dd>₹1,200 to ₹13,000 a metre</dd></div>
              <div><dt>Construction</dt><dd>Classic to full bespoke</dd></div>
            </dl>
            <a className="more" href="/fabrics-craft/">Explore Fabrics</a>
          </div>
          <div className="cloth__photos">
            <figure><Pic photo={PHOTO.samples} sizes="(max-width: 899px) 100vw, 60vw" /><figcaption>Samples at your door</figcaption></figure>
            <figure><Pic photo={PHOTO.stitching} sizes="(max-width: 899px) 50vw, 40vw" /><figcaption>Stitched in our workshop</figcaption></figure>
          </div>
          <FabricBrands />
        </div>
      </section>

      {base ? null : (
        <section className="band band--slim" aria-labelledby="clients-h">
          <div className="wrap">
            <div className="head"><h2 id="clients-h">Client Transformations</h2><a className="more" href="/client-transformations/">See All Client Stories</a></div>
            <ul className="cards cards--four worn">
              {CLIENT_PHOTOS.slice(0, 4).map((c) => <li className="card" key={c.garment}><a href={c.href}><span className="card__photo"><Pic photo={c.photo} sizes="(max-width: 899px) 50vw, 25vw" /></span><h3>{c.garment}</h3><p>{c.line}</p></a></li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="band band--ivory band--slim" aria-labelledby="stories-h">
        <div className="wrap">
          <div className="head"><h2 id="stories-h">What Our Clients Say</h2><a className="more" href={GOOGLE_REVIEWS}>Read Google Reviews</a></div>
          <ul className="says">{REVIEWS.map((r) => <li key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><p>{r.name}</p></li>)}</ul>
        </div>
      </section>

      <section className="band band--slim" aria-labelledby="price-h">
        <div className="wrap">
          <div className="head"><h2 id="price-h">Clear Pricing</h2><a className="more" href="/pricing/">View Detailed Pricing</a></div>
          <ul className="rates">{RATES.filter(([g]) => PRICED.includes(g)).map(([g, c, h]) => <li key={g}><h3>{g}</h3><p>Classic <strong>{c}</strong></p><p>High-end <strong>{h}</strong></p></li>)}</ul>
          <p className="note">Stitching charges, GST included. Fabric is extra. The home visit costs ₹700, adjusted against your final invoice.</p>
        </div>
      </section>

      <section className="abroad" aria-labelledby="abroad-h">
        <figure className="photo"><Pic photo={PHOTO.measureCollar} sizes="(max-width: 899px) 100vw, 50vw" /></figure>
        <div className="abroad__words">
          <h2 id="abroad-h">Visiting India? Have Your Suit Tailored During Your Stay</h2>
          <p>Send your travel dates before you fly. The tailor comes to your hotel with fabric samples and returns for the trial.</p>
          <a className="button button--gold" href="/international-clients/">For International Clients</a>
        </div>
      </section>

      {base ? null : (
        <section className="band band--slim" aria-labelledby="places-h">
          <div className="wrap">
            <div className="head"><h2 id="places-h">Where Our Tailor Visits</h2><a className="more" href="/locations/">All Service Locations</a></div>
            <ul className="places">{PLACES.map((p) => <li key={p.slug}><a href={`/locations/${p.slug}/`}><strong>{p.name}</strong><span>Homes, hotels and offices</span></a></li>)}</ul>
          </div>
        </section>
      )}

      <DemoFaqs items={FAQ_HOME} slim />

      <section className="band band--ivory band--slim" id="fitting" aria-labelledby="fitting-h">
        <div className="wrap split split--text">
          <div>
            <h2 id="fitting-h">Experience Personalised Tailoring at Your Doorstep</h2>
            <p>Schedule a consultation with our master tailor and explore fabrics, styles and garment options at your convenience.</p>
            <p>Prefer to talk? <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a href={WHATSAPP}>WhatsApp</a>.</p>
          </div>
          <BookingForm action="Request a Home Fitting" />
        </div>
      </section>
    </>
  );
}

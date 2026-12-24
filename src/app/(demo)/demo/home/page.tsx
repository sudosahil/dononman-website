import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { Pic } from "@/components/Pic";
import { DemoFaqs, GarmentCard } from "@/components/demo/DemoParts";
import { OccasionPicker } from "@/components/demo/OccasionPicker";
import { FAQ_HOME } from "@/lib/faqs";
import { GARMENTS } from "@/lib/garments";
import { PLACES } from "@/lib/locations";
import { GOOGLE_REVIEWS, PHONE_DISPLAY, PHONE_TEL, PHOTO, RATES, REVIEWS, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Design demo: home | Dononman" };

const TRUST = ["Personal doorstep consultation", "Premium fabric selection", "Made to your measurements", "In-house tailoring workshop", "Trial and fitting assistance", "Doorstep delivery"];
const STEPS = [
  ["Request a Home Fitting", "Share your requirements and location."],
  ["Consultation & Measurements", "Our master tailor visits with fabric samples."],
  ["Tailoring & Trial", "Your garment is crafted in our workshop and fitted on you."],
  ["Final Delivery", "Your finished garment is delivered to your door."],
];
const WHY = [
  ["Doorstep convenience", "Fabric, measurements and trials happen where you are."],
  ["Personal styling help", "The master tailor advises on cloth, cut and colour."],
  ["Individual measurements", "Every garment is cut for one person."],
  ["In-house craftsmanship", "Cut and stitched in our own workshop in Sewri."],
  ["Trial and alterations", "Fitted before it is finished, altered free for 7 days after delivery."],
  ["Published prices", "Stitching charges are on the rate card, GST included."],
];
const DETAILS = ["Lapel styles", "Button options", "Pocket styles", "Inner lining", "Personal initials", "Collar styles", "Sleeve finishing", "Trouser details"];
const name = (n: string) => n.replace(/\b[a-z]/g, (c) => c.toUpperCase());
const PRICED = ["Shirt", "Blazer", "Two-piece suit", "Three-piece suit", "Jodhpuri or Prince suit"];

export default function DemoHome() {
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
          <div className="actions"><a className="button" href="#fitting">Request a Home Fitting</a><a className="button button--line" href="/demo/tailoring/">Explore Our Collection</a></div>
        </div>
      </section>

      <section className="trust" aria-label="What you get"><ul className="wrap">{TRUST.map((t) => <li key={t}>{t}</li>)}</ul></section>

      <section className="band" id="collection" aria-labelledby="collection-h">
        <div className="wrap">
          <div className="head"><h2 id="collection-h">Explore Our Collection</h2><a className="more" href="/demo/tailoring/">View All Collections</a></div>
          <ul className="cards cards--four">
            {GARMENTS.map((g) => <GarmentCard key={g.slug} sizes="(max-width: 899px) 50vw, 25vw" card={{ name: name(g.name), from: g.from, photo: g.photo, href: g.slug === "suits" ? "/demo/tailoring/#suits" : `/demo/tailoring/#${g.slug}` }} />)}
          </ul>
        </div>
      </section>

      <section className="band band--navy" aria-labelledby="occasions-h">
        <div className="wrap"><h2 id="occasions-h">Tailored for Every Occasion</h2><OccasionPicker /></div>
      </section>

      <section className="band" aria-labelledby="steps-h">
        <div className="wrap split">
          <figure className="photo photo--wide"><Pic photo={PHOTO.fitting} sizes="(max-width: 899px) 100vw, 50vw" /></figure>
          <div>
            <h2 id="steps-h">The Dononman Experience</h2>
            <ol className="steps">{STEPS.map(([t, l]) => <li key={t}><h3>{t}</h3><p>{l}</p></li>)}</ol>
            <a className="more" href="/how-it-works/">See How It Works</a>
          </div>
        </div>
      </section>

      <section className="band band--ivory" aria-labelledby="why-h">
        <div className="wrap split split--text">
          <h2 id="why-h">Why Choose Dononman</h2>
          <ul className="why">{WHY.map(([t, l]) => <li key={t}><h3>{t}</h3><p>{l}</p></li>)}</ul>
        </div>
      </section>

      <section className="detail" aria-labelledby="detail-h">
        <Pic className="detail__photo" photo={PHOTO.craft} sizes="100vw" />
        <div className="wrap"><div className="detail__card">
          <h2 id="detail-h">Every Detail, Tailored to You</h2>
          <p>Choose your fabric, lapel, buttons, lining and finishing details with the guidance of our master tailor.</p>
          <ul>{DETAILS.map((d) => <li key={d}>{d}</li>)}</ul>
          <a className="more" href="/fabrics-craft/">Explore Our Craftsmanship</a>
        </div></div>
      </section>

      <section className="band" aria-labelledby="fabric-h">
        <div className="wrap split split--flip">
          <div>
            <h2 id="fabric-h">Fabrics &amp; Craftsmanship</h2>
            <p>Feel the cloth before you choose it. The tailor brings suiting and shirting samples to your door, or you can use your own fabric.</p>
            <dl className="facts">
              <div><dt>Shirting fabric</dt><dd>₹1,100 to ₹4,500 a metre</dd></div>
              <div><dt>Suiting fabric</dt><dd>₹1,200 to ₹13,000 a metre</dd></div>
              <div><dt>Construction</dt><dd>Classic to full bespoke</dd></div>
            </dl>
            <a className="more" href="/fabrics-craft/">Explore Fabrics</a>
          </div>
          <div className="pair">
            <figure className="photo"><Pic photo={PHOTO.samples} sizes="(max-width: 899px) 50vw, 25vw" /></figure>
            <figure className="photo"><Pic photo={PHOTO.stitching} sizes="(max-width: 899px) 50vw, 25vw" /></figure>
          </div>
        </div>
      </section>

      {/* TODO(client): photographs of finished garments on clients, with permission, garment and occasion (plan, 6.9) */}
      <section className="band band--ivory" aria-labelledby="stories-h">
        <div className="wrap">
          <div className="head"><h2 id="stories-h">What Our Clients Say</h2><a className="more" href={GOOGLE_REVIEWS}>Read Google Reviews</a></div>
          <ul className="quotes">{REVIEWS.map((r) => <li key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><p>{r.name}</p></li>)}</ul>
        </div>
      </section>

      <section className="band" aria-labelledby="price-h">
        <div className="wrap split split--text">
          <div>
            <h2 id="price-h">Clear Pricing</h2>
            <p>Stitching charge, plus the fabric you choose, plus any extras: that is your quotation.</p>
            <p>The home visit costs ₹700, adjusted against your final invoice.</p>
            <a className="more" href="/pricing/">View Detailed Pricing</a>
          </div>
          <div>
            <table className="prices">
              <caption>Stitching charges, GST included. Fabric is extra.</caption>
              <thead><tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-end</th></tr></thead>
              <tbody>{RATES.filter(([g]) => PRICED.includes(g)).map(([g, c, h]) => <tr key={g}><th scope="row">{g}</th><td>{c}</td><td>{h}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="abroad" aria-labelledby="abroad-h">
        <figure className="photo"><Pic photo={PHOTO.measureCollar} sizes="(max-width: 899px) 100vw, 50vw" /></figure>
        <div className="abroad__words">
          <h2 id="abroad-h">Visiting India? Have Your Suit Tailored During Your Stay</h2>
          <p>Send your travel dates before you fly. The tailor comes to your hotel with fabric samples and returns for the trial.</p>
          <a className="button button--gold" href="/international-clients/">For International Clients</a>
          <h3>Where we visit</h3>
          <ul>{PLACES.map((p) => <li key={p.slug}><a href={`/locations/${p.slug}/`}>{p.name}</a></li>)}</ul>
        </div>
      </section>

      <DemoFaqs items={FAQ_HOME} />

      <section className="band band--ivory" id="fitting" aria-labelledby="fitting-h">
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

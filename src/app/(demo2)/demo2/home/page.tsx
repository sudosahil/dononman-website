import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { HeroFull } from "@/components/HeroFull";
import { Pic } from "@/components/Pic";
import { DemoFaqs } from "@/components/demo/DemoParts";
import { COLLECTION, OCCASIONS, tile } from "@/components/demo2/items";
import { Tiles } from "@/components/demo2/Original";
import { PinnedSteps, type Step } from "@/components/demo2/PinnedSteps";
import { IndexList, JacketPoints, Panels, Quotes } from "@/components/demo2/Pickers";
import { FAQ_HOME } from "@/lib/faqs";
import { PLACES } from "@/lib/locations";
import { GOOGLE_REVIEWS, PHONE_DISPLAY, PHONE_TEL, PHOTO, RATES, REVIEWS, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Design demo 2: home | Dononman" };

const TRUST = ["Consultation at your door", "Fabric samples brought to you", "Made to your measurements", "Our own workshop", "A trial before delivery", "Delivered to your door"];
const STEPS: Step[] = [
  { title: "Request a Home Fitting", line: "Share what you need and where you are. We confirm a day and a time.", photo: PHOTO.samples },
  { title: "Consultation & Measurements", line: "Our master tailor visits with fabric samples, measures you and agrees the design.", photo: PHOTO.measureShoulder },
  { title: "Tailoring & Trial", line: "Your garment is cut and stitched in our workshop, then fitted on you.", photo: PHOTO.fitting },
  { title: "Final Delivery", line: "It comes to your door in 7 to 10 days. Alterations are free for 7 days after.", photo: PHOTO.greySuit },
];
const PRICED = ["Shirt", "Blazer", "Two-piece suit", "Three-piece suit", "Jodhpuri or Prince suit"];

export default function Demo2Home() {
  return (
    <>
      <HeroFull cta={{ href: "#fitting", label: "Request a home fitting" }} second={{ href: "/demo2/tailoring/", label: "Explore our collection" }} />

      <section className="promise" aria-label="What you get"><ul className="wrap">{TRUST.map((t) => <li key={t}>{t}</li>)}</ul></section>

      <section aria-label="Suits and blazers"><Tiles items={[COLLECTION[0], COLLECTION[2]].map((g) => tile(g))} /></section>

      <section className="band" id="collection" aria-labelledby="collection-h">
        <div className="wrap"><div className="head"><h2 id="collection-h">Explore Our Collection</h2><a className="more" href="/demo2/tailoring/">View All Collections</a></div><IndexList items={COLLECTION} /></div>
      </section>

      <section aria-label="The home fitting"><Tiles wide items={[{ name: "The Home Fitting", line: "The tailor comes to you with fabric samples, and checks the fit on you before the suit is finished.", cta: "See How It Works", href: "/how-it-works/", photo: PHOTO.fittingWide }]} /></section>

      <section className="band band--flush" aria-labelledby="occasions-h">
        <div className="wrap head"><h2 id="occasions-h">Tailored for Every Occasion</h2></div>
        <Panels items={OCCASIONS} />
      </section>

      <section className="band band--ivory" aria-labelledby="steps-h">
        <div className="wrap"><h2 id="steps-h">The Dononman Experience</h2><PinnedSteps steps={STEPS} /></div>
      </section>

      <section aria-labelledby="detail-h"><JacketPoints /></section>

      <section className="band" aria-labelledby="stories-h">
        <div className="wrap"><div className="head"><h2 id="stories-h">What Our Clients Say</h2><a className="more" href={GOOGLE_REVIEWS}>Read Google Reviews</a></div><Quotes reviews={REVIEWS} /></div>
      </section>

      <section className="pair" aria-labelledby="price-h">
        <Tiles wide items={[{ name: "Made in Our Own Workshop", line: "Cut and stitched by our own tailors.", cta: "See Fabrics & Craft", href: "/fabrics-craft/", photo: PHOTO.stitching }]} />
        <div className="pair__text">
          <h2 id="price-h">Clear Pricing</h2>
          <table className="prices">
            <caption>Stitching charges, GST included. Fabric is extra: suiting ₹1,200 to ₹13,000 a metre, shirting ₹1,100 to ₹4,500.</caption>
            <thead><tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-end</th></tr></thead>
            <tbody>{RATES.filter(([g]) => PRICED.includes(g)).map(([g, c, h]) => <tr key={g}><th scope="row">{g}</th><td>{c}</td><td>{h}</td></tr>)}</tbody>
          </table>
          <a className="more" href="/pricing/">View Detailed Pricing</a>
        </div>
      </section>

      <section className="pair pair--ivory" aria-labelledby="abroad-h">
        <div className="pair__text">
          <h2 id="abroad-h">Visiting India? Have Your Suit Tailored During Your Stay</h2>
          <p>Send your travel dates before you fly. The tailor comes to your hotel with fabric samples and returns for the trial.</p>
          <ul className="places" aria-label="Where we visit">{PLACES.map((p) => <li key={p.slug}><a href={`/locations/${p.slug}/`}>{p.name}</a></li>)}</ul>
          <a className="button" href="/international-clients/">For International Clients</a>
        </div>
        <Pic photo={PHOTO.samples} sizes="(max-width: 899px) 100vw, 100vw" />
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

// Sections from the team's feedback (19 Dec 2026): the homepage order in its section 21, reused on inner pages.
import { Pic } from "./Pic";
import { MArrow } from "./kit";
import { BookingForm } from "./BookingForm";
import {
  COLLECTION, EMAIL, FABRIC_NOTE, HOURS, PENDING, PHONE_DISPLAY, PHONE_TEL, WHATSAPP, FAQ, GOOGLE_REVIEWS, LOCATIONS, MAIN_ACTION, OCCASIONS, PHOTO, REVIEWS, STEPS, VISIT_CHARGE, WHY,
  type Photo,
} from "@/lib/site";

function Head({ id, title, line, center }: { id: string; title: string; line?: string; center?: boolean }) {
  return (
    <div className={`b-head${center ? " b-head--center" : ""}`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {line ? <p>{line}</p> : null}
    </div>
  );
}

// 3. Trust and service highlights: confirmed facts only
export function Highlights() {
  return (
    <section className="b-highlights" aria-label="Service highlights">
      <div className="wrap"><ul>
        <li><b>Home, hotel or office</b><span>Measured where you are</span></li>
        <li><b>Our own workshop</b><span>Cut and stitched by our tailors</span></li>
        <li><b>7 to 10 days</b><span>Standard delivery</span></li>
        <li><b>Free alterations</b><span>If the fit needs adjusting</span></li>
      </ul></div>
    </section>
  );
}

// 4. Explore Our Collection: every garment with its photograph, name, line and starting stitching price
export function Collection({ id = "collection", title = "Explore Our Collection", detailHref }: { id?: string; title?: string; detailHref?: (id: string) => string }) {
  return (
    <section className="section b-sec b-collection" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <Head id={id} title={title} line={`Prices are stitching charges, including GST. ${FABRIC_NOTE}`} />
        <ul className="b-cards">
          {COLLECTION.map((g) => (
            <li key={g.id} id={detailHref ? undefined : g.id} className="b-card">
              <div className={`b-card__img${g.photo ? "" : " b-card__img--type"}`}>
                {g.photo ? <Pic photo={g.photo} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" /> : (
                  // TODO(client): a photograph of this garment
                  <span aria-hidden="true"><img src="/logo/bowtie-brass.png" alt="" width={48} height={29} />{g.name}</span>
                )}
              </div>
              <h3>{g.name}</h3>
              <p>{g.line}</p>
              <p className="b-card__price">{g.from}</p>
              <a className="b-link" href={detailHref ? detailHref(g.id) : "/book/"} aria-label={`${detailHref ? "View details" : MAIN_ACTION}: ${g.name}`}>
                {detailHref ? "View Details" : MAIN_ACTION}<MArrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 5. Tailored for Every Occasion
export function Occasions({ base = "/tailoring/" }: { base?: string }) {
  return (
    <section className="section b-sec b-ivory" id="occasions" aria-labelledby="occasions-h">
      <div className="wrap">
        <Head id="occasions" title="Tailored for Every Occasion" line="Tell us the occasion, and we suggest the garment and the cloth at your fitting." />
        <ul className="b-occasions">
          {OCCASIONS.map((o) => (
            <li key={o.name}><a href={`${base}${o.href}`}><h3>{o.name}</h3><p>{o.products}</p><span className="b-occasions__go" aria-hidden="true"><MArrow /></span></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 6. How It Works: the four steps, each with a real photograph
const STEP_PHOTOS: Photo[] = [PHOTO.samples, PHOTO.measureShoulder, PHOTO.fitting, PHOTO.greySuit];
export function Steps({ id = "how-it-works", link = true, title = "How It Works" }: { id?: string; link?: boolean; title?: string }) {
  return (
    <section className="section b-sec b-navy" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <Head id={id} title={title} line="Doorstep tailoring in four steps, from your request to the finished garment at your door." />
        <ol className="b-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <div className="b-steps__img"><Pic photo={STEP_PHOTOS[i]} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" /></div>
              <span className="b-steps__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        {link ? <p className="b-after"><a className="btn btn--gold" href="/book/">{MAIN_ACTION}<MArrow /></a></p> : null}
      </div>
    </section>
  );
}

// 7. Why Choose Dononman
export function Why() {
  return (
    <section className="section b-sec" id="why" aria-labelledby="why-h">
      <div className="wrap"><div className="b-split">
        <div className="b-split__img"><Pic photo={PHOTO.fittingWide} sizes="(max-width: 1023px) 100vw, 50vw" /></div>
        <div>
          <Head id="why" title="Why Choose Dononman" />
          <ul className="b-why">
            {WHY.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}
          </ul>
        </div>
      </div></div>
    </section>
  );
}

// 8. Fabrics and Craftsmanship: close-ups from our own work
export function Craft({ link = true }: { link?: boolean }) {
  const shots: [Photo, string][] = [[PHOTO.samples, "Fabric selection"], [PHOTO.craft, "Inner lining"], [PHOTO.stitching, "Workshop stitching"], [PHOTO.fitting, "Lapel at the trial"]];
  return (
    <section className="section b-sec b-ivory" id="craft" aria-labelledby="craft-h">
      <div className="wrap">
        <Head id="craft" title="Fabrics and Craftsmanship" line="Choose the cloth and how the jacket is built, from Classic to full bespoke. Every garment is cut and stitched in our own workshop." />
        <ul className="b-craft">
          {shots.map(([p, label]) => (
            <li key={label}><div className="b-craft__img"><Pic photo={p} sizes="(max-width: 1023px) 50vw, 25vw" /></div><p>{label}</p></li>
          ))}
        </ul>
        {/* TODO(client): close-ups of buttonholes, collar construction, hand stitching, sleeve finishing and monograms */}
        {link ? <p className="b-after"><a className="b-link" href="/fabrics-craft/">Explore Fabrics &amp; Craftsmanship<MArrow /></a></p> : null}
      </div>
    </section>
  );
}

// 9. Client Stories and Reviews
export function Reviews({ id = "reviews" }: { id?: string }) {
  return (
    <section className="section b-sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <Head id={id} title="Client Stories" line="What clients wrote about us on Google." center />
        <div className="b-quotes">
          {REVIEWS.map((r) => (
            <figure key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}, Google review</figcaption></figure>
          ))}
        </div>
        <p className="b-after b-after--center"><a className="b-link" href={GOOGLE_REVIEWS}>Read All Reviews on Google<MArrow /></a></p>
      </div>
    </section>
  );
}

// 10. Pricing Overview
export function PriceOverview() {
  const rows = [["Two-piece suit stitching", "from ₹8,000"], ["Two-piece tuxedo stitching", "from ₹9,999"], ["Blazer stitching", "from ₹6,500"], ["Shirt stitching", "from ₹1,250"]];
  return (
    <section className="section b-sec b-ivory" id="pricing" aria-labelledby="pricing-h">
      <div className="wrap"><div className="b-split b-split--rev">
        <div>
          <Head id="pricing" title="Pricing Overview" line="Stitching charges, including GST." />
          <ul className="rows">{rows.map(([n, v]) => <li key={n}><span className="rows__name">{n}</span><span className="rows__value">{v}</span></li>)}</ul>
          <p className="b-note">{FABRIC_NOTE}</p>
          <p className="b-note">{VISIT_CHARGE}</p>
          <p className="b-after"><a className="btn btn--primary" href="/pricing/">See the Full Rate Card<MArrow /></a></p>
        </div>
        <div className="b-split__img"><Pic photo={PHOTO.craft} sizes="(max-width: 1023px) 100vw, 50vw" /></div>
      </div></div>
    </section>
  );
}

// 11. Our Service Locations
export function Locations() {
  return (
    <section className="section b-sec" id="locations" aria-labelledby="locations-h">
      <div className="wrap">
        <Head id="locations" title="Our Service Locations" line="Our tailor comes to your home, hotel or office in these areas." center />
        <ul className="b-locations">
          {LOCATIONS.map((l) => <li key={l.name}><h3>{l.name}</h3><p>{l.line}</p></li>)}
        </ul>
        {/* TODO(client): dedicated location pages once the areas are confirmed (team feedback, section 14) */}
      </div>
    </section>
  );
}

// 12. FAQs
export function Faq({ id = "faq" }: { id?: string }) {
  return (
    <section className="section b-sec b-ivory" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap"><div className="b-faq">
        <Head id={id} title="Frequently Asked Questions" line="What clients ask before the first visit." />
        <div className="b-faq__list">
          {FAQ.map((f) => (
            <details key={f.q}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>
          ))}
        </div>
      </div></div>
    </section>
  );
}

// What a client should know before sending a request (team feedback, section 13). Unconfirmed items stay out.
export function BookingInfo() {
  return (
    <ul className="b-info">
      <li><b>Home visit charge</b><span>₹700, adjusted against your final invoice.</span></li>
      <li><b>Confirmation</b><span>We call or message you on WhatsApp to confirm a day and a time.</span></li>
      <li><b>Visit hours</b><span>{HOURS}.</span></li>
      {PENDING.replyTime ? <li><b>Reply time</b><span>{PENDING.replyTime}</span></li> : null}
      {/* TODO(client): reply time (question 6) and the cancellation or no-order policy for the ₹700 charge (question 4) */}
    </ul>
  );
}

// 13. Request a Home Fitting, with the form on the page
export function BookSection({ id = "book", title = "Request a Home Fitting", h1 }: { id?: string; title?: string; h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section className="section b-sec b-book" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap"><div className="b-book__grid">
        <div className="b-book__side">
          <div className="b-head"><H id={`${id}-h`}>{title}</H><p>Our master tailor visits your home, hotel or office with fabric samples.</p></div>
          <BookingInfo />
          <ul className="b-reach" id="contact-h">
            <li><a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a></li>
            <li><a href={WHATSAPP}>Message on WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        <div className="form-card"><BookingForm /></div>
      </div></div>
    </section>
  );
}

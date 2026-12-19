import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, MArrow } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { CONSTRUCTION, FABRIC_NOTE, MAIN_ACTION, PHOTO, RATES, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing: stitching charges and fabric cost",
  description: "Stitching charge plus the fabric you choose is your garment quotation. Shirts from ₹1,250, suits from ₹8,000. Prices include GST. Home visit ₹700, adjusted against your invoice.",
  alternates: { canonical: "/pricing/" },
  openGraph: { title: "Dononman prices: stitching charges and fabric", description: "Shirts from ₹1,250, suits from ₹8,000, prices with GST." },
};

export default function PricingPage() {
  return (
    <>
      <Nav current="/pricing/" />
      <main id="top">
        <HeroFull compact title="Pricing" line="Shirt stitching from ₹1,250, two-piece suit stitching from ₹8,000, including GST. Fabric charges are additional and depend on your selection." photos={[PHOTO.samples, PHOTO.greySuit]} cta={{ href: "#rates", label: "See the Rate Card" }} second={{ href: "/book/", label: MAIN_ACTION }} />
        <section className="section" id="tiers" aria-labelledby="tiers-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head"><h2 id="tiers-h">Prices by Construction Tier</h2><p>Classic and High-end apply to every garment in the rate card below. Semi-bespoke and full bespoke are for blazers. Blazer stitching shown, including GST.</p></div>
              <ul className="rows">
                {CONSTRUCTION.map((t) => <li key={t.name}><span className="rows__name">{t.name}<small>{t.line}</small></span><span className="rows__value">Blazer {t.price}</span></li>)}
              </ul>
            </div>
            <div className="frame frame--photo frame--square span-6 start-7"><Pic className="frame__img" photo={PHOTO.craft} /></div>
          </div>
        </section>
        <section className="section" id="rates" aria-labelledby="rates-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head"><h2 id="rates-h">Stitching Charges by Garment</h2><p className="b-note">{FABRIC_NOTE}</p></div>
              <table className="rate">
                <caption className="sr-only">Stitching charges by garment and tier, including GST</caption>
                <thead><tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-end</th></tr></thead>
                <tbody>
                  {RATES.map(([g, c, h]) => (
                    <tr key={g}><th scope="row">{g}</th><td className={c ? undefined : "none"}>{c ?? <><span aria-hidden="true">—</span><span className="sr-only">Not listed</span></>}</td><td>{h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="span-6 start-7 stack-4 rate-notes">
              {/* TODO(client): what a dash means (question 3). Shown as "not listed", never as free. */}
              <p>All prices are stitching charges in rupees, including GST.</p>
              <p>{FABRIC_NOTE} See the fabric prices below.</p>
              <p>A dash means the rate card lists no price for that tier.</p>
            </div>
          </div>
        </section>
        <section className="section lux-half" id="fabric" aria-labelledby="fabric-h">
          <figure className="lux-half__img"><Pic photo={PHOTO.redJacket} sizes="(max-width: 1023px) 100vw, 50vw" /></figure>
          <div className="lux-half__text">
            <h2 id="fabric-h">Fabric and Other Charges</h2>
            <p>The stitching charge is not the price of a finished garment. Add the fabric you choose.</p>
            <ul className="rows">
              <li><span className="rows__name">Shirting fabric</span><span className="rows__value">₹1,100 to ₹4,500 a metre</span></li>
              <li><span className="rows__name">Suiting fabric</span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
              <li><span className="rows__name">GST</span><span className="rows__value">Included in stitching charges</span></li>
              <li><span className="rows__name">Home visit</span><span className="rows__value">₹700, adjusted against your invoice</span></li>
              <li><span className="rows__name">Alterations<small>If the fit needs adjusting after delivery</small></span><span className="rows__value">Free</span></li>
              <li><span className="rows__name">Payment<small>Premium fabrics and bulk orders may need a partial advance</small></span><span className="rows__value">Cash, UPI, transfer</span></li>
              {/* TODO(client): customisation charges, express delivery charge, payment terms for foreign clients (questions 2, 5) */}
            </ul>
            <p>{VISIT_CHARGE}</p>
            <div className="btn-row"><a className="btn btn--primary" href="/book/">{MAIN_ACTION}<MArrow /></a></div>
          </div>
        </section>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav, MArrow } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { CONSTRUCTION, MAIN_ACTION, PHOTO, RATES, VISIT_CHARGE } from "@/lib/site";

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
        <HeroFull title="Custom suit tailoring prices" line="Shirts from ₹1,250, suits from ₹8,000, prices with GST. The home visit costs ₹700, adjusted against your invoice." photos={[PHOTO.suitGrey, PHOTO.blazerBeige, PHOTO.jacketCharcoal]} second={{ href: "#rates", label: "See the rate card" }} />
        <section className="section" id="tiers" aria-labelledby="tiers-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head"><h2 id="tiers-h">Prices by construction tier</h2><p>Classic and High-end are the two tiers in the rate card below. The two top tiers are for blazers.</p></div>
              <ul className="rows">
                <li><span className="rows__name">Classic<small>Made to your measurements in our workshop</small></span><span className="rows__value">Rate card</span></li>
                <li><span className="rows__name">High-end<small>The higher tier for blazers, suits and tuxedos</small></span><span className="rows__value">Rate card</span></li>
                {CONSTRUCTION.slice(2).map((t) => <li key={t.name}><span className="rows__name">{t.name}<small>{t.line}</small></span><span className="rows__value">{t.price}</span></li>)}
              </ul>
            </div>
            <div className="frame frame--photo frame--square span-6 start-7"><Pic className="frame__img" photo={PHOTO.tweedOpen} /></div>
          </div>
        </section>
        <CatalogueSection label="What the rate card makes" rows={[{ kind: "four", tiles: [{ title: "Suits", href: "/tailoring/#suits", cta: "From ₹8,000", photos: [PHOTO.suitGrey] }, { title: "Blazers", href: "/tailoring/#blazers", cta: "From ₹6,500", photos: [PHOTO.blazerBeige] }, { title: "Waistcoats", href: "/tailoring/#waistcoats", cta: "From ₹4,000", photos: [PHOTO.waistcoatNavy] }, { title: "Shirts", href: "/tailoring/#shirts", cta: "From ₹1,250", photos: [PHOTO.shirtWhite] }] }]} />
        <section className="section" id="rates" aria-labelledby="rates-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head"><h2 id="rates-h">Stitching prices by garment</h2></div>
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
              <p>Fabric is extra: see the fabric prices below.</p>
              <p>A dash means the rate card lists no price for that tier.</p>
            </div>
          </div>
        </section>
        <section className="section lux-half" id="fabric" aria-labelledby="fabric-h">
          <figure className="lux-half__img"><Pic photo={PHOTO.liningLabel} sizes="(max-width: 1023px) 100vw, 50vw" /></figure>
          <div className="lux-half__text">
            <h2 id="fabric-h">Fabric and the home visit</h2>
            <p>The stitching charge is not the price of a finished garment. Add the fabric you choose.</p>
            <ul className="rows">
              <li><span className="rows__name">Shirting fabric</span><span className="rows__value">₹1,100 to ₹4,500 a metre</span></li>
              <li><span className="rows__name">Suiting fabric</span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
              <li><span className="rows__name">Payment<small>Premium fabrics and bulk orders may need a partial advance</small></span><span className="rows__value">Cash, UPI, transfer</span></li>
            </ul>
            <p>{VISIT_CHARGE}</p>
            <div className="btn-row"><a className="btn btn--primary" href="/book/">{MAIN_ACTION}<MArrow /></a></div>
          </div>
        </section>
      </main>
    </>
  );
}

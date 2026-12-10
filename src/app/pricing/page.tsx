import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { Arrow } from "@/components/Arrow";
import { CONSTRUCTION, MAIN_ACTION, PHOTO, RATES, STOCK, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing: stitching charges and fabric cost",
  description: "Stitching charge plus the fabric you choose is your garment quotation. Shirts from ₹1,250, suits from ₹8,000. Prices include GST. Home visit ₹700, adjusted against your invoice.",
  alternates: { canonical: "/pricing/" },
};

export default function PricingPage() {
  return (
    <main id="top">
      <PageHead title="Custom suit tailoring prices" lead="Your quotation is the stitching charge plus the fabric you choose. All prices are in rupees and include GST." image={STOCK.workshop} primaryHref="#book" />
      <section className="sec" aria-labelledby="tiers-h">
        <div className="wrap">
          <div className="shead">
            <h2 id="tiers-h" className="h2">The four construction tiers</h2>
            <p className="lede">Classic and High-end are the two tiers in the rate card. The two top tiers are for blazers.</p>
          </div>
          <div className="tiers">
            <div className="tier"><h3 className="h3">Classic</h3><p>Made to your measurements in our workshop.</p></div>
            <div className="tier"><h3 className="h3">High-end</h3><p>The higher tier for blazers, suits and tuxedos.</p></div>
            {CONSTRUCTION.slice(2).map((tier) => (
              <div key={tier.name} className="tier"><span className="tier__price">{tier.price}</span><h3 className="h3">{tier.name}</h3><p>{tier.line}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec--sand" aria-labelledby="rates-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="rates-h" className="h2">Stitching charges by garment</h2>
            <div className="rate-wrap">
              <table className="rate">
                <caption className="sr-only">Stitching charges by garment and tier, including GST</caption>
                <thead><tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-end</th></tr></thead>
                <tbody>
                  {RATES.map(([garment, classic, high]) => (
                    <tr key={garment}>
                      <th scope="row">{garment}</th>
                      <td className={classic ? undefined : "none"}>{classic ?? <><span aria-hidden="true">—</span><span className="sr-only">Not listed</span></>}</td>
                      <td>{high}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* TODO(client): confirm what a dash means before launch (question 3). Shown as "not listed", never as free. */}
            <p className="small muted">Fabric is extra. A dash means the rate card lists no price for that tier.</p>
          </div>
          <div className="pic"><Pic photo={PHOTO.blazerBeige} /></div>
        </div>
      </section>
      <section className="sec" id="book" aria-labelledby="fabric-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="fabric-h" className="h2">Fabric costs and the home visit</h2>
            <p className="lede">The stitching charge is not the price of a finished garment. Add the fabric you choose.</p>
            <ul className="lines">
              <li><b>Shirting fabric</b><span>₹1,100 to ₹4,500 a metre</span></li>
              <li><b>Suiting fabric</b><span>₹1,200 to ₹13,000 a metre</span></li>
              <li><b>Your own fabric</b><p>Welcome. Bring it to the visit.</p></li>
              <li><b>Payment</b><p>Cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance.</p></li>
            </ul>
            <p className="small">{VISIT_CHARGE}</p>
            <a className="btn" href="/book/">{MAIN_ACTION}<Arrow /></a>
          </div>
          <div className="pic"><Pic photo={PHOTO.tweedOpen} /></div>
        </div>
      </section>
    </main>
  );
}

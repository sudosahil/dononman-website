import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { RATES, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing: stitching charges and fabric cost | Dononman",
  description: "Stitching charge plus selected fabric cost is your garment quotation. Shirts from ₹1,250, suits from ₹8,000. Prices include GST.",
  alternates: { canonical: "/pricing/" },
};

export default function PricingPage() {
  return (
    <main id="top">
      <PageHead
        label="Pricing"
        title="Custom suit tailoring prices"
        lead="Stitching charge plus the fabric you choose is your quotation. Shirts from ₹1,250, suits from ₹8,000. Any extras are confirmed with you before you order."
        image={{ src: "/stock/34563855.jpg", alt: "A tailor sewing at a long table in a workshop with shelves of thread", pos: "50% 50%" }}
        facts={[["Prices", "Include GST"], ["Home visit", "₹700, adjusted"], ["Payment", "Cash, UPI or transfer"], ["Alterations", "Free"]]}
      />
      <section className="sec" aria-labelledby="rates-h">
        <div className="wrap">
          <div className="shead">
            <div className="shead__lead"><p className="label">Rate card</p><h2 id="rates-h" className="h-lg">Stitching charges</h2></div>
            <p className="lede">By garment and tier, including GST.</p>
          </div>
          <table className="rate">
            <caption className="sr-only">Stitching charges by garment and tier, including GST</caption>
            <thead>
              <tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-end</th></tr>
            </thead>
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
          <p className="small muted" style={{ marginTop: 20 }}>A dash means the rate card lists no price for that tier.</p>
        </div>
      </section>
      <section className="sec on-white" aria-labelledby="terms-h">
        <div className="wrap g12 duo duo--rev">
          <div className="duo__pic"><img src="/stock/6766373.jpg" alt="A tailor's tape measure across a client's grey check waistcoat" loading="lazy" style={{ objectPosition: "50% 40%" }} /></div>
          <div className="duo__text">
            <p className="label">The terms</p>
            <h2 id="terms-h" className="h-lg">What the price covers</h2>
            <ul className="lines" style={{ width: "100%" }}>
              <li><b>GST</b><p>Prices include GST.</p></li>
              <li><b>Home visit</b><p>{VISIT_CHARGE}</p></li>
              <li><b>Timing</b><p>Standard orders take 7 to 10 days. Express takes 3 days for select garments.</p></li>
              <li><b>Alterations</b><p>Free if the fit needs adjusting.</p></li>
              <li><b>Payment</b><p>Cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance.</p></li>
            </ul>
            <a className="link" href="/fabrics-craft/">See fabric prices</a>
          </div>
        </div>
      </section>
    </main>
  );
}

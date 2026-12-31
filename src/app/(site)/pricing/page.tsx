import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Points, Rows } from "@/components/Parts";
import { FAQ_PRICES } from "@/lib/faqs";
import { CONSTRUCTION, EXPRESS, PHOTO, RATES, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom suit stitching charges and fabric prices",
  description: "Stitching charge plus the fabric you choose is your garment quotation. Shirts from ₹1,250, suits from ₹8,000. Prices include GST. Home visit ₹700, adjusted against your invoice.",
  alternates: { canonical: "/pricing/" },
  openGraph: { title: "Dononman prices: stitching charges and fabric", description: "Shirts from ₹1,250, suits from ₹8,000, prices with GST." },
};

export default function PricingPage() {
  return (
    <>
      <Nav current="/pricing/" />
      <main id="top">
        <PageHero title="Custom Suit Tailoring Prices" line="Shirts from ₹1,250, suits from ₹8,000, prices with GST. The home visit costs ₹700, adjusted against your invoice." photos={[PHOTO.samples]} second={{ href: "#rates", label: "See the Rate Card" }} />
        <Crumbs trail={[["/pricing/", "Pricing"]]} />
        <Points id="quotation" title="What Your Quotation Includes" ground="white" items={[
          { name: "Stitching charge", line: "From the rate card, with GST. It covers the making of the garment." },
          { name: "Fabric", line: "Priced by the metre. Nothing to add if you bring your own." },
          { name: "Extras", line: "Only what you ask for, priced before you confirm the order." },
          { name: "After delivery", line: "Alterations are complimentary for seven days." },
        ]} />
        <SplitSection id="tiers" title="Prices by Construction Tier" photo={PHOTO.craft}>
          <p>Classic and High-End are the two tiers in the rate card below. The two top tiers are for blazers.</p>
          <Rows rows={[
            { name: "Classic", line: "Made to your measurements in our workshop", value: "Rate card" },
            { name: "High-End", line: "The higher tier for blazers, suits and tuxedos", value: "Rate card" },
            ...CONSTRUCTION.slice(2).map((t) => ({ name: t.name, line: t.line, value: t.price })),
          ]} />
          <a className="more" href="/made-to-measure-tailoring/">Compare Made-to-Measure</a>
        </SplitSection>
        <section className="band band--navy" id="rates" aria-labelledby="rates-h">
          <div className="wrap split split--text">
            <div>
              <h2 id="rates-h">Stitching Prices by Garment</h2>
              {/* TODO(client): what a dash means (question 3). Shown as "not listed", never as free. */}
              <p><strong>Stitching charge + fabric + any extras = your quotation.</strong></p>
              <p>The prices here are stitching charges in rupees, including GST. Fabric is extra: see the fabric prices below.</p>
              {/* TODO(client): the date this rate card took effect, and the price list for extras and express */}
              <p>A dash means the rate card lists no price for that tier.</p>
            </div>
            <table className="prices rates-table">
              <caption className="sr-only">Stitching charges by garment and tier, including GST</caption>
              <thead><tr><th scope="col">Garment</th><th scope="col">Classic</th><th scope="col">High-End</th></tr></thead>
              <tbody>
                {RATES.map(([g, c, h]) => (
                  <tr key={g}><th scope="row">{g}</th><td>{c ?? <><span aria-hidden="true">—</span><span className="sr-only">Not listed</span></>}</td><td>{h}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <SplitSection id="fabric" title="Fabric and the Home Visit" photo={PHOTO.redJacket}>
          <p>The stitching charge is not the price of a finished garment. Add the fabric you choose.</p>
          <Rows rows={[
            { name: "Shirting fabric", value: "₹1,100–₹4,500 per metre" },
            { name: "Suiting fabric", value: "₹1,200–₹13,000 per metre" },
            { name: "Payment", line: "Premium fabrics and bulk orders may need a partial advance", value: "Cash, UPI, transfer" },
          ]} />
          <p>{VISIT_CHARGE} If you do not order, there is no invoice to adjust it against.</p>
          <p>{EXPRESS}</p>
          <a className="more" href="/fabrics/">Explore Fabrics</a>
        </SplitSection>
        <Faqs items={FAQ_PRICES} title="Questions About Prices" />
        <Closing title="Request a Quotation at Home" />
      </main>
    </>
  );
}

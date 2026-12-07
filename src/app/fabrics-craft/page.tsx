import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CONSTRUCTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fabrics and craft: how a Dononman jacket is built | Dononman",
  description: "Choose how the jacket is built, from Classic at ₹6,500 to full bespoke at ₹35,000, then the cloth: shirting from ₹1,100 a metre, suiting from ₹1,200 a metre.",
  alternates: { canonical: "/fabrics-craft/" },
};

export default function FabricsCraftPage() {
  return (
    <main id="top">
      <PageHead
        label="Fabrics and craft"
        title="Fabrics and construction for every suit"
        lead="Choose how the jacket is built, then the cloth. Bring your own fabric or choose from our collection at the visit. Shirting from ₹1,100 a metre."
        image={{ src: "/stock/8817549.jpg", alt: "Close view of dark blue wool cloth with a diagonal weave", pos: "50% 50%" }}
        secondary={{ href: "/pricing/", label: "See pricing" }}
        facts={[["Shirting", "₹1,100–₹4,500 a metre"], ["Suiting", "₹1,200–₹13,000 a metre"], ["Blazer construction", "₹6,500–₹35,000"], ["Your own fabric", "Accepted"]]}
      />
      <section className="sec on-ink" aria-labelledby="construction-h">
        <div className="wrap">
          <div className="shead">
            <div className="shead__lead"><p className="label">Construction</p><h2 id="construction-h" className="h-lg">How the jacket is built</h2></div>
            <p className="lede">Prices are blazer stitching charges.</p>
          </div>
          <div className="tiers">
            {CONSTRUCTION.map((tier) => (
              <div key={tier.name} className="tier">
                <span className="tier__price">{tier.price}</span>
                <h3>{tier.name}</h3>
                <p>{tier.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" aria-labelledby="fabric-h">
        <div className="wrap g12 duo">
          <div className="duo__pic"><img src="/stock/31778601.jpg" alt="Rows of blue and teal fabric swatches with pinked edges" loading="lazy" style={{ objectPosition: "50% 50%" }} /></div>
          <div className="duo__text">
            <p className="label">Cloth</p>
            <h2 id="fabric-h" className="h-lg">Fabric, priced by the metre</h2>
            <p className="lede">Fabric is added to the stitching charge. Bring your own or choose ours at the visit.</p>
            <ul className="lines" style={{ width: "100%" }}>
              <li><b>Shirting</b><span>₹1,100–₹4,500 a metre</span><p>Bring your own or choose ours at the visit.</p></li>
              <li><b>Suiting</b><span>₹1,200–₹13,000 a metre</span><p>For trousers, blazers and waistcoats.</p></li>
            </ul>
            <a className="link" href="/pricing/">See the full rate card</a>
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { CONSTRUCTION, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fabrics and craft: how a Dononman jacket is built",
  description: "Choose how the jacket is built, from Classic to full bespoke, then the cloth. Bring your own fabric or choose from our collection at the visit.",
  alternates: { canonical: "/fabrics-craft/" },
};

export default function FabricsCraftPage() {
  return (
    <main id="top">
      <PageHead title="Fabrics and construction for every jacket" lead="Choose how the jacket is built, then the cloth. Bring your own fabric or choose from our collection at the visit." image={PHOTO.blazerAngle} secondary={{ href: "/pricing/", label: "See pricing" }} />
      <section className="sec sec--sand" aria-labelledby="construction-h">
        <div className="wrap">
          <div className="shead">
            <h2 id="construction-h" className="h2">How the jacket is built</h2>
            <p className="lede">Prices are blazer stitching charges, including GST.</p>
          </div>
          <div className="tiers">
            {CONSTRUCTION.map((tier) => (
              <div key={tier.name} className="tier">
                <span className="tier__price">{tier.price}</span>
                <h3 className="h3">{tier.name}</h3>
                <p>{tier.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" aria-labelledby="fabric-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="fabric-h" className="h2">Fabric, priced by the metre</h2>
            <p className="lede">Fabric is added to the stitching charge. Bring your own or choose ours at the visit.</p>
            <ul className="lines">
              <li><b>Shirting</b><span>₹1,100 to ₹4,500 a metre</span></li>
              <li><b>Suiting</b><span>₹1,200 to ₹13,000 a metre</span><p>For trousers, blazers and waistcoats.</p></li>
            </ul>
            <a className="link" href="/pricing/">See the full rate card</a>
          </div>
          <div className="pic"><Pic photo={PHOTO.tweedLabel} /></div>
        </div>
      </section>
    </main>
  );
}

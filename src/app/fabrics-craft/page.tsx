import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
import { Craft } from "@/components/Sections";
import { CONSTRUCTION, FABRIC_NOTE, PHOTO } from "@/lib/site";
export const metadata: Metadata = {
  title: "Fabrics and craft: how a Dononman jacket is built",
  description: "Choose how the jacket is built, from Classic to full bespoke, then the cloth. Bring your own fabric or choose from our collection at the visit.",
  alternates: { canonical: "/fabrics-craft/" },
  openGraph: { title: "Fabrics and construction at Dononman", description: "Four ways a jacket is built, and fabric priced by the metre." },
};

export default function FabricsCraftPage() {
  return (
    <>
      <Nav current="/fabrics-craft/" />
      <main id="top">
        <HeroFull compact title="Fabrics & Craftsmanship" line="Choose how the jacket is built, then the cloth. Suiting from ₹1,200 a metre, or bring your own." photos={[PHOTO.samples]} second={{ href: "/pricing/", label: "See the Prices" }} />
        <section className="section b-sec" id="construction" aria-labelledby="construction-h">
          <div className="wrap">
            <div className="b-head"><h2 id="construction-h">Four Ways a Jacket Is Built</h2><p>Each step up adds more hand work and more structure inside the jacket, which is why it costs more. Prices are blazer stitching charges, including GST.</p></div>
            {/* TODO(client): the production team to confirm exactly what Classic and High-end include (feedback section 9) */}
            <ul className="b-tiers">
              {CONSTRUCTION.map((t) => <li key={t.name}><h3>{t.name}</h3><p>{t.line}</p><p className="b-card__price">Blazer stitching {t.price}</p></li>)}
            </ul>
          </div>
        </section>
        <Craft link={false} />
        <SplitSection id="fabric" title="Fabric, Priced by the Metre" photo={PHOTO.redJacket}>
          <p>{FABRIC_NOTE} Bring your own, or choose ours at the visit.</p>
          <ul className="rows">
            <li><span className="rows__name">Shirting</span><span className="rows__value">₹1,100 to ₹4,500 a metre</span></li>
            <li><span className="rows__name">Suiting<small>Trousers, blazers and waistcoats</small></span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
            <li><span className="rows__name">Your own fabric</span><span className="rows__value">Welcome</span></li>
          </ul>
          <a className="link" href="/pricing/">See the full rate card</a>
        </SplitSection>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Rows } from "@/components/Parts";
import { CONSTRUCTION, PHOTO } from "@/lib/site";
import { FAQ_FABRIC } from "@/lib/faqs";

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
        <HeroFull title="Fabrics and craft" line="Choose how the jacket is built, then the cloth. Suiting from ₹1,200 a metre, or bring your own." photos={[PHOTO.samples]} second={{ href: "/pricing/", label: "View pricing" }} />
        <Crumbs trail={[["/fabrics-craft/", "Fabrics & craft"]]} />
        <SplitSection id="construction" title="Four ways a jacket is built" photo={PHOTO.greenBlazer}>
          <p>Prices are blazer stitching charges, including GST.</p>
          <ul className="rows">
            {CONSTRUCTION.map((t) => (
              <li key={t.name}><span className="rows__name">{t.name}<small>{t.line}</small></span><span className="rows__value">{t.price}</span></li>
            ))}
          </ul>
        </SplitSection>
        <SplitSection id="fabric" title="Fabric, priced by the metre" photo={PHOTO.redJacket} ground="surface">
          <p>Fabric is added to the stitching charge. Bring your own or choose ours at the visit.</p>
          <ul className="rows">
            <li><span className="rows__name">Shirting</span><span className="rows__value">₹1,100 to ₹4,500 a metre</span></li>
            <li><span className="rows__name">Suiting<small>Trousers, blazers and waistcoats</small></span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
            <li><span className="rows__name">Your own fabric</span><span className="rows__value">Welcome</span></li>
          </ul>
          <a className="link" href="/pricing/">See the full rate card</a>
        </SplitSection>
        <SplitSection id="canvas" title="Half canvas or full canvas" photo={PHOTO.fitting}>
          {/* TODO(client): production to confirm what each tier includes before launch (plan, section 10.3) */}
          <p>Canvas is the layer between the cloth and the lining. It lets the front of a jacket hold its shape and move with you.</p>
          <Rows rows={[{ name: "Half canvas", line: "Canvas through the chest and lapel. Used in Semi-bespoke." }, { name: "Full canvas", line: "Canvas down the whole front, worked by hand. Used in Full bespoke." }]} />
        </SplitSection>
        <SplitSection id="details" title="Details you choose" photo={PHOTO.stitching} ground="surface">
          <Rows rows={[{ name: "Jackets", line: "Lapels, buttons, vents, pockets and lining" }, { name: "Shirts", line: "Collar, cuffs, placket and monogram" }, { name: "Trousers", line: "Pleats, waistband, pockets and bottom finish" }]} />
          <a className="link" href="/tailoring/">See our collection</a>
        </SplitSection>
        <Faqs items={FAQ_FABRIC} />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
import { CONSTRUCTION, PHOTO } from "@/lib/site";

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
        <HeroFull title="Fabrics and craft" line="Choose how the jacket is built, then the cloth. Suiting from ₹1,200 a metre, or bring your own." photos={[PHOTO.tweedOpen, PHOTO.liningLabel, PHOTO.tweedLabel]} second={{ href: "/pricing/", label: "See the prices" }} />
        <SplitSection id="construction" title="Four ways a jacket is built" photo={PHOTO.tweedOpen}>
          <p>Prices are blazer stitching charges, including GST.</p>
          <ul className="rows">
            {CONSTRUCTION.map((t) => (
              <li key={t.name}><span className="rows__name">{t.name}<small>{t.line}</small></span><span className="rows__value">{t.price}</span></li>
            ))}
          </ul>
        </SplitSection>
        <CatalogueSection label="The details inside every jacket" title="The details inside every jacket" rows={[{ kind: "wide", tiles: [{ title: "Finished in our own workshop", href: "/book/", cta: "Request a home fitting", photos: [PHOTO.tweedOpen, PHOTO.liningLabel, PHOTO.tweedLabel], line: "Linings, pockets and the Dononman label" }] }]} />
        <SplitSection id="fabric" title="Fabric, priced by the metre" photo={PHOTO.tweedLabel} ground="surface">
          <p>Fabric is added to the stitching charge. Bring your own or choose ours at the visit.</p>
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

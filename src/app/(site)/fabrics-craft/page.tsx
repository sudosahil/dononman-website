import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { FabricBrands } from "@/components/demo/DemoParts";
import { Crumbs, Faqs, Points, Rows } from "@/components/Parts";
import { CONSTRUCTION, PHOTO } from "@/lib/site";
import { FAQ_FABRIC } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Fabrics and craft: how a Dononman jacket is built",
  description: "Choose how the jacket is built, from Classic to full bespoke, then the cloth: Loro Piana, Vitale Barberis Canonico, Scabal and more, or bring your own.",
  alternates: { canonical: "/fabrics-craft/" },
  openGraph: { title: "Fabrics and construction at Dononman", description: "Four ways a jacket is built, and fabric priced by the metre." },
};

export default function FabricsCraftPage() {
  return (
    <>
      <Nav current="/fabrics-craft/" />
      <main id="top">
        <PageHero title="Fabrics and Craft" line="Choose how the jacket is built, then the cloth. Suiting from ₹1,200 a metre, or bring your own." photos={[PHOTO.liningLabel]} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/fabrics-craft/", "Fabrics & Craft"]]} />
        <SplitSection id="construction" title="Four Ways a Jacket Is Built" photo={PHOTO.greenBlazer}>
          <p>Prices are blazer stitching charges, including GST.</p>
          <ul className="rows">
            {CONSTRUCTION.map((t) => (
              <li key={t.name}><span className="rows__name">{t.name}<small>{t.line}</small></span><span className="rows__value">{t.price}</span></li>
            ))}
          </ul>
        </SplitSection>
        <SplitSection id="fabric" title="Fabric, Priced by the Metre" photo={PHOTO.redJacket} ground="surface">
          <p>Fabric is added to the stitching charge. Bring your own or choose ours at the visit.</p>
          <ul className="rows">
            <li><span className="rows__name">Shirting</span><span className="rows__value">₹1,100 to ₹4,500 a metre</span></li>
            <li><span className="rows__name">Suiting<small>Trousers, blazers and waistcoats</small></span><span className="rows__value">₹1,200 to ₹13,000 a metre</span></li>
            <li><span className="rows__name">Your own fabric</span><span className="rows__value">Welcome</span></li>
          </ul>
          <a className="more" href="/pricing/">See the Full Rate Card</a>
        </SplitSection>
        <section className="band band--slim" id="brands" aria-label="Premium fabric brands"><div className="wrap"><FabricBrands /></div></section>
        <Points ground="white" id="choosing" title="How You Choose the Cloth" more={["/fabrics/", "See Our Fabrics"]} items={[
          { name: "Say where you will wear it", line: "An office, a wedding hall and a flight ask for different cloth." },
          { name: "Hold the samples", line: "The tailor brings sample books, so you feel the weight and see the colour in your own light." },
          { name: "Agree the price per metre", line: "You know what the cloth costs before you confirm the order." },
        ]} />
        <SplitSection id="canvas" title="Half Canvas or Full Canvas" photo={PHOTO.fitting} ground="surface">
          {/* TODO(client): production to confirm what each tier includes before launch (plan, section 10.3) */}
          <p>Canvas is the layer between the cloth and the lining. It lets the front of a jacket hold its shape and move with you.</p>
          <Rows rows={[{ name: "Half canvas", line: "Canvas through the chest and lapel. Used in Semi-bespoke." }, { name: "Full canvas", line: "Canvas down the whole front, worked by hand. Used in Full bespoke." }]} />
        <a className="more" href="/bespoke-tailoring/">Read About Bespoke Tailoring</a>
        </SplitSection>
        <SplitSection id="details" title="Details You Choose" photo={PHOTO.stitching}>
          <Rows rows={[{ name: "Jackets", line: "Lapels, buttons, vents, pockets and lining" }, { name: "Shirts", line: "Collar, cuffs, placket and monogram" }, { name: "Trousers", line: "Pleats, waistband, pockets and bottom finish" }]} />
          <a className="more" href="/our-workshop/">See Our Workshop</a>
        </SplitSection>
        <Faqs items={FAQ_FABRIC} />
        <Closing />
      </main>
    </>
  );
}

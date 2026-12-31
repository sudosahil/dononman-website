import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, Points, RelatedGarments, Rows } from "@/components/Parts";
import { FAQ_BESPOKE } from "@/lib/faqs";
import { FABRIC_NOTE, PHOTO, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Made-to-measure tailoring for men",
  description: "Classic and High-End made-to-measure suits, shirts, blazers and trousers. Shirts from ₹1,250 and suits from ₹8,000 with GST, measured at your home or office.",
  alternates: { canonical: "/made-to-measure-tailoring/" },
  openGraph: { title: "Made-to-measure tailoring for men | Dononman", description: "Classic and High-End garments made to your measurements.", images: [PHOTO.measureSleeve.src] },
};

export default function MadeToMeasurePage() {
  return (
    <>
      <Nav current="/fabrics-craft/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Made-to-measure tailoring", description: "Classic and High-End garments made to your measurements.", url: `${SITE_URL}/made-to-measure-tailoring/`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <PageHero title="Made-to-Measure Tailoring" line="Your measurements, your cloth and your details, within 7–10 days of order confirmation." photos={[PHOTO.measureSleeve]} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/fabrics-craft/", "Fabrics & Craft"], ["/made-to-measure-tailoring/", "Made-to-Measure Tailoring"]]} />
        <SplitSection id="tiers" title="Classic and High-End" photo={PHOTO.collSuit}>
          {/* TODO(client): production to confirm what sets High-End apart (plan, section 10.3) */}
          <p>A two-piece suit costs ₹8,000 to stitch in Classic and ₹12,000 in High-End, with GST. {FABRIC_NOTE}</p>
          <Rows rows={[
            { name: "Shirts", value: "from ₹1,250", href: "/tailoring/shirts/" },
            { name: "Blazers", value: "from ₹6,500", href: "/tailoring/blazers/" },
            { name: "Two-piece suits", value: "from ₹8,000", href: "/tailoring/two-piece-suits/" },
            { name: "Three-piece suits", value: "from ₹9,999", href: "/tailoring/three-piece-suits/" },
          ]} />
          <a className="more" href="/pricing/">See the Full Rate Card</a>
        </SplitSection>
        <Points id="compare" title="Ready-Made, Made-to-Measure or Bespoke" more={["/bespoke-tailoring/", "Read About Bespoke"]} items={[
          { name: "Ready-made", line: "Cut to a standard size, then altered where the cloth allows." },
          { name: "Made-to-measure", line: "An existing pattern is adjusted to your measurements before the cloth is cut." },
          { name: "Bespoke", line: "A pattern is drawn for you, with more handwork and more fittings." },
        ]} />
        <Faqs items={FAQ_BESPOKE} />
        <RelatedGarments title="Where Most Clients Start" slugs={["two-piece-suits", "shirts", "blazers"]} />
        <Closing />
      </main>
    </>
  );
}

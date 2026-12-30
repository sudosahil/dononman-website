import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, Points, RelatedGarments, Rows } from "@/components/Parts";
import { FAQ_BESPOKE } from "@/lib/faqs";
import { FABRIC_NOTE, PHOTO, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bespoke tailoring in Mumbai",
  description: "Semi-bespoke jackets with a half canvas from ₹16,000 and full bespoke jackets, handmade with a full canvas, from ₹35,000. Measured and fitted at your door.",
  alternates: { canonical: "/bespoke-tailoring/" },
  openGraph: { title: "Bespoke tailoring in Mumbai | Dononman", description: "Half canvas and full canvas jackets, fitted at your door.", images: [PHOTO.canvasChest.src] },
};

export default function BespokePage() {
  return (
    <>
      <Nav current="/fabrics-craft/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Bespoke tailoring", description: "Semi-bespoke and full bespoke jackets, measured and fitted at home.", url: `${SITE_URL}/bespoke-tailoring/`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <PageHero title="Bespoke Tailoring" line="A jacket shaped by canvas and handwork, from a pattern made for you." photos={[PHOTO.canvasChest]} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/fabrics-craft/", "Fabrics & Craft"], ["/bespoke-tailoring/", "Bespoke Tailoring"]]} />
        <SplitSection id="levels" title="Semi-Bespoke and Full Bespoke" photo={PHOTO.fitting}>
          {/* TODO(client): production to confirm what each tier includes before launch (plan, section 10.3) */}
          <p>Both are stitching prices for a blazer, with GST. {FABRIC_NOTE}</p>
          <Rows rows={[
            { name: "Semi-bespoke", line: "Half canvas: a canvas layer through the chest and lapel", value: "₹16,000" },
            { name: "Full bespoke", line: "Handmade, with canvas down the whole front", value: "₹35,000" },
          ]} />
          <a className="more" href="/made-to-measure-tailoring/">Compare Made-to-Measure</a>
        </SplitSection>
        <Points id="why-canvas" title="What the Canvas Does" items={[
          { name: "It holds the shape", line: "The front of the jacket stays smooth, because canvas supports the cloth." },
          { name: "It rolls the lapel", line: "The lapel turns in a soft curve instead of a pressed fold." },
          { name: "It settles to you", line: "Canvas moves with the chest and takes your shape as you wear it." },
        ]} />
        <SplitSection id="who" title="Is Bespoke Right for You?" photo={PHOTO.greenBlazer}>
          <p>Choose it for a jacket you will wear for many years, for a wedding, or when ready-made and made-to-measure jackets have never sat right on your shoulders.</p>
          <p>For a first suit, or one worn hard at work every week, made-to-measure is often enough. The tailor will tell you so.</p>
          <a className="more" href="/book/">Discuss Your Requirements</a>
        </SplitSection>
        <Faqs items={FAQ_BESPOKE} />
        <RelatedGarments title="Made This Way" slugs={["blazers", "sport-jackets", "tuxedos"]} />
        <Closing />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { FabricBrands } from "@/components/demo/DemoParts";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Points, Rows } from "@/components/Parts";
import { FAQ_FABRIC } from "@/lib/faqs";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Italian suiting and shirting fabrics",
  description: "Suiting from ₹1,200 per metre and shirting from ₹1,100, from mills such as Loro Piana, Scabal and Dormeuil. See and feel the samples at your home, hotel or office.",
  alternates: { canonical: "/fabrics/" },
  openGraph: { title: "Italian suiting and shirting fabrics | Dononman", description: "Suiting and shirting cloth, brought to your door as samples.", images: [PHOTO.swatchBook.src] },
};

export default function FabricsPage() {
  return (
    <>
      <Nav current="/fabrics-craft/" />
      <main id="top">
        <PageHero title="Italian Suiting and Shirting Fabrics" line="The tailor brings the samples to you. Suiting from ₹1,200 per metre, shirting from ₹1,100." photos={[PHOTO.swatchBook]} second={{ href: "/pricing/#fabric", label: "View Pricing" }} />
        <Crumbs trail={[["/fabrics-craft/", "Fabrics & Craft"], ["/fabrics/", "Our Fabrics"]]} />
        <section className="band band--slim" id="brands" aria-label="Premium fabric brands"><div className="wrap"><FabricBrands /></div></section>
        {/* TODO(client): which of these cloths are always in the sample books, and photographs of each */}
        <SplitSection id="suiting" title="Suiting Fabrics" photo={PHOTO.craft} ground="surface">
          <p>₹1,200–₹13,000 per metre, for suits, blazers, trousers and waistcoats. Ask the tailor for the cloth by where you will wear it.</p>
          <Rows rows={[
            { name: "Lightweight wool", line: "The first choice for most suits here. It breathes and drops its creases overnight." },
            { name: "Linen and linen blends", line: "Cool and relaxed. Pure linen creases; a blend creases less." },
            { name: "Flannel and tweed", line: "Soft and warm, for winter travel and air-conditioned rooms." },
            { name: "Velvet", line: "For an evening jacket worn a few times a year." },
          ]} />
          <a className="more" href="/tailoring/suits/">See Custom Suits</a>
        </SplitSection>
        <SplitSection id="shirting" title="Shirting Fabrics" photo={PHOTO.homeShirt}>
          <p>₹1,100–₹4,500 per metre.</p>
          <Rows rows={[
            { name: "Poplin", line: "Smooth and light, for a formal shirt under a jacket" },
            { name: "Twill", line: "A little heavier, drapes well and creases less" },
            { name: "Oxford", line: "Thicker and textured, for a shirt without a tie" },
            { name: "Linen", line: "The coolest, for daytime and holidays" },
          ]} />
          <a className="more" href="/tailoring/shirts/">See Custom Shirts</a>
        </SplitSection>
        <Points id="own" title="Using Your Own Fabric" more={["/how-it-works/", "See How It Works"]} items={[
          { name: "Show it at the visit", line: "The tailor checks its width, its length and any flaws before measuring." },
          { name: "Bring enough", line: "How much you need depends on the garment, your size and the pattern. Ask before you buy." },
          { name: "Pay for stitching", line: "You pay the stitching charge in the rate card, with no fabric to add." },
        ]} />
        <Faqs items={FAQ_FABRIC} />
        <Closing title="See the Samples at Home" />
      </main>
    </>
  );
}

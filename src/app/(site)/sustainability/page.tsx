import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Points, Rows } from "@/components/Parts";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Dononman makes garments to order, and cares for them after delivery. How we try to waste less.",
  alternates: { canonical: "/sustainability/" },
};

// From the sustainability page of dononman.com, cut to what the service itself shows to be true.
// TODO(client): facts about fabric sourcing, offcuts and workshop waste, with figures if there are any.
export default function SustainabilityPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <PageHero title="Made to Order, Made to Last" line="We are at the start of this work. Here is what we do today." photos={[PHOTO.stitching]} second={{ href: "/fabrics-craft/", label: "Fabrics and Craft" }} />
        <Crumbs trail={[["/about-dononman/", "About Us"], ["/sustainability/", "Sustainability"]]} />
        <SplitSection id="today" title="What We Do Today" photo={PHOTO.craft}>
          <Rows rows={[
            { name: "Nothing is made before it is ordered", line: "Each garment is cut for one person, so there is no unsold stock." },
            { name: "You can use fabric you already own", line: "Bring your own cloth to the visit." },
            { name: "Clothes can be altered", line: "Alterations are complimentary for seven days after delivery, and our sister brand Alterdry alters clothes after that." },
          ]} />
          <a className="more" href="https://alterdry.com">Visit Alterdry</a>
        </SplitSection>
        <Points ground="white" id="longer" title="Make a Garment Last Longer" items={[
          { name: "Rest it", line: "Give a jacket a day on a broad hanger between two wears." },
          { name: "Brush it", line: "A soft brush takes off dust, and saves a trip to the dry cleaner." },
          { name: "Ask for spare cloth", line: "Cloth left in the seams lets a garment be let out later." },
          { name: "Order a second pair", line: "Trousers wear out first. Two pairs keep one jacket in use for longer." },
        ]} />
        <Closing />
      </main>
    </>
  );
}

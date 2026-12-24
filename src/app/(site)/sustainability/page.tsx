import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
import { Crumbs, Rows } from "@/components/Parts";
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
        <HeroFull title="Made to order, made to last" line="We are at the start of this work. Here is what we do today." photos={[PHOTO.stitching]} second={{ href: "/fabrics-craft/", label: "Fabrics and craft" }} />
        <Crumbs trail={[["/about-dononman/", "About us"], ["/sustainability/", "Sustainability"]]} />
        <SplitSection id="today" title="What we do today" photo={PHOTO.craft}>
          <Rows rows={[
            { name: "Nothing is made before it is ordered", line: "Each garment is cut for one person, so there is no unsold stock." },
            { name: "You can use fabric you already own", line: "Bring your own cloth to the visit." },
            { name: "Clothes can be altered", line: "Alterations are free for 7 days after delivery, and our sister brand Alterdry alters clothes after that." },
          ]} />
          <a className="link" href="https://alterdry.com">Visit Alterdry</a>
        </SplitSection>
      </main>
    </>
  );
}

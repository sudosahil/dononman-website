import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Gallery, Points } from "@/components/Parts";
import { FAQ_WORKSHOP } from "@/lib/faqs";
import { ADDRESS_LINE, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our tailoring workshop in Sewri, Mumbai",
  description: "Where Dononman garments are made: cloth checked, cut from your measurements, stitched by our own tailors, tried on at your door and finished by hand.",
  alternates: { canonical: "/our-workshop/" },
  openGraph: { title: "Our tailoring workshop in Sewri, Mumbai | Dononman", description: "Cut, stitched and finished by our own tailors in Sewri.", images: [PHOTO.cutPieces.src] },
};

export default function WorkshopPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <PageHero title="Our Workshop in Sewri" line="Every Dononman garment is cut and stitched here, by our own tailors." photos={[PHOTO.cutPieces]} second={{ href: "/fabrics-craft/", label: "Fabrics and Craft" }} />
        <Crumbs trail={[["/about-dononman/", "About Us"], ["/our-workshop/", "Our Workshop"]]} />
        {/* TODO(client): production to confirm each stage; photographs of the team and a workshop film (plan, section 14.3) */}
        <Points id="stages" title="From Cloth to Garment" ground="white" items={[
          { name: "Checking the fabric", line: "The cloth is looked over before anything is marked on it." },
          { name: "Making the pattern", line: "Your measurements and the design you agreed become the pattern." },
          { name: "Cutting", line: "The pieces are cut and marked with thread, so each seam meets where it should." },
          { name: "Stitching", line: "The garment is put together for its trial, with the main seams still open to change." },
          { name: "Finishing", line: "After your trial, the lining, buttons and edges are completed." },
          { name: "Final check", line: "The finished garment is checked and pressed before it goes to your door." },
        ]} />
        <SplitSection id="making" title="Made to Be Adjusted" photo={PHOTO.stitching} ground="surface">
          <p>A jacket comes to its trial held together with white basting thread. The tailor marks what to change on you, and the workshop opens the seam and corrects it.</p>
          <p>{ADDRESS_LINE}. We come to you, so please call before visiting.</p>
          <a className="more" href="/how-it-works/">See How a Home Fitting Works</a>
        </SplitSection>
        <Gallery title="On the Table" photos={[PHOTO.canvasChest, PHOTO.liningLabel, PHOTO.craft]} />
        <Faqs items={FAQ_WORKSHOP} />
        <Closing />
      </main>
    </>
  );
}

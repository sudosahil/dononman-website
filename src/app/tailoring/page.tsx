import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav } from "@/components/kit";
import { Collection, Occasions } from "@/components/Sections";
import { PHOTO } from "@/lib/site";
export const metadata: Metadata = {
  title: "Suits, tuxedos, blazers and shirts made to measure",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home, hotel or office and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
  openGraph: { title: "Dononman tailoring: suits, tuxedos, blazers and shirts", description: "Measured at your home, hotel or office, made in our workshop." },
};


export default function TailoringPage() {
  return (
    <>
      <Nav current="/tailoring/" />
      <main id="top">
        <HeroFull compact title="Our Tailoring" line="Suits, tuxedos, blazers, shirts and Indian occasionwear, cut to measurements our master tailor takes at your home, hotel or office." photos={[PHOTO.greySuit, PHOTO.greenBlazer, PHOTO.redJacket]} second={{ href: "/pricing/", label: "See the Prices" }} />
        <Collection title="The Collection" />
        <Occasions base="" />
      </main>
    </>
  );
}

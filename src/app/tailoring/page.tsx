import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection, GarmentList } from "@/components/Catalogue";
import { Nav } from "@/components/kit";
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
        <HeroFull title="Suits, blazers and shirts made to measure" line="Cut to measurements a tailor takes at your home, hotel or office, then stitched in our workshop. Stitching prices, fabric extra." photos={[PHOTO.hero]} second={{ href: "/pricing/", label: "See the prices" }} />
        <CatalogueSection label="The garments" rows={[
          { kind: "two", tiles: [
            { title: "Suits", href: "/book/", cta: "Request a fitting", line: "Two-piece from ₹8,000, three-piece from ₹9,999", photos: [PHOTO.greySuit], id: "suits" },
            { title: "Blazers", href: "/book/", cta: "Request a fitting", line: "Classic from ₹6,500, half or full canvas on request", photos: [PHOTO.greenBlazer], id: "blazers" },
          ] },
          { kind: "two", tiles: [
            { title: "Sport jackets", href: "/book/", cta: "Request a fitting", line: "Tweed, wool and colour, from ₹6,500", photos: [PHOTO.redJacket], id: "jackets" },
            { title: "Tried on at home", href: "/how-it-works/", cta: "How a fitting works", line: "A trial fitting before the garment is finished", photos: [PHOTO.fitting] },
          ] },
        ]} />
        <GarmentList title="Also made to measure" rows={[
          { name: "Waistcoats and Nehru jackets", line: "Classic or high-end", price: "from ₹4,000", href: "/book/", id: "waistcoats" },
          { name: "Shirts", line: "Your fabric or ours", price: "from ₹1,250", href: "/book/", id: "shirts" },
          { name: "Trousers", line: "Made to go with a jacket", price: "from ₹1,500", href: "/book/", id: "trousers" },
          { name: "Tuxedos", line: "Two-piece from ₹9,999, three-piece ₹18,000", price: "from ₹9,999", href: "/book/", id: "tuxedos" },
          { name: "Jodhpuri and Prince suits", line: "Occasionwear for weddings and ceremonies", price: "from ₹9,000", href: "/book/", id: "occasionwear" },
        ]} note="Prices are stitching charges with GST; fabric is extra." />
      </main>
    </>
  );
}


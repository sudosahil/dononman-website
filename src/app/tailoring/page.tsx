import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav } from "@/components/kit";
import { PHOTO, TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suits, tuxedos, blazers and shirts made to measure",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home or office in Mumbai and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
  openGraph: { title: "Dononman tailoring: suits, tuxedos, blazers and shirts", description: "Measured at your home or office in Mumbai, made in our workshop." },
};


export default function TailoringPage() {
  return (
    <>
      <Nav current="/tailoring/" />
      <main id="top">
        <HeroFull title="Suits, blazers and shirts made to measure" line="Cut to measurements a tailor takes at your home or office in Mumbai, then stitched in our workshop. Stitching prices, fabric extra." photos={[PHOTO.suitGrey, PHOTO.heroBlazer, PHOTO.shirtWhite]} second={{ href: "/pricing/", label: "See the prices" }} />
        <CatalogueSection label="The garments" rows={[
          { kind: "two", tiles: [
            { title: "Suits", href: "/book/", cta: "Request a fitting", line: "Two-piece from ₹8,000, three-piece from ₹9,999", photos: [PHOTO.suitBlue], id: "suits" },
            { title: "Blazers", href: "/book/", cta: "Request a fitting", line: "Classic from ₹6,500, half or full canvas on request", photos: [PHOTO.heroBlazer], id: "blazers" },
          ] },
          { kind: "four", tiles: [
            { title: "Sport jackets", href: "/book/", cta: "From ₹6,500", photos: [PHOTO.jacketCharcoal], id: "jackets" },
            { title: "Waistcoats", href: "/book/", cta: "From ₹4,000", photos: [PHOTO.waistcoatNavy], id: "waistcoats" },
            { title: "Shirts", href: "/book/", cta: "From ₹1,250", photos: [PHOTO.shirtWhite], id: "shirts" },
            { title: "Trousers", href: "/book/", cta: "From ₹1,500", photos: [PHOTO.suitGrey], id: "trousers" },
          ] },
        ]} />
        <section className="section tail-also">
          <div className="wrap"><p><b>Also made to measure:</b> two-piece tuxedos from ₹9,999, three-piece tuxedos from ₹18,000, Jodhpuri and Prince suits from ₹9,000, and Nehru jackets from ₹4,000. Prices are stitching charges with GST; fabric is extra.</p></div>
        </section>
      </main>
    </>
  );
}


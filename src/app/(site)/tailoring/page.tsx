import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection, GarmentList } from "@/components/Catalogue";
import { Nav } from "@/components/kit";
import { Crumbs, Faqs, garmentTile } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO } from "@/lib/site";
import { GARMENTS, OCCASION_LINKS } from "@/lib/garments";
import { FAQ_FABRIC } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Custom tailoring for men: suits, tuxedos, shirts",
  description: "Suits, tuxedos, blazers, shirts, trousers, waistcoats and Indian occasionwear, measured at your home, hotel or office and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
  openGraph: { title: "Dononman tailoring: suits, tuxedos, blazers and shirts", description: "Measured at your home, hotel or office, made in our workshop." },
};

export default function TailoringPage() {
  return (
    <>
      <Nav current="/tailoring/" />
      <main id="top">
        <HeroFull title="Our collection" line="Suits, blazers, shirts and occasionwear, cut to measurements a tailor takes at your home, hotel or office." photos={[PHOTO.hero]} second={{ href: "/pricing/", label: "View pricing" }} />
        <Crumbs trail={[["/tailoring/", "Our collection"]]} />
        <CatalogueSection label="The garments" rows={[
          { kind: "two", tiles: [garmentTile("suits"), garmentTile("blazers")] },
          { kind: "two", tiles: [garmentTile("tuxedos"), garmentTile("jodhpuri-suits")] },
        ]} />
        <GarmentList title="Everything we make" note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`}
          rows={GARMENTS.map((g) => ({ name: g.name, line: g.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }))} />
        <GarmentList title="Tailored for every occasion" id="occasions" rows={[...OCCASION_LINKS]} />
        <Faqs items={FAQ_FABRIC} />
      </main>
    </>
  );
}

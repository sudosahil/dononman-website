import type { Metadata } from "next";
import { CollectionView } from "@/components/demo/CollectionView";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/kit";
import { Crumbs, faqSchema } from "@/components/Parts";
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
      <JsonLd data={faqSchema(FAQ_FABRIC)} />
      <main id="top"><CollectionView base=""><Crumbs trail={[["/tailoring/", "Our Collection"]]} /></CollectionView></main>
    </>
  );
}

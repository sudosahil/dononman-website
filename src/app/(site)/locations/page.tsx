import type { Metadata } from "next";
import { GarmentList } from "@/components/Catalogue";
import { Closing, Nav, PageHero } from "@/components/kit";
import { Crumbs, Faqs, StepsBand } from "@/components/Parts";
import { PHOTO } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import { FAQ_VISIT } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Doorstep tailoring service areas",
  description: "Dononman's master tailor visits homes, hotels and offices in Mumbai, Navi Mumbai, Thane and Pune.",
  alternates: { canonical: "/locations/" },
};

export default function LocationsPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHero title="Where Our Tailor Visits" line="Homes, hotels and offices in Mumbai, Navi Mumbai, Thane and Pune." photos={[PHOTO.clientShirt, PHOTO.clientBlueJacket]} />
        <Crumbs trail={[["/locations/", "Service Locations"]]} />
        <GarmentList title="Service Locations" id="cities" note="Not sure we reach you? Send your PIN code on WhatsApp and we will tell you." rows={PLACES.map((p) => ({ name: p.name, line: p.line, href: `/locations/${p.slug}/` }))} />
        <StepsBand />
        <Faqs items={FAQ_VISIT.slice(0, 4)} />
        <Closing />
      </main>
    </>
  );
}

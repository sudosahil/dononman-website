import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, RelatedGarments, Rows } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO, WHATSAPP } from "@/lib/site";
import { FAQ_ABROAD } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Custom suits in Mumbai for foreigners and NRIs",
  description: "Visiting India? A master tailor comes to your hotel with fabric samples. Standard orders take 7 to 10 days, express 3 days for select garments.",
  alternates: { canonical: "/international-clients/" },
  openGraph: { title: "Have your suit tailored during your stay in India", description: "Hotel fittings, fabric samples at your door and a trial before you fly." },
};

export default function InternationalPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroFull title="Visiting India? Have your suit tailored during your stay" line="The tailor comes to your hotel with fabric samples, and returns for the trial." photos={[PHOTO.samples]} second={{ href: WHATSAPP, label: "Send your dates" }} />
        <Crumbs trail={[["/international-clients/", "International clients"]]} />
        <SplitSection id="plan" title="Plan it around your trip" photo={PHOTO.measureCollar}>
          <p>For travellers, NRIs, expats and wedding guests. Write to us before you fly, and the first visit can be set before you land.</p>
          <Rows rows={[
            { name: "Before you arrive", line: "Send your dates, hotel and what you need on WhatsApp" },
            { name: "First visit", line: "Fabric, design and measurements at your hotel" },
            { name: "Trial", line: "The garment is fitted on you before it is finished" },
            { name: "Delivery", line: "Brought to your hotel before you leave" },
          ]} />
        </SplitSection>
        <SplitSection id="time" title="Time and price" photo={PHOTO.greySuit} ground="surface">
          <Rows rows={[
            { name: "Standard orders", value: "7 to 10 days" },
            { name: "Express", line: "Select garments, depending on fabric and design", value: "3 days" },
            { name: "Two-piece suit", line: "Stitching charge with GST", value: "from ₹8,000" },
            { name: "Home or hotel visit", line: "Adjusted against your final invoice", value: "₹700" },
            { name: "Payment", value: "Cash, UPI, transfer" },
          ]} />
          <p>{FABRIC_NOTE}</p>
          {/* TODO(client): cards or foreign payments, the express charge, shipping abroad, reviews from international clients */}
          <a className="link" href="/pricing/">See the full rate card</a>
        </SplitSection>
        <RelatedGarments title="What visitors can order" slugs={["suits", "tuxedos"]} />
        <Faqs items={FAQ_ABROAD} title="Before you travel" />
      </main>
    </>
  );
}

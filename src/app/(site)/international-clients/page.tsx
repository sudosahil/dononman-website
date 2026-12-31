import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Points, RelatedGarments, Reviews, Rows } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO, WHATSAPP } from "@/lib/site";
import { FAQ_ABROAD } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Custom suits in Mumbai for foreigners and NRIs",
  description: "Bespoke suits in Mumbai for international visitors: hotel tailoring with fabric samples and a trial during your visit to India. Delivery within 7–10 days of order confirmation.",
  alternates: { canonical: "/international-clients/" },
  openGraph: { title: "Have your suit tailored during your stay in India", description: "Hotel fittings, fabric samples at your door and a trial before you fly." },
};

export default function InternationalPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHero title="Visiting India? Have Your Suit Tailored During Your Stay" line="Our master tailor visits your hotel with fabric samples and arranges a trial around your schedule, subject to availability." photos={[PHOTO.hotelFitting]} second={{ href: WHATSAPP, label: "Send Your Dates" }} />
        <Crumbs trail={[["/international-clients/", "International Clients"]]} />
        <SplitSection id="plan" title="Plan It Around Your Trip" photo={PHOTO.measureCollar}>
          <p>Hotel tailoring in Mumbai for travellers, NRIs, expats and wedding guests. Share your travel dates in advance, and we can plan the first visit before you arrive.</p>
          <Rows rows={[
            { name: "Before you arrive", line: "Send your dates, hotel and what you need on WhatsApp" },
            { name: "First visit", line: "Fabric, design and measurements at your hotel" },
            { name: "Trial", line: "The garment is fitted on you before it is finished" },
            { name: "Delivery", line: "Brought to your hotel. Share your departure date so we can confirm the timing" },
          ]} />
        </SplitSection>
        <SplitSection id="time" title="Time and Price" photo={PHOTO.greySuit} ground="surface">
          <Rows rows={[
            { name: "Standard orders", line: "From order confirmation", value: "7–10 days" },
            { name: "Express", line: "Select garments. Adds 10% to the total bill", value: "3 days" },
            { name: "Two-piece suit", line: "Stitching charge with GST", value: "from ₹8,000" },
            { name: "Home or hotel visit", line: "Adjusted against your final invoice", value: "₹700" },
            { name: "Payment", value: "Cash, UPI, transfer" },
          ]} />
          <p>{FABRIC_NOTE}</p>
          {/* TODO(client): cards or foreign payments, the express charge, shipping abroad, reviews from international clients */}
          <a className="more" href="/pricing/">See the Full Rate Card</a>
        </SplitSection>
        <Points ground="white" id="send" title="What to Send Before You Fly" more={[WHATSAPP, "Send It on WhatsApp"]} items={[
          { name: "Your dates", line: "The day you land and the day you leave, so the trial fits in between." },
          { name: "Your hotel", line: "Its name and area. Tell the front desk to expect the tailor." },
          { name: "The garment", line: "What you need and where you will wear it. A photograph helps." },
          { name: "The deadline", line: "If the event is before your flight, tell us that date too." },
        ]} />
        <RelatedGarments title="What Visitors Can Order" slugs={["suits", "tuxedos", "blazers"]} />
        <Reviews />
        <Faqs items={FAQ_ABROAD} title="Before You Travel" />
        <Closing />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav } from "@/components/kit";
import { BookingForm } from "@/components/BookingForm";
import { Crumbs, Rows } from "@/components/Parts";
import { EMAIL, HOURS, MAPS_WORKSHOP, PHONE_DISPLAY, PHONE_TEL, PHOTO, SOCIALS, STREET_ADDRESS, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp or write to Dononman. Workshop in Sewri, Mumbai 400015. Visits 10 AM to 9 PM, 7 days a week.",
  alternates: { canonical: "/get-in-touch/" },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroFull title="Contact us" line={`Call or write, ${HOURS}.`} photos={[PHOTO.stitching, PHOTO.craft]} cta={{ href: WHATSAPP, label: "Message on WhatsApp" }} second={{ href: PHONE_TEL, label: PHONE_DISPLAY }} />
        <Crumbs trail={[["/get-in-touch/", "Contact us"]]} />
        <section className="section" id="enquiry" aria-labelledby="enquiry-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head"><h2 id="enquiry-h">Write to us</h2></div>
              <Rows rows={[
                { name: PHONE_DISPLAY, line: "Phone", href: PHONE_TEL }, { name: "Message us", line: "WhatsApp", href: WHATSAPP }, { name: EMAIL, line: "Email", href: `mailto:${EMAIL}` },
                { name: `${STREET_ADDRESS}, Mumbai 400015`, line: "Workshop. We come to you, so please call before visiting.", href: MAPS_WORKSHOP }, // TODO(client): does the workshop accept visits, and by appointment only?
                { name: "Mumbai, Navi Mumbai, Thane and Pune", line: "Where we visit", href: "/locations/" },
                ...SOCIALS.map((s) => ({ name: s.label, href: s.href })),
              ]} />
            </div>
            <div className="span-6 start-7"><div className="form-card"><BookingForm /></div></div>
          </div>
        </section>
      </main>
    </>
  );
}

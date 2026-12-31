import type { Metadata } from "next";
import { Nav, PageHero } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { BookingForm } from "@/components/BookingForm";
import { Crumbs, Faqs, Rows } from "@/components/Parts";
import { FAQ_VISIT } from "@/lib/faqs";
import { PENDING, PHONE_DISPLAY, PHONE_TEL, PHOTO, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a home fitting",
  description: "Tell us your name, area and what you need. We reply by phone or WhatsApp to confirm a day and a time. The home visit costs ₹700, adjusted against your invoice.",
  alternates: { canonical: "/book/" },
  openGraph: { title: "Request a Dononman home fitting", description: "A tailor comes to your home, hotel or office." },
};

export default function BookPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHero title="Request a Home Fitting" line="A tailor comes to your home, hotel or office. We confirm a day and a time by phone or WhatsApp." photos={[PHOTO.visitNotes]} cta={{ href: "#request", label: "Fill in the Request" }} second={{ href: WHATSAPP, label: "Message on WhatsApp" }} />
        <Crumbs trail={[["/book/", "Request a Home Fitting"]]} />
        <section className="band" id="request" aria-labelledby="request-h">
          <div className="wrap split split--text split--form">
            <div>
              <h2 id="request-h">Your Home Fitting Request</h2>
              <p>Prefer to speak with us? Call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or message us on <a href={WHATSAPP}>WhatsApp</a>.</p>
              {/* Placeholder: a reply-time promise shows here once Dononman gives it (question 6). */}
              {PENDING.replyTime ? <p>{PENDING.replyTime}</p> : null}
              <Rows rows={[
                { name: "Home visit", line: "Adjusted against your final invoice", value: "₹700" },
                { name: "Visit hours", value: "Daily, 10 am–9 pm" },
                { name: "Moving a visit", line: "Call or write on WhatsApp", href: "/cancellation-refund-policy/" },
                { name: "Your details", line: "Used to arrange the visit and your order", href: "/privacy-return-policy/" },
              ]} />
              <figure className="photo"><Pic photo={PHOTO.measureCollar} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
            </div>
            <BookingForm action="Request a Home Fitting" />
          </div>
        </section>
        <Faqs items={FAQ_VISIT.slice(0, 4)} title="Before You Book" />
      </main>
    </>
  );
}

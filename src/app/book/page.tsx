import type { Metadata } from "next";
import { Pic } from "@/components/Pic";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";
import { EMAIL, FAQ, PHONE_DISPLAY, PHONE_TEL, PHOTO, SITE_URL, VISIT_CHARGE, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a home fitting",
  description: "Tell us your name, area and what you need. We reply by phone or WhatsApp to confirm a day and a time. The home visit costs ₹700, adjusted against your invoice.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <main id="top">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Request a home fitting", item: `${SITE_URL}/book/` }] }} />
      <section className="hero" data-enter aria-labelledby="page-h">
        <div className="wrap split">
          <div className="stack hero-text">
            <h1 id="page-h" className="h1">Request a home fitting in Mumbai</h1>
            <p className="lede">Tell us where you are and what you need. We reply by phone or WhatsApp to confirm a day and a time.</p>
            {/* TODO(client): promise a reply time once Dononman gives one (question 6) */}
            <BookingForm />
            <div className="links">
              <a className="link" href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
              <a className="link" href={WHATSAPP}>Message on WhatsApp</a>
              <a className="link" href={`mailto:${EMAIL}`}>Email us</a>
            </div>
          </div>
          <div className="pic"><Pic photo={PHOTO.heroBlazer} priority /></div>
        </div>
      </section>
      <section className="sec sec--sand" id="faq" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="shead">
            <h2 id="faq-h" className="h2">Questions before the first visit</h2>
            <p className="lede">{VISIT_CHARGE}</p>
          </div>
          <div className="faq">
            {FAQ.map((item) => (
              <div key={item.q} className="faq__item"><h3>{item.q}</h3><p>{item.a}</p></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

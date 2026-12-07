import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { FAQ, MAIN_ACTION, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a home fitting | Dononman",
  description: "Tell us your name, area and what you need. We reply by phone or WhatsApp to confirm a day and a time. A ₹700 master-visit charge is adjusted against your final invoice.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <main id="top">
      <PageHead
        label="Book a fitting"
        title="Book custom suit tailoring at your door in Mumbai"
        lead="A tailor comes to your home or office with fabric samples and takes your measurements. Tell us where you are and what you need."
        image={{ src: "/stock/6766284.jpg", alt: "A tailor holding a tape measure against a suit jacket on a mannequin", pos: "50% 40%" }}
        primaryHref="#request"
        facts={[["Reply", "By phone or WhatsApp"], ["Where", "Mumbai, Thane, Navi Mumbai"], ["Home visit", "₹700, adjusted"]]}
      />
      <section className="sec" id="request" aria-labelledby="request-h">
        <div className="wrap g12 split">
          <div className="split__text">
            <p className="label">Request a fitting</p>
            <h2 id="request-h" className="h-lg">Tell us where and when</h2>
            <p className="lede">We reply by phone or WhatsApp to confirm a day and a time. {VISIT_CHARGE}</p>
            <div className="contact-lines">
              <a className="link" href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
              <a className="link" href={WHATSAPP}>Message on WhatsApp</a>
            </div>
          </div>
          <form className="form split__main" action="mailto:hello@dononman.example" method="post" encType="text/plain">
            <div className="field"><label htmlFor="f-name">Name</label><input id="f-name" name="name" type="text" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="f-phone">Mobile number</label><input id="f-phone" name="mobile" type="tel" autoComplete="tel" inputMode="tel" required /></div>
            <div className="field"><label htmlFor="f-area">Area or PIN code</label><input id="f-area" name="area" type="text" autoComplete="off" required /></div>
            <div className="field"><label htmlFor="f-need">What you need</label><input id="f-need" name="need" type="text" autoComplete="off" required /></div>
            <div className="field"><label htmlFor="f-date">Occasion date, if you have one</label><input id="f-date" name="date" type="text" autoComplete="off" /></div>
            <div><button className="btn btn--solid" type="submit">{MAIN_ACTION}</button></div>
          </form>
        </div>
      </section>
      <section className="sec on-white" id="faq" aria-labelledby="faq-h">
        <div className="wrap g12 split">
          <div className="split__text">
            <p className="label">Questions</p>
            <h2 id="faq-h" className="h-lg">Before the first visit</h2>
            <p className="lede">What clients ask before we come to their door.</p>
            <a className="link" href={WHATSAPP}>Ask on WhatsApp</a>
          </div>
          <div className="split__main faq__list">
            {FAQ.map((item) => (
              <div key={item.q} className="faq__item"><h3>{item.q}</h3><p>{item.a}</p></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

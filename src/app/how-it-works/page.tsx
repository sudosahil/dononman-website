import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { AREAS, PHOTO, STEPS, STOCK } from "@/lib/site";

export const metadata: Metadata = {
  title: "How a home fitting works",
  description: "Request a fitting, be measured at home, and receive your finished garment at your door. Standard orders take 7 to 10 days. Free alterations.",
  alternates: { canonical: "/how-it-works/" },
};

export default function HowItWorksPage() {
  return (
    <main id="top">
      <PageHead title="How custom suit tailoring at your door works" lead="The first step is a message. Send your name, area and what you need by form, call or WhatsApp, and we confirm a day and a time." image={STOCK.measuring} secondary={{ href: "/pricing/", label: "See pricing" }} />
      <section className="sec" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="shead"><h2 id="steps-h" className="h2">The four steps</h2></div>
          <ol className="steps steps--4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="step">
                <span className="step__n" aria-hidden="true">{i + 1}</span>
                <h3 className="h3">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec sec--sand" id="visitors" aria-labelledby="visitors-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="visitors-h" className="h2">Fittings for visitors and expats</h2>
            <p className="lede">Visiting Mumbai for a few days? Tell us your dates when you request a fitting.</p>
            <ul className="lines">
              <li><b>Where</b><p>{AREAS}.</p></li>
              <li><b>Fitting</b><p>The tailor comes to your home or office with fabric samples. No store visit.</p></li>
              <li><b>Timing</b><p>Standard orders take 7 to 10 days. If the fit needs adjusting, the alterations are free.</p></li>
              <li><b>Price</b><p>In rupees, including GST. The home visit costs ₹700, adjusted against your final invoice.</p></li>
              <li><b>Contact</b><p>Phone, WhatsApp or email.</p></li>
            </ul>
            {/* TODO(client): hotels, shipping abroad, express service, payment methods for foreign clients (questions 1, 2, 5) */}
          </div>
          <div className="pic"><Pic photo={PHOTO.blazerAngle} /></div>
        </div>
      </section>
    </main>
  );
}

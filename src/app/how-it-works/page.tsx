import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Faq, Steps } from "@/components/Sections";
import { FAQ, HOURS, PHOTO } from "@/lib/site";
export const metadata: Metadata = {
  title: "How a home fitting works",
  description: "Request a fitting, be measured at home, and receive your finished garment at your door. Standard orders take 7 to 10 days. Free alterations.",
  alternates: { canonical: "/how-it-works/" },
  openGraph: { title: "How a Dononman home fitting works", description: "Four steps from your message to the garment at your door." },
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav current="/how-it-works/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <main id="top">
        <HeroFull compact title="How It Works" line="Our master tailor comes to your home, hotel or office with fabric samples. Your garment is back at your door in 7 to 10 days." photos={[PHOTO.fittingWide]} second={{ href: "/pricing/", label: "See the Prices" }} />
        <Steps id="steps" title="Four Steps to Your Garment" />
        <SplitSection id="visitors" title="Visiting Mumbai? Have Your Suit Tailored During Your Stay." photo={PHOTO.samples} ground="surface">
          <p>Tell us your dates and where you are staying when you request a fitting, even before you arrive in India. We plan the measuring, the fabric selection and the trial around your stay.</p>
          <ul className="rows">
            <li><span className="rows__name">Fittings</span><span className="rows__value">At your hotel, apartment or office</span></li>
            <li><span className="rows__name">Standard orders</span><span className="rows__value">7 to 10 days</span></li>
            <li><span className="rows__name">Express</span><span className="rows__value">3 days, select garments</span></li>
            <li><span className="rows__name">Visit hours</span><span className="rows__value">{HOURS}</span></li>
            <li><span className="rows__name">Contact</span><span className="rows__value">International numbers welcome on WhatsApp</span></li>
            <li><span className="rows__name">Prices</span><span className="rows__value">In rupees, with GST</span></li>
          </ul>
          {/* TODO(client): shipping abroad, express charge, trial arrangements for short stays, payment for foreign clients (questions 1, 2, 5) */}
          <a className="link" href="/book/">Request a Home Fitting</a>
        </SplitSection>
        <Faq id="questions" />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { AREAS, FAQ, PHOTO, STEPS } from "@/lib/site";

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
        <HeroFull title="How a home fitting works" line="A tailor comes to your home or office with fabric samples. Your garment is back at your door in 7 to 10 days." photos={[PHOTO.suitNavyFit, PHOTO.heroBlazer, PHOTO.jacketCheck]} second={{ href: "/pricing/", label: "See the prices" }} />
        <CatalogueSection label="From the fitting to the finished suit" title="From the fitting to the finished suit" rows={[{ kind: "two", tiles: [{ title: "The trial fitting", href: "/book/", cta: "Request a home fitting", photos: [PHOTO.suitNavyFit], line: "Tried on at your door before it is finished" }, { title: "The finished suit", href: "/tailoring/#suits", cta: "See suits", photos: [PHOTO.suitBlue], line: "Altered free if the fit needs it" }] }]} />
        <section className="section lux-navy lux-steps" id="steps" aria-labelledby="steps-h">
          <div className="wrap">
            <h2 id="steps-h">A home fitting in 4 steps</h2>
            <ol className="lux-steps__list">
              {STEPS.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
                  <span className="lux-steps__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section lux-band" id="visit" aria-labelledby="band-h" data-reveal>
          <div className="wrap lux-band__text">
            <h2 id="band-h">No store visit. We come to you.</h2>
            <a className="lux-btn" href="/book/">Request a home fitting</a>
          </div>
        </section>
        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head"><h2 id="questions-h">Questions before the first visit</h2><p>What clients ask before we come to their door.</p></div>
              <a className="link" href="/book/">Request a home fitting</a>
            </div>
            <div className="faq span-6 start-7">
              {FAQ.map((f) => <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </div>
          </div>
        </section>
        <SplitSection id="visitors" title="Fittings for visitors and expats" photo={PHOTO.liningLabel} ground="surface">
          <p>Visiting Mumbai for a few days? Tell us your dates when you request a fitting.</p>
          <ul className="rows">
            <li><span className="rows__name">Where</span><span className="rows__value">{AREAS}</span></li>
            <li><span className="rows__name">Fitting</span><span className="rows__value">At your home or office</span></li>
            <li><span className="rows__name">Standard orders</span><span className="rows__value">7 to 10 days</span></li>
            <li><span className="rows__name">Alterations</span><span className="rows__value">Free</span></li>
            <li><span className="rows__name">Prices</span><span className="rows__value">In rupees, with GST</span></li>
          </ul>
          {/* TODO(client): hotel fittings, shipping abroad, express details, payment for foreign clients (questions 1, 2, 5) */}
        </SplitSection>
      </main>
      <Reveal />
    </>
  );
}

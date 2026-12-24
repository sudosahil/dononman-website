import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Rows, StepsBand } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";
import { PHOTO } from "@/lib/site";
import { FAQ_VISIT } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "How our doorstep tailoring service works",
  description: "Request a fitting, be measured at home, and receive your finished garment at your door. Standard orders take 7 to 10 days. Free alterations.",
  alternates: { canonical: "/how-it-works/" },
  openGraph: { title: "How a Dononman home fitting works", description: "Four steps from your message to the garment at your door." },
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav current="/how-it-works/" />
      <main id="top">
        <HeroFull title="How a home fitting works" line="A tailor comes to your home, hotel or office with fabric samples. Your garment is back at your door in 7 to 10 days." photos={[PHOTO.measureShoulder]} second={{ href: "/pricing/", label: "View pricing" }} />
        <Crumbs trail={[["/how-it-works/", "How it works"]]} />
        <CatalogueSection label="From the fitting to the finished suit" title="From the fitting to the finished suit" rows={[{ kind: "two", tiles: [{ title: "The trial fitting", href: "/book/", cta: "Request a home fitting", photos: [PHOTO.fitting], line: "Tried on at your door before it is finished" }, { title: "The finished suit", href: "/tailoring/suits/", cta: "See suits", photos: [PHOTO.greySuit], line: "Altered free if the fit needs it" }] }]} />
        <StepsBand title="A home fitting in 4 steps" />
        <section className="section lux-band" id="visit" aria-labelledby="band-h" data-reveal>
          <div className="wrap lux-band__text">
            <h2 id="band-h">No store visit. We come to you.</h2>
            <a className="lux-btn" href="/book/">Request a home fitting</a>
          </div>
        </section>
        <SplitSection id="charges" title="What to expect" photo={PHOTO.measureShoulder}>
          <Rows rows={[
            { name: "Where", value: "Home, hotel or office" },
            { name: "Home visit", line: "Adjusted against your final invoice", value: "₹700" },
            { name: "Standard orders", value: "7 to 10 days" },
            { name: "Express", line: "Select garments, depending on fabric and design", value: "3 days" },
            { name: "Alterations", line: "For 7 days after delivery", value: "Free" },
          ]} />
          <a className="link" href="/cancellation-refund-policy/">Cancelling or moving a visit</a>
        </SplitSection>
        <Faqs items={FAQ_VISIT} title="Questions before the first visit" />
        <SplitSection id="visitors" title="For international clients" photo={PHOTO.craft} ground="surface">
          <p>In town for a few days? Tell us your dates and where you are staying when you request a fitting, and we plan the measuring and the trial around them.</p>
          <a className="link" href="/international-clients/">Read more for international clients</a>
          {/* TODO(client): hotel fittings, shipping abroad, express details, payment for foreign clients (questions 1, 2, 5) */}
        </SplitSection>
      </main>
      <Reveal />
    </>
  );
}

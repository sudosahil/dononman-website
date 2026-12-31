import type { Metadata } from "next";
import { EXPERIENCE } from "@/components/demo/items";
import { PinnedSteps } from "@/components/demo2/PinnedSteps";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Points, Rows } from "@/components/Parts";
import { PHOTO } from "@/lib/site";
import { FAQ_VISIT } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "How our doorstep tailoring service works",
  description: "Request a fitting, be measured at home, and receive your finished garment at your door. Delivery within 7–10 days of order confirmation.",
  alternates: { canonical: "/how-it-works/" },
  openGraph: { title: "How a Dononman home fitting works", description: "Four steps from your message to the garment at your door." },
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav current="/how-it-works/" />
      <main id="top">
        <PageHero title="How a Home Fitting Works" line="A tailor comes to your home, hotel or office with fabric samples. Your garment is delivered within 7–10 days of order confirmation." photos={[PHOTO.fitting]} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/how-it-works/", "How It Works"]]} />
        <section className="band band--ivory experience" id="steps" aria-labelledby="steps-h">
          <div className="wrap"><h2 id="steps-h">A Home Fitting in 4 Steps</h2><PinnedSteps steps={EXPERIENCE} /></div>
        </section>
        <Points id="visit" title="What Happens at the First Visit" ground="white" items={[
          { name: "Fabric", line: "You go through the sample books, or show the tailor your own cloth." },
          { name: "Design", line: "Lapels, buttons, pockets, lining and fit are agreed one by one." },
          { name: "Measurements", line: "The tailor measures you and notes how you like clothes to sit." },
          { name: "Quotation", line: "Stitching, fabric and extras are added up before you confirm." },
        ]} />
        <SplitSection id="charges" title="What to Expect" photo={PHOTO.measureCollar}>
          <Rows rows={[
            { name: "Where", value: "Home, hotel or office" },
            { name: "Home visit", line: "Adjusted against your final invoice", value: "₹700" },
            { name: "Standard orders", line: "From order confirmation", value: "7–10 days" },
            { name: "Trial", line: "The garment is fitted on you before it is finished", value: "At your door" },
            { name: "Express", line: "Select garments. Adds 10% to the total bill", value: "3 days" },
            { name: "Alterations", line: "For seven days after delivery", value: "Complimentary" },
          ]} />
          <a className="more" href="/cancellation-refund-policy/">Cancelling or Moving a Visit</a>
        </SplitSection>
        <Faqs items={FAQ_VISIT} title="Questions Before the First Visit" />
        <SplitSection id="visitors" title="For International Clients" photo={PHOTO.craft}>
          <p>In town for a few days? Tell us your dates and where you are staying when you request a fitting, and we plan the measuring and the trial around them.</p>
          <a className="more" href="/international-clients/">Read More for International Clients</a>
          {/* TODO(client): hotel fittings, shipping abroad, express details, payment for foreign clients (questions 1, 2, 5) */}
        </SplitSection>
        <Closing title="No Store Visit. We Come to You" />
      </main>
    </>
  );
}

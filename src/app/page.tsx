import { Nav } from "@/components/kit";
import { HeroFull } from "@/components/HeroFull";
import { JsonLd } from "@/components/JsonLd";
import { BookSection, Collection, Craft, Faq, Highlights, Locations, Occasions, PriceOverview, Reviews, Steps, Why } from "@/components/Sections";
import { FAQ } from "@/lib/site";

// Home, in the order of the team's feedback (19 Dec 2026, section 21).
// TODO(client): the three-model campaign photograph for the hero, with its own mobile crop (feedback section 5).
export default function Home() {
  return (
    <>
      <Nav />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <main id="top" className="home">
        <HeroFull second={{ href: "#collection", label: "Explore Our Collection" }} />
        <Highlights />
        <Collection detailHref={(id) => `/tailoring/#${id}`} />
        <Occasions />
        <Steps />
        <Why />
        <Craft />
        <Reviews />
        <PriceOverview />
        <Locations />
        <Faq />
        <BookSection />
      </main>
    </>
  );
}

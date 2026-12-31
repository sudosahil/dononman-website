import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Points, Reviews, Rows } from "@/components/Parts";
import { PENDING, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dononman",
  description: "Dononman is a bespoke tailoring service that comes to you. A tailor visits your home, hotel or office, and the garment is made in our own workshop.",
  alternates: { canonical: "/about-dononman/" },
  openGraph: { title: "About Dononman", description: "Bespoke tailoring that comes to you." },
};

export default function AboutPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <PageHero title="About Dononman" line="Bespoke tailoring that comes to you, since 2021. No store: the tailor visits your home, hotel or office, and we make the garment in our own workshop." photos={[PHOTO.fittingWide]} />
        <Crumbs trail={[["/about-dononman/", "About Us"]]} />
        <section className="band statement" id="intro" aria-labelledby="intro-h">
          <div className="wrap">
            <h2 id="intro-h">A tailor comes to you with fabric samples. The garment is cut and stitched in our own workshop, and brought back to your door.</h2>
          </div>
        </section>
        <SplitSection id="what" title="What Dononman Makes" photo={PHOTO.measureShoulder}>
          <p>Suits, tuxedos, blazers, shirts, trousers, waistcoats, Nehru jackets, and Jodhpuri and Prince suits, cut to your measurements in premium Italian fabrics or your own cloth.</p>
          {/* TODO(client): confirm this list, taken from the footer of dononman.com (question 13) */}
          <p>Our clients have come to us from the United Kingdom, Italy, France, Spain, the United States, Canada, Australia, New Zealand and Singapore.</p>
          {/* Placeholder: the founder story and the team appear here once Dononman sends them (question 8). */}
          {PENDING.founderStory ? <p>{PENDING.founderStory}</p> : null}
          {PENDING.team.length ? (
            <ul className="rows">{PENDING.team.map((m) => <li key={m.name}><span className="rows__name">{m.name}</span><span className="rows__value">{m.role}</span></li>)}</ul>
          ) : null}
          <a className="more" href="/how-it-works/">See How a Home Fitting Works</a>
        </SplitSection>
        <Points id="values" title="How We Work" items={[
          { name: "We come to you", line: "The consultation, the trial and the delivery happen at your address." },
          { name: "One person, one garment", line: "Nothing is cut before you have been measured." },
          { name: "Prices in the open", line: "The rate card is on this website, with GST." },
          { name: "We put it right", line: "Alterations are complimentary for seven days after delivery." },
        ]} />
        <SplitSection id="workshop" title="Our Workshop in Sewri" photo={PHOTO.stitching}>
          <p>Every order is cut and stitched here by our own tailors.</p>
          <Rows rows={[{ name: "Cut", line: "From the measurements taken at your door" }, { name: "Stitched", line: "By our own tailors" }, { name: "Tried on", line: "At your door, before the garment is finished" }]} />
          <a className="more" href="/our-workshop/">See Our Workshop</a>
        </SplitSection>
        <Reviews />
        <SplitSection id="international" title="Dononman International" photo={PHOTO.samples}>
          <p>Our group also runs Dononman International, Uniform Weavers and Alterdry, which alters clothes.</p>
          <a className="more" href="https://dononmaninternational.com">Visit Dononman International</a>
        </SplitSection>
        <Closing />
      </main>
    </>
  );
}

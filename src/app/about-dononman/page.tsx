import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav, SplitSection } from "@/components/kit";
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
        <HeroFull compact title="About Us" line="Bespoke tailoring that comes to you, since 2021. No store: the tailor visits your home, hotel or office, and we make the garment in our own workshop." photos={[PHOTO.stitching, PHOTO.measureShoulder]} />
        <section className="section lux-statement" id="intro" aria-labelledby="intro-h">
          <div className="wrap">
            <h2 id="intro-h">A tailor comes to you with fabric samples. The garment is cut and stitched in our own workshop, and brought back to your door.</h2>
          </div>
        </section>
        <SplitSection id="what" title="What Dononman Makes" photo={PHOTO.craft}>
          <p>Suits, tuxedos, blazers, shirts, trousers, waistcoats, Nehru jackets, and Jodhpuri and Prince suits, cut to your measurements in premium Italian fabrics or your own cloth.</p>
          {/* TODO(client): confirm this list, taken from the footer of dononman.com (question 13) */}
          <p>Our clients have come to us from the United Kingdom, Italy, France, Spain, the United States, Canada, Australia, New Zealand and Singapore.</p>
          {/* TODO(client): how Dononman started, the founder, the master tailors' experience, the workshop, team photographs, the vision (feedback section 11, question 8) */}
          {PENDING.founderStory ? <p>{PENDING.founderStory}</p> : null}
          {PENDING.team.length ? (
            <ul className="rows">{PENDING.team.map((m) => <li key={m.name}><span className="rows__name">{m.name}</span><span className="rows__value">{m.role}</span></li>)}</ul>
          ) : null}
          <a className="link" href="/how-it-works/">See how a home fitting works</a>
        </SplitSection>
      </main>
    </>
  );
}

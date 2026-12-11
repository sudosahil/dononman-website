import type { Metadata } from "next";
import { BentoSection } from "@/components/Bento";
import { Hero, Nav, SplitSection } from "@/components/kit";
import { AREAS, PENDING, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dononman",
  description: "Dononman is a doorstep tailoring service in Sewri, Mumbai. A tailor comes to you, and the garment is made in our own workshop.",
  alternates: { canonical: "/about-dononman/" },
  openGraph: { title: "About Dononman", description: "A doorstep tailoring service in Sewri, Mumbai." },
};

export default function AboutPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <Hero title="About Dononman, custom tailoring in Sewri, Mumbai" lead="Dononman is a doorstep tailoring service. There is no store: the tailor comes to your home or office, and the garment is made in our own workshop." photo={PHOTO.blazerBeige} />
        <section className="section lux-statement" id="intro" aria-labelledby="intro-h">
          <div className="wrap">
            <h2 id="intro-h">A tailor comes to you with fabric samples. The garment is cut and stitched in our own workshop, and brought back to your door.</h2>
          </div>
        </section>
        <BentoSection id="work" title="From our workshop" line="Every jacket is cut and stitched by our own tailors and carries the Dononman label." photos={[PHOTO.heroBlazer, PHOTO.blazerBeige, PHOTO.tweedOpen, PHOTO.liningLabel, PHOTO.suitNavyFit]} ground="sand" />
        <SplitSection id="what" title="What Dononman makes" photo={PHOTO.tweedOpen}>
          <p>Suits, tuxedos, blazers, shirts, trousers, waistcoats, Nehru jackets, and Jodhpuri and Prince suits, for clients in {AREAS}.</p>
          {/* Placeholder: the founder story and the team appear here once Dononman sends them (question 8). */}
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

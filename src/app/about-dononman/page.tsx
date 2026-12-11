import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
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
        <HeroFull title="About Dononman" line="A doorstep tailoring service in Sewri, Mumbai. No store: the tailor comes to you, and we make the garment in our own workshop." photos={[PHOTO.heroBlazer, PHOTO.blazerBeige, PHOTO.tweedOpen]} />
        <section className="section lux-statement" id="intro" aria-labelledby="intro-h">
          <div className="wrap">
            <h2 id="intro-h">A tailor comes to you with fabric samples. The garment is cut and stitched in our own workshop, and brought back to your door.</h2>
          </div>
        </section>
        <CatalogueSection label="From our workshop" title="From our workshop" rows={[{ kind: "two", tiles: [{ title: "Blazers", href: "/tailoring/#blazers", cta: "See blazers", photos: [PHOTO.heroBlazer], line: "From ₹6,500" }, { title: "Fabrics and craft", href: "/fabrics-craft/", cta: "See the craft", photos: [PHOTO.liningLabel], line: "Every jacket carries our label" }] }]} />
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

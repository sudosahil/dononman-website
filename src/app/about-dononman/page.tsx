import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { AREAS, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dononman",
  description: "Dononman is a doorstep bespoke tailoring service in Sewri, Mumbai. A tailor comes to you, and the garment is made in our own workshop.",
  alternates: { canonical: "/about-dononman/" },
};

export default function AboutPage() {
  return (
    <main id="top">
      <PageHead title="About Dononman" lead="Dononman is a doorstep tailoring service based in Sewri, Mumbai. There is no store. The tailor comes to you." image={PHOTO.blazerBeige} />
      {/* TODO(client): founder story, team names and photos, start year, client count only if truthful (question 8). Owner: Abhishek Jain. */}
      <section className="sec sec--sand" aria-labelledby="what-h">
        <div className="wrap split">
          <div className="stack">
            <h2 id="what-h" className="h2">What Dononman does</h2>
            <div className="prose">
              <p>A tailor visits your home or office with fabric samples, takes your measurements and agrees the design with you. Your garment is cut and stitched in our own workshop and delivered to your door. If the fit needs adjusting, the alterations are free.</p>
              <p>We work in {AREAS}. We make suits, tuxedos, blazers, shirts, trousers, waistcoats, Nehru jackets, and Jodhpuri and Prince suits.</p>
            </div>
            <a className="link" href="/how-it-works/">See how a home fitting works</a>
          </div>
          <div className="pic"><Pic photo={PHOTO.tweedOpen} /></div>
        </div>
      </section>
    </main>
  );
}

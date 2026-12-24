import type { Metadata } from "next";
import { Nav, SplitSection } from "@/components/kit";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueRow, GarmentList } from "@/components/Catalogue";
import { Faqs, Reviews, Rows, StepsBand, garmentTile } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO } from "@/lib/site";
import { GARMENTS, OCCASION_LINKS } from "@/lib/garments";
import { PLACES } from "@/lib/locations";
import { FAQ_HOME } from "@/lib/faqs";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const TRUST = ["Consultation at your door", "Fabric samples brought to you", "Made to your measurements", "Our own workshop", "A trial before delivery", "Delivered to your door"];

// Home in the section order of the plan (23 Dec 2026, section 6.1), in the design Sahil chose on 11 Dec 2026.
// The plan's design changes are shown separately at /demo/home/ and /demo/tailoring/.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroFull second={{ href: "/tailoring/", label: "Explore our collection" }} />

        <section className="section promise" aria-label="What you get"><ul className="wrap promise__list">{TRUST.map((t) => <li key={t}>{t}</li>)}</ul></section>

        <section className="catsec" aria-label="Suits and blazers">
          <CatalogueRow kind="two" tiles={[garmentTile("suits"), garmentTile("blazers")]} />
        </section>
        <GarmentList title="Explore our collection" id="collection" note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`}
          rows={GARMENTS.map((g) => ({ name: g.name, line: g.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }))} />

        <section className="catsec" aria-label="The home fitting">
          <CatalogueRow kind="wide" tiles={[
            { title: "The home fitting", href: "/how-it-works/", cta: "See how it works", line: "The tailor comes to you with fabric samples, and checks the fit on you before the suit is finished.", photos: [PHOTO.fittingWide], align: "left" },
          ]} />
        </section>
        <GarmentList title="Tailored for every occasion" id="occasions" rows={[...OCCASION_LINKS]} />

        <StepsBand />

        <SplitSection id="details" title="Every detail, tailored to you" photo={PHOTO.craft}>
          <p>Choose with the guidance of our master tailor. There is no store to visit and no standard size to settle for.</p>
          <Rows rows={[{ name: "Lapels and collars" }, { name: "Buttons and pockets" }, { name: "Lining and initials" }, { name: "Sleeves and trouser finish" }]} />
          <a className="link" href="/fabrics-craft/">Explore our craftsmanship</a>
        </SplitSection>

        <section className="catsec" aria-label="Our workshop and prices">
          <CatalogueRow kind="two" tiles={[
            { title: "Made in our own workshop", href: "/fabrics-craft/", cta: "See fabrics and craft", line: "Cut and stitched by our own tailors", photos: [PHOTO.stitching] },
            { title: "Prices", href: "/pricing/", cta: "View detailed pricing", line: "Two-piece suit stitching from ₹8,000, fabric extra", photos: [PHOTO.redJacket] },
          ]} />
        </section>

        <Reviews />

        <SplitSection id="where" title="Wherever you are staying" photo={PHOTO.samples} ground="surface">
          <p>We visit homes, offices and hotels. If you are travelling, send your dates first and we plan the fitting around them.</p>
          <Rows rows={PLACES.map((p) => ({ name: p.name, href: `/locations/${p.slug}/` }))} />
          <a className="link" href="/international-clients/">For international clients</a>
        </SplitSection>

        <Faqs items={FAQ_HOME} />
      </main>
    </>
  );
}

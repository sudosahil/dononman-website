import type { Metadata } from "next";
import { BentoSection } from "@/components/Bento";
import { Hero, Nav } from "@/components/kit";
import { Reveal } from "@/components/Reveal";
import { Pic } from "@/components/Pic";
import { PHOTO, TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suits, tuxedos, blazers and shirts made to measure",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home or office in Mumbai and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
  openGraph: { title: "Dononman tailoring: suits, tuxedos, blazers and shirts", description: "Measured at your home or office in Mumbai, made in our workshop." },
};

const ITEMS = [
  ...TAILORING.map((t) => ({ id: `${t.key}s`, name: t.name, line: t.line, from: t.from, photo: t.photo })),
  { id: "trousers", name: "Trousers", line: "Made on their own or to go with a jacket.", from: "from ₹1,500", photo: PHOTO.suitGrey },
];

export default function TailoringPage() {
  return (
    <>
      <Nav current="/tailoring/" />
      <main id="top">
        <Hero title="Suits, tuxedos and shirts made to measure" lead="Every garment is cut to measurements a tailor takes at your home or office in Mumbai, then stitched in our workshop. Prices are stitching charges; fabric is extra." photo={PHOTO.blazerSide} secondary={{ href: "/pricing/", label: "See the prices" }} />
        <section className="section lux-collection lux-collection--six" id="garments" aria-labelledby="garments-h">
          <div className="wrap lux-head">
            <h2 id="garments-h">Custom garments we make</h2>
            <p>Stitching charges include GST. Bring your own fabric or choose ours at the visit.</p>
          </div>
          <div className="lux-grid">
            {ITEMS.map((t) => (
              <article className="lux-tile" id={t.id} key={t.id} data-reveal>
                <span className="lux-tile__img"><Pic photo={t.photo} sizes="(max-width: 1023px) 50vw, 33vw" /></span>
                <span className="lux-tile__cap"><span>{t.name}</span><span>{t.from}</span></span>
                <p className="lux-tile__line">{t.line}</p>
              </article>
            ))}
          </div>
          <div className="wrap lux-also">
            <p><b>Also made to measure:</b> two-piece tuxedos from ₹9,999, three-piece tuxedos from ₹18,000, Jodhpuri and Prince suits from ₹9,000, and Nehru jackets from ₹4,000.</p>
          </div>
        </section>
        <BentoSection id="details" title="The details we finish by hand" line="Linings, labels and pockets on the jackets we make." photos={[PHOTO.tweedOpen, PHOTO.liningLabel, PHOTO.tweedLabel, PHOTO.heroBlazer, PHOTO.blazerBeige]} />
      </main>
      <Reveal />
    </>
  );
}


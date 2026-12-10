import type { Metadata } from "next";
import { Hero, Nav } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { PHOTO, STOCK, TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suits, tuxedos, blazers and shirts made to measure",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home or office in Mumbai and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
  openGraph: { title: "Dononman tailoring: suits, tuxedos, blazers and shirts", description: "Measured at your home or office in Mumbai, made in our workshop." },
};

const ITEMS = [
  ...TAILORING.map((t) => ({ id: t.key === "occasion" ? "occasionwear" : `${t.key}s`, name: t.name, line: t.line, from: t.from, photo: t.photo })),
  { id: "trousers", name: "Trousers and waistcoats", line: "Trousers from ₹1,500 and waistcoats or Nehru jackets from ₹4,000.", from: "from ₹1,500", photo: STOCK.waistcoat },
];

export default function TailoringPage() {
  return (
    <>
      <Nav current="/tailoring/" />
      <main id="top">
        <Hero title="Suits, tuxedos and shirts made to measure" lead="Every garment is cut to measurements a tailor takes at your home or office in Mumbai, then stitched in our workshop. Prices are stitching charges; fabric is extra." photo={PHOTO.blazerSide} secondary={{ href: "/pricing/", label: "See the prices" }} />
        <section className="section g2" id="garments" aria-labelledby="garments-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="group">
              <div className="section-head"><h2 id="garments-h">Custom garments we make</h2><p>Stitching charges include GST. Bring your own fabric or choose ours at the visit.</p></div>
              <div className="grid">
                {ITEMS.slice(0, 3).map((t) => <Tile key={t.id} {...t} />)}
              </div>
            </div>
            <div className="grid">
              {ITEMS.slice(3).map((t) => <Tile key={t.id} {...t} />)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function Tile({ id, name, line, from, photo }: (typeof ITEMS)[number]) {
  return (
    <article className="tile span-4" id={id}>
      <div className="frame frame--photo" style={{ aspectRatio: "4 / 3" }}><Pic className="frame__img" photo={photo} sizes="(max-width: 1023px) 100vw, 33vw" /></div>
      <h3>Custom {name.toLowerCase().replace("indian", "Indian")}</h3>
      <p>{line}</p>
      <p className="t-small muted">{from}</p>
    </article>
  );
}

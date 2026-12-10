import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { PHOTO, TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suits, tuxedos, blazers and shirts made to measure",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home or office and made in the Dononman workshop.",
  alternates: { canonical: "/tailoring/" },
};

export default function TailoringPage() {
  return (
    <main id="top">
      <PageHead title="Suits, tuxedos and shirts made to measure" lead="Every garment is cut to measurements taken by a tailor at your home or office, then stitched in our workshop." image={PHOTO.blazerSide} secondary={{ href: "/pricing/", label: "See pricing" }} />
      <section className="sec sec--sand" aria-labelledby="garments-h">
        <div className="wrap">
          <div className="shead">
            <h2 id="garments-h" className="h2">The garments we make</h2>
            <a className="link" href="/pricing/">See the rate card</a>
          </div>
          <div className="cats">
            {TAILORING.map((item) => (
              <article key={item.key}>
                <div className="cat__img"><Pic photo={item.photo} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 30vw" /></div>
                <div className="cat__cap"><h3 className="cat__name">{item.name}</h3><span className="cat__from">{item.from}</span></div>
                <p className="cat__line">{item.line}</p>
              </article>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 32 }}>Prices are stitching charges including GST. Fabric is priced separately.</p>
        </div>
      </section>
    </main>
  );
}

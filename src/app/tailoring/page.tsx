import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our tailoring: suits, tuxedos, shirts and occasionwear | Dononman",
  description: "Suits, tuxedos, blazers, shirts and Indian occasionwear, measured by a tailor at your home or office and made in our workshop.",
  alternates: { canonical: "/tailoring/" },
};

export default function TailoringPage() {
  return (
    <main id="top">
      <PageHead
        label="Tailoring"
        title="Suits, tuxedos and shirts made to measure"
        lead="Every garment is cut to measurements taken by a tailor at your home or office, then stitched in our workshop."
        image={{ src: "/stock/6765514.jpg", alt: "A tailor measuring a client's shoulder beside a mannequin wearing a camel coat", pos: "50% 35%" }}
        secondary={{ href: "/pricing/", label: "See pricing" }}
        facts={[["Measured", "At your home or office"], ["Cut", "To your measurements"], ["Made", "In our own workshop"], ["Alterations", "Free"]]}
      />
      <section className="sec" aria-label="The garments">
        <div className="wrap">
          <div className="tiles">
            {TAILORING.map((item, i) => (
              <article key={item.key} className="tile">
                <div className="tile__img"><img src={item.src} alt={item.alt} loading="lazy" style={{ objectPosition: item.pos }} /></div>
                <div className="tile__head"><h2 className="h-md">{item.name}</h2><span className="tile__n">{String(i + 1).padStart(2, "0")}</span></div>
                <p>{item.line}</p>
              </article>
            ))}
            <article className="tile tile--cta">
              <h2 className="h-lg">Not sure what you need?</h2>
              <p>Tell us the occasion. The tailor brings fabric samples and advises at the visit.</p>
              <a className="link" href="/book/">Request a home fitting</a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

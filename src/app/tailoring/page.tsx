import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { TAILORING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our tailoring: suits, tuxedos, shirts and occasionwear | Dononman",
  description: "Suits from ₹8,000, tuxedos from ₹9,999, blazers from ₹6,500, shirts from ₹1,250 and Indian occasionwear from ₹4,000, made to your measurements at your door.",
  alternates: { canonical: "/tailoring/" },
};

export default function TailoringPage() {
  return (
    <main id="top">
      <PageHead
        label="Tailoring"
        title="Suits, tuxedos and shirts made to measure"
        lead="Every garment is cut to measurements taken by a tailor at your home or office, then stitched in our workshop. Shirts from ₹1,250, suits from ₹8,000."
        image={{ src: "/stock/6765514.jpg", alt: "A tailor measuring a client's shoulder beside a mannequin wearing a camel coat", pos: "50% 35%" }}
        secondary={{ href: "/pricing/", label: "See pricing" }}
        facts={[["Suits from", "₹8,000"], ["Tuxedos from", "₹9,999"], ["Blazers from", "₹6,500"], ["Shirts from", "₹1,250"]]}
      />
      <section className="sec" aria-label="The garments">
        <div className="wrap">
          <div className="tiles">
            {TAILORING.map((item, i) => (
              <article key={item.key} className="tile">
                <div className="tile__img"><img src={item.src} alt={item.alt} loading="lazy" style={{ objectPosition: item.pos }} /></div>
                <div className="tile__head"><h2 className="h-md">{item.name}</h2><span className="tile__n">{String(i + 1).padStart(2, "0")}</span></div>
                <p>{item.line}</p>
                <p className="tile__price">{item.from}</p>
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

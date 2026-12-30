import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, Gallery, Points, RelatedGarments, Reviews, Rows, StepsBand } from "@/components/Parts";
import { CONSTRUCTION, FABRIC_NOTE, SITE_URL } from "@/lib/site";
import { FAQ_VISIT } from "@/lib/faqs";
import { PLACES } from "@/lib/locations";
import { GARMENTS, garment } from "@/lib/garments";

export const dynamicParams = false;
export const generateStaticParams = () => GARMENTS.map((g) => ({ garment: g.slug }));

type Props = { params: Promise<{ garment: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = garment((await params).garment);
  return { title: g.seoTitle, description: g.description, alternates: { canonical: `/tailoring/${g.slug}/` }, openGraph: { title: `${g.seoTitle} | Dononman`, description: g.description, images: [g.hero[0].src] } };
}

export default async function GarmentPage({ params }: Props) {
  const g = garment((await params).garment);
  const jacket = ["suits", "two-piece-suits", "three-piece-suits", "tuxedos", "blazers", "sport-jackets"].includes(g.slug);
  return (
    <>
      <Nav current="/tailoring/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: g.seoTitle, serviceType: g.name, description: g.description, url: `${SITE_URL}/tailoring/${g.slug}/`, provider: { "@id": `${SITE_URL}/#business` }, areaServed: PLACES.map((x) => ({ "@type": "City", name: x.name })), image: `${SITE_URL}${g.hero[0].src}`, offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: g.from.replace(/\D/g, ""), description: "Stitching charge including GST. Fabric is extra." } }} />
      <main id="top">
        <PageHero title={g.title} line={g.line} photos={g.hero} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/tailoring/", "Our Collection"], [`/tailoring/${g.slug}/`, g.name]]} />
        <SplitSection id="styles" title="Styles and Stitching Prices" photo={g.photo}>
          <p>{g.intro}</p>
          <Rows rows={g.styles.map((s) => ({ name: s.name, line: s.line, value: s.price, id: s.id, href: s.href }))} />
          <p>Prices are stitching charges with GST. {FABRIC_NOTE}</p>
          <a className="more" href="/pricing/">See the Full Rate Card</a>
        </SplitSection>
        <Gallery photos={g.gallery} />
        <Points id="options" title="Every Detail, Tailored to You" items={g.options} more={["/book/", "Discuss Your Requirements"]} />
        <SplitSection id="fabric" title={jacket ? "Fabric and Construction" : "Fabric and Making"} photo={g.second}>
          <p>The tailor brings fabric samples to your door. You can also use your own cloth.</p>
          <Rows rows={[
            g.cloth === "suiting" ? { name: "Suiting fabric", value: "₹1,200 to ₹13,000 a metre" } : { name: "Shirting fabric", value: "₹1,100 to ₹4,500 a metre" },
            ...(jacket ? CONSTRUCTION.map((c) => ({ name: c.name, line: c.line })) : [{ name: "Classic", line: CONSTRUCTION[0].line }, { name: "High-end", line: "The higher tier in the rate card." }]),
          ]} />
          <a className="more" href="/fabrics-craft/">Explore Fabrics</a>
        </SplitSection>
        <StepsBand />
        <Reviews />
        <Faqs items={[...g.faqs, ...FAQ_VISIT.slice(1, 4)]} />
        <RelatedGarments slugs={g.related} />
        <Closing />
      </main>
    </>
  );
}

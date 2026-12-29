import type { Metadata } from "next";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, RelatedGarments, Reviews, Rows, StepsBand } from "@/components/Parts";
import { CONSTRUCTION, FABRIC_NOTE, PHOTO, SITE_URL } from "@/lib/site";
import { FAQ_VISIT } from "@/lib/faqs";
import { GARMENTS, garment } from "@/lib/garments";

export const dynamicParams = false;
export const generateStaticParams = () => GARMENTS.map((g) => ({ garment: g.slug }));

type Props = { params: Promise<{ garment: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = garment((await params).garment);
  return { title: g.seoTitle, description: g.description, alternates: { canonical: `/tailoring/${g.slug}/` }, openGraph: { title: `${g.seoTitle} | Dononman`, description: g.description, images: [g.photo.src] } };
}

export default async function GarmentPage({ params }: Props) {
  const g = garment((await params).garment);
  const jacket = ["suits", "tuxedos", "blazers"].includes(g.slug);
  return (
    <>
      <Nav current="/tailoring/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: g.seoTitle, serviceType: g.name, description: g.description, url: `${SITE_URL}/tailoring/${g.slug}/`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <PageHero title={g.title} line={g.line} photos={g.hero} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/tailoring/", "Our Collection"], [`/tailoring/${g.slug}/`, g.name]]} />
        <SplitSection id="styles" title="Styles and Stitching Prices" photo={g.photo}>
          <p>{g.intro}</p>
          <Rows rows={g.styles.map((s) => ({ name: s.name, line: s.line, value: s.price, id: s.id }))} />
          <p>Prices are stitching charges with GST. {FABRIC_NOTE}</p>
          <a className="more" href="/pricing/">See the Full Rate Card</a>
        </SplitSection>
        <SplitSection id="options" title="Every Detail, Tailored to You" photo={g.second === g.photo ? PHOTO.craft : g.second} ground="surface">
          <p>You agree these with the master tailor during the visit, with samples in front of you.</p>
          <Rows rows={g.options.map((o) => ({ name: o }))} />
          <a className="more" href="/book/">Discuss Your Requirements</a>
        </SplitSection>
        <SplitSection id="fabric" title={jacket ? "Fabric and Construction" : "Fabric and Making"} photo={PHOTO.craft}>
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

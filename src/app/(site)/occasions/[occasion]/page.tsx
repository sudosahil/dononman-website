import type { Metadata } from "next";
import { GarmentList } from "@/components/Catalogue";
import { JsonLd } from "@/components/JsonLd";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, Gallery, Points, Reviews, Rows } from "@/components/Parts";
import { FABRIC_NOTE, SITE_URL } from "@/lib/site";
import { OCCASIONS, garment } from "@/lib/garments";
import { FAQ_VISIT } from "@/lib/faqs";

export const dynamicParams = false;
export const generateStaticParams = () => OCCASIONS.map((o) => ({ occasion: o.slug }));

type Props = { params: Promise<{ occasion: string }> };
const find = async (params: Props["params"]) => { const { occasion } = await params; return OCCASIONS.find((o) => o.slug === occasion)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await find(params);
  return { title: o.seoTitle, description: o.description, alternates: { canonical: `/occasions/${o.slug}/` }, openGraph: { title: `${o.seoTitle} | Dononman`, description: o.description, images: [o.hero[0].src] } };
}

export default async function OccasionPage({ params }: Props) {
  const o = await find(params);
  return (
    <>
      <Nav current="/occasions/business-suits/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: o.seoTitle, serviceType: o.name, description: o.description, url: `${SITE_URL}/occasions/${o.slug}/`, image: `${SITE_URL}${o.hero[0].src}`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <PageHero title={o.title} line={o.line} photos={o.hero} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/tailoring/", "Our Collection"], [`/occasions/${o.slug}/`, o.name]]} />
        <GarmentList title="What to Wear" id="outfits" note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`} rows={o.outfits.map((x) => { const g = garment(x.garment); return { name: g.name, line: x.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }; })} />
        <SplitSection id="advice" title="How to Choose" photo={o.second} ground="surface">
          <p>{o.intro}</p>
          <Rows rows={o.advice} />
          <a className="more" href="/fabrics-craft/">Explore Fabrics</a>
        </SplitSection>
        <Gallery photos={o.gallery} title="Ideas to Start From" />
        <Points ground="white" id="details" title="Details to Settle With the Tailor" items={o.details} more={["/book/", "Discuss Your Requirements"]} />
        <Reviews />
        <Faqs items={[...o.faqs, ...FAQ_VISIT.slice(1, 3)]} />
        <GarmentList title="Other Occasions" id="others" rows={OCCASIONS.filter((x) => x.slug !== o.slug).map((x) => ({ name: x.name, line: x.line, href: `/occasions/${x.slug}/` }))} />
        <Closing />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { GarmentList } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
import { Crumbs, Faqs, RelatedGarments, Reviews, Rows } from "@/components/Parts";
import { FABRIC_NOTE } from "@/lib/site";
import { OCCASIONS, garment } from "@/lib/garments";
import { FAQ_VISIT } from "@/lib/faqs";

export const dynamicParams = false;
export const generateStaticParams = () => OCCASIONS.map((o) => ({ occasion: o.slug }));

type Props = { params: Promise<{ occasion: string }> };
const find = async (params: Props["params"]) => { const { occasion } = await params; return OCCASIONS.find((o) => o.slug === occasion)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await find(params);
  return { title: o.seoTitle, description: o.description, alternates: { canonical: `/occasions/${o.slug}/` }, openGraph: { title: `${o.seoTitle} | Dononman`, description: o.description, images: [o.second.src] } };
}

export default async function OccasionPage({ params }: Props) {
  const o = await find(params);
  return (
    <>
      <Nav current="/occasions/business-suits/" />
      <main id="top">
        <HeroFull title={o.title} line={o.line} photos={o.hero} second={{ href: "/pricing/", label: "View pricing" }} />
        <Crumbs trail={[["/tailoring/", "Our collection"], [`/occasions/${o.slug}/`, o.name]]} />
        <GarmentList title="What to wear" id="outfits" note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`} rows={o.outfits.map((x) => { const g = garment(x.garment); return { name: g.name, line: x.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }; })} />
        <SplitSection id="advice" title="How to choose" photo={o.second} ground="surface">
          <p>{o.intro}</p>
          <Rows rows={o.advice} />
          <a className="link" href="/fabrics-craft/">Explore fabrics</a>
        </SplitSection>
        <RelatedGarments title="Look closer" slugs={o.outfits.map((x) => x.garment)} />
        <Reviews />
        <Faqs items={[...o.faqs, ...FAQ_VISIT.slice(1, 3)]} />
      </main>
    </>
  );
}

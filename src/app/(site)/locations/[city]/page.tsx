import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { GarmentList } from "@/components/Catalogue";
import { Nav, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, Rows, StepsBand } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO, SITE_URL } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import { GARMENTS } from "@/lib/garments";
import { FAQ_VISIT } from "@/lib/faqs";

export const dynamicParams = false;
export const generateStaticParams = () => PLACES.map((p) => ({ city: p.slug }));

type Props = { params: Promise<{ city: string }> };
const find = async (params: Props["params"]) => { const { city } = await params; return PLACES.find((p) => p.slug === city)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return { title: p.seoTitle, description: p.description, alternates: { canonical: `/locations/${p.slug}/` }, openGraph: { title: `${p.seoTitle} | Dononman`, description: p.description } };
}

export default async function CityPage({ params }: Props) {
  const p = await find(params);
  return (
    <>
      <Nav />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.seoTitle, serviceType: "Doorstep tailoring", areaServed: { "@type": "City", name: p.name }, url: `${SITE_URL}/locations/${p.slug}/`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <HeroFull title={p.title} line={p.line} photos={p.hero} second={{ href: "/pricing/", label: "View pricing" }} />
        <Crumbs trail={[["/locations/", "Service locations"], [`/locations/${p.slug}/`, p.name]]} />
        <SplitSection id="visit" title={`The visit in ${p.name}`} photo={PHOTO.fitting}>
          <p>{p.intro}</p>
          {/* TODO(client): the areas covered in this city, and a review from a client here */}
          <Rows rows={[{ name: "Where", value: "Home, hotel or office" }, { name: "Visit hours", value: "10 AM to 9 PM, 7 days" }, { name: "Home visit", line: "Adjusted against your final invoice", value: "₹700" }, { name: "Standard orders", value: "7 to 10 days" }]} />
          <a className="link" href="/how-it-works/">See how it works</a>
        </SplitSection>
        <GarmentList title={`Made to measure in ${p.name}`} note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`} rows={GARMENTS.map((g) => ({ name: g.name, line: g.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }))} />
        <StepsBand />
        <Faqs items={[{ q: `How do I book a visit in ${p.name}?`, a: `Send your name, area and what you need by form, call or WhatsApp. We confirm a day and a time for the visit in ${p.name}.` }, ...FAQ_VISIT.slice(0, 4)]} />
      </main>
    </>
  );
}

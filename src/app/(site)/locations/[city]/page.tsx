import type { Metadata } from "next";
import { GarmentList } from "@/components/Catalogue";
import { Closing, Nav, PageHero, SplitSection } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, Faqs, Points, Reviews, Rows, StepsBand } from "@/components/Parts";
import { FABRIC_NOTE, PHOTO, SITE_URL } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import { garment } from "@/lib/garments";
import { FAQ_VISIT } from "@/lib/faqs";

export const dynamicParams = false;
export const generateStaticParams = () => PLACES.map((p) => ({ city: p.slug }));

type Props = { params: Promise<{ city: string }> };
const find = async (params: Props["params"]) => { const { city } = await params; return PLACES.find((p) => p.slug === city)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return { title: p.seoTitle, description: p.description, alternates: { canonical: `/locations/${p.slug}/` }, openGraph: { title: `${p.seoTitle} | Dononman`, description: p.description, images: [p.hero[0].src] } };
}

export default async function CityPage({ params }: Props) {
  const p = await find(params);
  return (
    <>
      <Nav />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.seoTitle, serviceType: "Doorstep tailoring", areaServed: { "@type": "City", name: p.name }, url: `${SITE_URL}/locations/${p.slug}/`, provider: { "@id": `${SITE_URL}/#business` } }} />
      <main id="top">
        <PageHero title={p.title} line={p.line} photos={p.hero} second={{ href: "/pricing/", label: "View Pricing" }} />
        <Crumbs trail={[["/locations/", "Service Locations"], [`/locations/${p.slug}/`, p.name]]} />
        <SplitSection id="visit" title={`The Visit in ${p.name}`} photo={PHOTO.visitNotes}>
          <p>{p.intro}</p>
          {/* TODO(client): the areas covered in this city, and a review from a client here */}
          <Rows rows={[{ name: "Where", value: "Home, hotel or office" }, { name: "Visit hours", value: "Daily, 10 am–9 pm" }, { name: "Home visit", line: "Adjusted against your final invoice", value: "₹700" }, { name: "Standard orders", line: "From order confirmation", value: "7–10 days" }]} />
          <a className="more" href="/how-it-works/">See How It Works</a>
        </SplitSection>
        <Points id="where" title={`Where We Measure You in ${p.name}`} items={p.for} more={["/book/", "Request a Home Fitting"]} />
        <GarmentList title={`Made to Measure in ${p.name}`} note={`Prices are stitching charges with GST. ${FABRIC_NOTE}`} rows={p.garments.map((x) => { const g = garment(x); return { name: g.name, line: g.line, price: `from ${g.from}`, href: `/tailoring/${g.slug}/` }; })} />
        <StepsBand />
        <Reviews />
        <Faqs items={[{ q: `How do I book a visit in ${p.name}?`, a: `Send your name, area and what you need by form, call or WhatsApp. We confirm a day and a time for the visit in ${p.name}.` }, ...p.faqs, ...FAQ_VISIT.slice(2, 4)]} />
        <GarmentList title="Other Cities We Visit" id="others" rows={PLACES.filter((x) => x.slug !== p.slug).map((x) => ({ name: x.name, line: x.line, href: `/locations/${x.slug}/` }))} />
        <Closing />
      </main>
    </>
  );
}

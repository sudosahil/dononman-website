import type { Metadata } from "next";
import { Nav } from "@/components/kit";
import { BookSection } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a home fitting",
  description: "Tell us your name, area and what you need. We reply by phone or WhatsApp to confirm a day and a time. The home visit costs ₹700, adjusted against your invoice.",
  alternates: { canonical: "/book/" },
  openGraph: { title: "Request a Dononman home fitting", description: "A tailor comes to your home, hotel or office." },
};

export default function BookPage() {
  return (
    <>
      <Nav />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Request a home fitting", item: `${SITE_URL}/book/` }] }} />
      <main id="top" className="book">
        <BookSection id="request" h1 />
      </main>
    </>
  );
}

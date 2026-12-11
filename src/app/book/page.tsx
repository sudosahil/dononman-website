import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { CatalogueSection } from "@/components/Catalogue";
import { Nav } from "@/components/kit";
import { Pic } from "@/components/Pic";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";
import { PENDING, PHOTO, SITE_URL, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a home fitting",
  description: "Tell us your name, area and what you need. We reply by phone or WhatsApp to confirm a day and a time. The home visit costs ₹700, adjusted against your invoice.",
  alternates: { canonical: "/book/" },
  openGraph: { title: "Request a Dononman home fitting", description: "A tailor comes to your home or office in Mumbai, Thane or Navi Mumbai." },
};

export default function BookPage() {
  return (
    <>
      <Nav />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Request a home fitting", item: `${SITE_URL}/book/` }] }} />
      <main id="top">
        <HeroFull title="Request a home fitting" line="A tailor comes to your home or office in Mumbai, Thane or Navi Mumbai. We confirm a day and a time by phone or WhatsApp." photos={[PHOTO.suitBlue, PHOTO.heroBlazer, PHOTO.blazerBeige]} cta={{ href: "#request", label: "Fill in the request" }} second={{ href: WHATSAPP, label: "Message on WhatsApp" }} />
        <section className="section" id="request" aria-labelledby="request-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap grid grid--top">
            <div className="span-6 stack-6">
              <div className="section-head"><h2 id="request-h">Your home fitting request</h2></div>
              <div className="form-card"><BookingForm /></div>
              {/* Placeholder: a reply-time promise shows here once Dononman gives it (question 6). */}
              {PENDING.replyTime ? <p>{PENDING.replyTime}</p> : null}
            </div>
            <div className="frame frame--photo frame--fill span-6 start-7"><Pic className="frame__img" photo={PHOTO.suitBlue} sizes="(max-width: 1023px) 100vw, 50vw" /></div>
          </div>
        </section>
        <CatalogueSection label="What we make at your door" title="What we make at your door" rows={[{ kind: "four", tiles: [{ title: "Suits", href: "/tailoring/#suits", cta: "See suits", photos: [PHOTO.suitGrey] }, { title: "Blazers", href: "/tailoring/#blazers", cta: "See blazers", photos: [PHOTO.blazerAngle] }, { title: "Waistcoats", href: "/tailoring/#waistcoats", cta: "See waistcoats", photos: [PHOTO.waistcoatNavy] }, { title: "Shirts", href: "/tailoring/#shirts", cta: "See shirts", photos: [PHOTO.shirtWhite] }] }]} />
      </main>
    </>
  );
}

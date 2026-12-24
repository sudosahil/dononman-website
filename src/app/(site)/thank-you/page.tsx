import type { Metadata } from "next";
import { Nav } from "@/components/kit";
import { Rows } from "@/components/Parts";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false }, alternates: { canonical: "/thank-you/" } };

// Shown after the form opens WhatsApp. The request arrives only when the visitor presses send there, so the page says so.
export default function ThankYouPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="section page-head" aria-labelledby="page-h">
          <div className="wrap stack-6">
            <div className="stack-4"><h1 id="page-h">Thank you. One step left</h1><p className="t-lead">WhatsApp has opened with your request written out. Press send there and it reaches us.</p></div>
            <div className="btn-row"><a className="btn btn--primary" href={WHATSAPP}>Open WhatsApp again</a><a className="btn btn--secondary" href={PHONE_TEL}>Call {PHONE_DISPLAY}</a></div>
          </div>
        </section>
        <section className="section section--tight" aria-labelledby="next-h">
          <div className="wrap stack-6" style={{ maxWidth: "820px", marginInline: "auto" }}>
            <h2 id="next-h">What happens next</h2>
            <Rows rows={[{ name: "We confirm a day and a time", line: "By phone or WhatsApp" }, { name: "The tailor visits with fabric samples", line: "₹700, adjusted against your final invoice" }, { name: "While you wait", line: "See how the suits are made", href: "/fabrics-craft/" }]} />
          </div>
        </section>
      </main>
    </>
  );
}

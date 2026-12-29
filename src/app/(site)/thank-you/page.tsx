import type { Metadata } from "next";
import { Nav, PageHead } from "@/components/kit";
import { Rows } from "@/components/Parts";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false }, alternates: { canonical: "/thank-you/" } };

// Shown after the form opens WhatsApp. The request arrives only when the visitor presses send there, so the page says so.
export default function ThankYouPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHead title="Thank You. One Step Left">
          <p>WhatsApp has opened with your request written out. Press send there and it reaches us.</p>
          <div className="actions"><a className="button" href={WHATSAPP}>Open WhatsApp Again</a><a className="button button--line" href={PHONE_TEL}>Call {PHONE_DISPLAY}</a></div>
        </PageHead>
        <section className="band" aria-labelledby="next-h">
          <div className="wrap"><div className="prose">
            <h2 id="next-h">What Happens Next</h2>
            <Rows rows={[{ name: "We confirm a day and a time", line: "By phone or WhatsApp" }, { name: "The tailor visits with fabric samples", line: "₹700, adjusted against your final invoice" }, { name: "While you wait", line: "See how the suits are made", href: "/fabrics-craft/" }]} />
          </div></div>
        </section>
      </main>
    </>
  );
}

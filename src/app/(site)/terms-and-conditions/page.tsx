import type { Metadata } from "next";
import { Nav } from "@/components/kit";
import { Crumbs } from "@/components/Parts";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "Prices, the home visit charge, timing and payment for Dononman orders.",
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
  return (
    <>
    <Nav />
    <main id="top">
      <Crumbs trail={[["/terms-and-conditions/", "Terms and conditions"]]} />
      <section className="section" aria-labelledby="page-h"><div className="wrap stack-4"><h1 id="page-h">Terms and conditions</h1></div></section>
      {/* From the terms on dononman.com, where they agree with the rate card. TODO(client): approve this text; the advance (50% on the old site) and the visit charge conflict. */}
      <section className="section">
        <div className="wrap"><div className="stack-4" style={{ maxWidth: "62ch" }}>
          <h2 className="h3">Prices</h2>
          <p>Prices are in rupees and include GST. The quotation is the stitching charge plus the fabric you choose.</p>
          <h2 className="h3">Home visit</h2>
          <p>{VISIT_CHARGE}</p>
          <h2 className="h3">Timing</h2>
          <p>Standard orders take 7 to 10 days. Express takes 3 days for select garments. Weather, strikes and other events outside our control can cause delays.</p>
          <h2 className="h3">Measurements and approval</h2>
          <p>You approve the measurements and the design before the garment is cut. Handmade garments can show small variations in stitching.</p>
          <h2 className="h3">Alterations and cancellation</h2>
          <p>Alterations are free for 7 days after delivery. See the <a className="textlink" href="/cancellation-refund-policy/">cancellation and refund policy</a>.</p>
          <h2 className="h3">Photographs</h2>
          <p>We may photograph a garment at the measurement, trial or delivery. Tell us if you do not want your photographs used for promotion.</p>
          <h2 className="h3">Law</h2>
          <p>The laws of India apply.</p>
          <h2 className="h3">Payment</h2>
          <p>Cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance.</p>
          <p>Questions: <a className="textlink" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div></div>
      </section>
    </main>
    </>
  );
}

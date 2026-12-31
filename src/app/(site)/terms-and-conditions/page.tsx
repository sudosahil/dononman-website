import type { Metadata } from "next";
import { Closing, Nav, PageHead } from "@/components/kit";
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
      <Crumbs trail={[["/terms-and-conditions/", "Terms and Conditions"]]} />
      <PageHead title="Terms and Conditions" />
      {/* From the terms on dononman.com, where they agree with the rate card. TODO(client): approve this text; the advance (50% on the old site) and the visit charge conflict. */}
      <section className="band">
          <div className="wrap"><div className="prose">
          <h2>Prices</h2>
          <p>Prices are in rupees and include GST. The quotation is the stitching charge plus the fabric you choose.</p>
          <h2>Home Visit</h2>
          <p>{VISIT_CHARGE}</p>
          <h2>Timing</h2>
          <p>Standard orders are delivered within 7–10 days of order confirmation. Express takes 3 days for select garments. Weather, strikes and other events outside our control can cause delays.</p>
          <h2>Measurements and Approval</h2>
          <p>You approve the measurements and the design before the garment is cut. Handmade garments can show small variations in stitching.</p>
          <h2>Alterations and Cancellation</h2>
          <p>Alterations are complimentary for seven days after delivery. See the <a className="textlink" href="/cancellation-refund-policy/">cancellation and refund policy</a>.</p>
          <h2>Photographs</h2>
          <p>We may photograph a garment at the measurement, trial or delivery. Tell us if you do not want your photographs used for promotion.</p>
          <h2>Law</h2>
          <p>The laws of India apply.</p>
          <h2>Payment</h2>
          <p>Cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance.</p>
          <p>Questions: <a className="textlink" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div></div>
      </section>
      <Closing />
    </main>
    </>
  );
}

import type { Metadata } from "next";
import { Nav } from "@/components/kit";
import { Crumbs } from "@/components/Parts";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation and refund policy",
  description: "How to cancel or move a Dononman home fitting, and what applies once a garment is ordered.",
  alternates: { canonical: "/cancellation-refund-policy/" },
};

// Taken from the returns policy and terms on dononman.com, where the two agree. TODO(client): approve this text. The old
// pages conflict on the charge for a late cancellation (₹1,000, ₹300 and the ₹700 of the rate card) and on refunds after an order.
export default function CancellationPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Crumbs trail={[["/cancellation-refund-policy/", "Cancellation and refunds"]]} />
        <section className="section page-head" aria-labelledby="page-h"><div className="wrap stack-4"><h1 id="page-h">Cancellation and refund policy</h1></div></section>
        <section className="section section--tight">
          <div className="wrap"><div className="stack-4" style={{ maxWidth: "62ch" }}>
            <h2 className="h3">Cancel or move a home fitting</h2>
            <p>Tell us at least 6 hours before the visit, by call, WhatsApp or email. There is no cancellation fee.</p>
            <p>If the tailor has already arrived, a visiting charge applies. {VISIT_CHARGE}</p>
            <h2 className="h3">After you order</h2>
            <p>Every garment is made to your measurements, so we do not take returns once measurements are taken and the order is confirmed.</p>
            <h2 className="h3">If the fit is not right</h2>
            <p>Alterations are free for 7 days after delivery. Contact us on the number you booked with.</p>
            <p>Questions: <a className="textlink" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </div></div>
        </section>
      </main>
    </>
  );
}

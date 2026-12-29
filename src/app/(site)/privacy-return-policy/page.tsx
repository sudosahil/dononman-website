import type { Metadata } from "next";
import { Closing, Nav, PageHead } from "@/components/kit";
import { Crumbs } from "@/components/Parts";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and return policy",
  description: "How Dononman handles your details, and what we do if a garment does not fit.",
  alternates: { canonical: "/privacy-return-policy/" },
};

export default function PrivacyPage() {
  return (
    <>
    <Nav />
    <main id="top">
      <Crumbs trail={[["/privacy-return-policy/", "Privacy and Returns"]]} />
      <PageHead title="Privacy and Return Policy" />
      {/* From the policy on dononman.com, where it agrees with the rate card. TODO(client): approve this text. */}
      <section className="band">
          <div className="wrap"><div className="prose">
          <h2>Fit and Alterations</h2>
          <p>If the fit needs adjusting, alterations are free for 7 days after delivery. Contact us on the number you booked with.</p>
          <h2>Returns</h2>
          <p>Every garment is made to your measurements, so we do not take returns. See the <a className="textlink" href="/cancellation-refund-policy/">cancellation and refund policy</a>.</p>
          <h2>Home Visit Charge</h2>
          <p>{VISIT_CHARGE}</p>
          <h2>Your Details</h2>
          <p>The booking form opens a WhatsApp message to Dononman with the details you type. This website does not store them.</p>
          <p>We use your name, phone number, email and address to arrange visits and complete your order. We do not share them with third parties. Ask us at any time to see, correct or delete them, or to stop offers and updates.</p>
          <p>Questions: <a className="textlink" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div></div>
      </section>
      <Closing />
    </main>
    </>
  );
}

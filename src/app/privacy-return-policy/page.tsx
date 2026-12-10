import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and return policy",
  description: "How Dononman handles your details, and what we do if a garment does not fit.",
  alternates: { canonical: "/privacy-return-policy/" },
};

export default function PrivacyPage() {
  return (
    <main id="top">
      <PageHead title="Privacy and return policy" lead="What we confirm today. The full policy text from the previous website is being moved over." noAction />
      {/* TODO(client): migrate the full privacy and return policy text from the old site (section 5, item 7). Nothing here is invented. */}
      <section className="sec sec--sand">
        <div className="wrap prose">
          <h2 className="h3">Fit and alterations</h2>
          <p>If the fit needs adjusting, we make alterations free of charge.</p>
          <h2 className="h3">Home visit charge</h2>
          <p>{VISIT_CHARGE}</p>
          <h2 className="h3">Your details</h2>
          <p>The booking form opens a WhatsApp message to Dononman with the details you type. This website does not store them.</p>
          <p>Questions: <a className="link" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { Nav } from "@/components/kit";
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
      <section className="section" aria-labelledby="page-h"><div className="wrap stack-4"><h1 id="page-h">Terms and conditions</h1><p className="t-lead">What we confirm today. The full terms from the previous website are being moved over.</p></div></section>
      {/* TODO(client): migrate the full terms text from the old site. Nothing here is invented. */}
      <section className="section">
        <div className="wrap"><div className="stack-4" style={{ maxWidth: "62ch" }}>
          <h2 className="h3">Prices</h2>
          <p>Prices are in rupees and include GST. The quotation is the stitching charge plus the fabric you choose.</p>
          <h2 className="h3">Home visit</h2>
          <p>{VISIT_CHARGE}</p>
          <h2 className="h3">Timing</h2>
          <p>Standard orders take 7 to 10 days.</p>
          <h2 className="h3">Payment</h2>
          <p>Cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance.</p>
          <p>Questions: <a className="link" href={PHONE_TEL}>{PHONE_DISPLAY}</a> or <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div></div>
      </section>
    </main>
    </>
  );
}

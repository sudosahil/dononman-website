import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client stories: Google reviews of Dononman fittings | Dononman",
  description: "What clients wrote on Google about home measurements, trials at home and on-time delivery.",
  alternates: { canonical: "/client-stories/" },
};

export default function ClientStoriesPage() {
  return (
    <main id="top">
      <PageHead
        label="Client stories"
        title="Custom suit tailoring client stories"
        lead="Read 3 Google reviews about being measured at home, the trials and the delivery."
        image={{ src: "/stock/6765658.jpg", alt: "A tailor and a client in waistcoats at a fitting beside a mannequin", pos: "50% 40%" }}
        facts={[["Reviews", "3, from Google"], ["Where", "Mumbai, Thane, Navi Mumbai"]]}
      />
      <section className="sec" aria-labelledby="reviews-h">
        <div className="wrap g12 duo">
          <div className="duo__text" style={{ gridColumn: "1 / span 7", paddingLeft: 0, paddingRight: "var(--s4)", alignContent: "start" }}>
            <h2 id="reviews-h" className="label">Client reviews</h2>
            <ReviewCarousel reviews={REVIEWS} />
            <a className="link" href="https://www.google.com/search?q=Dononman+men%27s+tailor+reviews">Read more reviews on Google</a>
          </div>
          <div className="duo__pic" style={{ gridColumn: "9 / span 4", minHeight: 480 }}>
            <img src="/stock/29594234.jpg" alt="A man in a navy three-piece suit seated on a stool" loading="lazy" style={{ objectPosition: "50% 30%" }} />
          </div>
        </div>
      </section>
    </main>
  );
}

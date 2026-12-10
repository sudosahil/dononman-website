import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client stories: Google reviews of Dononman",
  description: "What clients wrote on Google about home measurements, trials at home and on-time delivery.",
  alternates: { canonical: "/client-stories/" },
};

export default function ClientStoriesPage() {
  return (
    <main id="top">
      <PageHead title="Client stories" lead="Three Google reviews about being measured at home, the trials and the delivery." image={PHOTO.liningLabel} secondary={{ href: GOOGLE_REVIEWS, label: "Read more reviews on Google" }} />
      {/* TODO(client): permission to show client photos and to quote the newer Google/LinkedIn reviews (question 9). See images/manifest.md. */}
      <section className="sec sec--sand" aria-labelledby="reviews-h">
        <div className="wrap">
          <div className="shead"><h2 id="reviews-h" className="h2">Reviews from Google</h2></div>
          <div className="quotes quotes--3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="review">
                <blockquote>{r.quote}</blockquote>
                <figcaption>{r.name}, on Google</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

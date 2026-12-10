import type { Metadata } from "next";
import { Hero, Nav, SplitSection } from "@/components/kit";
import { GOOGLE_REVIEWS, PHOTO, REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client reviews of Dononman on Google",
  description: "What clients wrote on Google about home measurements, trials at home and on-time delivery.",
  alternates: { canonical: "/client-stories/" },
  openGraph: { title: "Dononman client reviews", description: "Home measurements, trials at home and on-time delivery, in clients' words." },
};

export default function ClientStoriesPage() {
  return (
    <>
      <Nav current="/client-stories/" />
      <main id="top">
        <Hero title="Client reviews of our home fittings in Mumbai" lead="Three Google reviews about being measured at home, the trials and the delivery, in the clients' own words." photo={PHOTO.liningLabel} secondary={{ href: GOOGLE_REVIEWS, label: "Read them on Google" }} />
        {/* TODO(client): permission to show client photos and to quote the newer Google and LinkedIn reviews (question 9) */}
        <SplitSection id="reviews" title="Reviews from Google" photo={PHOTO.tweedLabel}>
          <div className="quotes">
            {REVIEWS.map((r) => <figure key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}, on Google</figcaption></figure>)}
          </div>
        </SplitSection>
      </main>
    </>
  );
}

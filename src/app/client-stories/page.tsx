import type { Metadata } from "next";
import { BentoSection } from "@/components/Bento";
import { Hero, Nav } from "@/components/kit";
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
        <section className="section lux-reviews" id="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="lux-head lux-head--center"><h2 id="reviews-h">In our clients&rsquo; words</h2></div>
            <div className="lux-quotes">
              {REVIEWS.map((r) => <figure key={r.name}><img src="/logo/bowtie-brass.png" alt="" width={36} height={22} /><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}</figcaption></figure>)}
            </div>
          </div>
        </section>
        <BentoSection id="made" title="Garments made for our clients" line="Suits and jackets cut to measure and fitted at our clients' doors." photos={[PHOTO.suitBlue, PHOTO.jacketRed, PHOTO.jacketCheck, PHOTO.suitGrey, PHOTO.jacketCharcoal]} />
      </main>
    </>
  );
}

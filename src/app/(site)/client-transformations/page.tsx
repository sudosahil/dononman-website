import type { Metadata } from "next";
import { Closing, Nav, PageHero } from "@/components/kit";
import { Crumbs, Reviews } from "@/components/Parts";
import { GOOGLE_REVIEWS, PHOTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client stories and Google reviews",
  description: "What clients wrote on Google about home measurements, trials at home and on-time delivery.",
  alternates: { canonical: "/client-transformations/" },
  openGraph: { title: "Dononman client reviews", description: "Home measurements, trials at home and on-time delivery, in clients' words." },
};

export default function ClientStoriesPage() {
  return (
    <>
      <Nav current="/about-dononman/" />
      <main id="top">
        <PageHero title="Client Stories" line="Measured at home, tried on at home, delivered when promised: three Google reviews in our clients' words." photos={[PHOTO.redJacket, PHOTO.greySuit]} cta={{ href: GOOGLE_REVIEWS, label: "Read Them on Google" }} />
        <Crumbs trail={[["/about-dononman/", "About Us"], ["/client-transformations/", "Client Stories"]]} />
        {/* TODO(client): permission to show client photos and to quote the newer Google and LinkedIn reviews (question 9) */}
        <Reviews title="In Our Clients’ Words" />
        <Closing />
      </main>
    </>
  );
}

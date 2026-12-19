import type { Metadata } from "next";
import { HeroFull } from "@/components/HeroFull";
import { Nav } from "@/components/kit";
import { Reviews } from "@/components/Sections";
import { GOOGLE_REVIEWS, PHOTO } from "@/lib/site";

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
        <HeroFull compact title="Client Stories" line="Measured at home, tried on at home, delivered when promised, in our clients' words on Google." photos={[PHOTO.redJacket, PHOTO.greySuit]} cta={{ href: GOOGLE_REVIEWS, label: "Read Reviews on Google" }} />
                {/* TODO(client): verified Google rating and count, client photographs with permission, video testimonials,
            and client stories (name, occasion, garment, fabric, requirement, final photograph, feedback): question 9 */}
        <Reviews id="stories" />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { Hero, Nav } from "@/components/kit";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero title="This page does not exist" lead="The link may be from our old website. Start from the home page, or request a home fitting." photo={PHOTO.greenBlazer} secondary={{ href: "/", label: "See the home page" }} />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main id="top">
      <PageHead title="This page does not exist" lead="The link may be old. Go to the home page or request a home fitting." primaryHref="/book/" secondary={{ href: "/", label: "Home page" }} />
    </main>
  );
}

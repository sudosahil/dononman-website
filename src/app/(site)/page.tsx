import type { Metadata } from "next";
import { HomeView } from "@/components/demo/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/kit";
import { faqSchema } from "@/components/Parts";
import { FAQ_HOME } from "@/lib/faqs";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Nav />
      <JsonLd data={faqSchema(FAQ_HOME)} />
      <main id="top"><HomeView base="" /></main>
    </>
  );
}

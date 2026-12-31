import type { Metadata } from "next";
import { Closing, Nav, PageHead } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Answer } from "@/components/demo/DemoParts";
import { Crumbs, faqSchema } from "@/components/Parts";
import { FAQ_GROUPS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Home fittings, prices, fabric, delivery times and visits for international clients: answers from Dononman.",
  alternates: { canonical: "/faqs/" },
};

export default function FaqsPage() {
  return (
    <>
      <Nav />
      <JsonLd data={faqSchema(FAQ_GROUPS.flatMap((g) => g.items))} />
      <main id="top">
        <Crumbs trail={[["/faqs/", "FAQs"]]} />
        <PageHead title="Frequently Asked Questions" />
        {FAQ_GROUPS.map((g) => (
          <section className="band band--slim" key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
            <div className="wrap">
              <div className="head"><h2 id={`${g.id}-h`}>{g.title}</h2></div>
              <div className="qa">{[g.items.slice(0, Math.ceil(g.items.length / 2)), g.items.slice(Math.ceil(g.items.length / 2))].map((half, i) => <div key={i}>{half.map((f) => <details key={f.q}><summary>{f.q}</summary><Answer faq={f} /></details>)}</div>)}</div>
            </div>
          </section>
        ))}
        <Closing />
      </main>
    </>
  );
}

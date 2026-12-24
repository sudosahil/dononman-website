import type { Metadata } from "next";
import { Nav } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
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
        <section className="section page-head" aria-labelledby="page-h"><div className="wrap stack-4"><h1 id="page-h">Frequently asked questions</h1></div></section>
        {FAQ_GROUPS.map((g) => (
          <section className="section section--tight" key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
            <div className="wrap grid grid--top">
              <div className="span-5"><h2 id={`${g.id}-h`}>{g.title}</h2></div>
              <div className="faq span-6 start-7">{g.items.map((f) => <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

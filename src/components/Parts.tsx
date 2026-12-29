import { DemoFaqs, GarmentCard } from "./demo/DemoParts";
import { cardOf } from "./demo/cards";
import { JsonLd } from "./JsonLd";
import { GOOGLE_REVIEWS, REVIEWS, SITE_URL, STEPS } from "@/lib/site";
import type { Faq } from "@/lib/faqs";

// Sections shared by the pages of the site.

export function Crumbs({ trail }: { trail: [href: string, label: string][] }) {
  const all: [string, string][] = [["/", "Home"], ...trail];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${href}` })) }} />
      <nav className="crumbs" aria-label="Breadcrumb"><ol className="wrap">
        {all.map(([href, label], i) => <li key={href}>{i === all.length - 1 ? <span aria-current="page">{label}</span> : <a href={href}>{label}</a>}</li>)}
      </ol></nav>
    </>
  );
}

export function StepsBand({ title = "The Dononman Experience" }: { title?: string }) {
  return (
    <section className="band band--navy" id="steps" aria-labelledby="steps-h">
      <div className="wrap">
        <div className="head"><h2 id="steps-h">{title}</h2><a className="more" href="/how-it-works/">See How It Works</a></div>
        <ol className="four">{STEPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function Reviews({ title = "What Our Clients Say" }: { title?: string }) {
  return (
    <section className="band band--ivory band--slim" id="reviews" aria-labelledby="reviews-h">
      <div className="wrap">
        <div className="head"><h2 id="reviews-h">{title}</h2><a className="more" href={GOOGLE_REVIEWS}>Read Google Reviews</a></div>
        <ul className="says">{REVIEWS.map((r) => <li key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><p>{r.name}</p></li>)}</ul>
      </div>
    </section>
  );
}

export const faqSchema = (items: Faq[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });

export function Faqs({ items, title }: { items: Faq[]; title?: string }) {
  return <><JsonLd data={faqSchema(items)} /><DemoFaqs items={items} title={title} slim /></>;
}

export type Row = { name: string; line?: string; value?: string; href?: string; id?: string };
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="rows">
      {rows.map((r) => (
        <li key={r.name} id={r.id}>
          <span className="rows__name">{r.href ? <a href={r.href}>{r.name}</a> : r.name}{r.line ? <small>{r.line}</small> : null}</span>
          {r.value ? <span className="rows__value">{r.value}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export function RelatedGarments({ slugs, title = "Goes Well With" }: { slugs: string[]; title?: string }) {
  return (
    <section className="band" id="related" aria-labelledby="related-h">
      <div className="wrap">
        <div className="head"><h2 id="related-h">{title}</h2><a className="more" href="/tailoring/">View All Collections</a></div>
        <ul className="cards cards--three">{slugs.map((s) => <GarmentCard key={s} card={cardOf(s)} sizes="(max-width: 899px) 50vw, 33vw" />)}</ul>
      </div>
    </section>
  );
}

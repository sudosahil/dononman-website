import { JsonLd } from "./JsonLd";
import { CatalogueSection, type TileData } from "./Catalogue";
import { GOOGLE_REVIEWS, REVIEWS, SITE_URL, STEPS } from "@/lib/site";
import { garment } from "@/lib/garments";
import type { Faq } from "@/lib/faqs";

// Sections shared by the inner pages, in the site's existing styles.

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

export function StepsBand({ title = "The Dononman experience" }: { title?: string }) {
  return (
    <section className="section lux-navy lux-steps" id="steps" aria-labelledby="steps-h">
      <div className="wrap">
        <h2 id="steps-h">{title}</h2>
        <ol className="lux-steps__list">
          {STEPS.map((s, i) => <li key={s.title}><span className="lux-steps__n">{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function Reviews({ title = "What clients wrote on Google", more = true }: { title?: string; more?: boolean }) {
  return (
    <section className="section lux-reviews" id="reviews" aria-labelledby="reviews-h">
      <div className="wrap">
        <div className="lux-head lux-head--center"><h2 id="reviews-h">{title}</h2></div>
        <div className="lux-quotes">
          {REVIEWS.map((r) => <figure key={r.name}><blockquote>&ldquo;{r.quote}&rdquo;</blockquote><figcaption>{r.name}</figcaption></figure>)}
        </div>
        <p className="lux-center">{more ? <a className="link" href="/client-transformations/">Read client stories</a> : <a className="link" href={GOOGLE_REVIEWS}>Read the reviews on Google</a>}</p>
      </div>
    </section>
  );
}

export const faqSchema = (items: Faq[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });

export function Faqs({ items, title = "Common questions", line, all = true }: { items: Faq[]; title?: string; line?: string; all?: boolean }) {
  return (
    <section className="section" id="questions" aria-labelledby="questions-h">
      <JsonLd data={faqSchema(items)} />
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head"><h2 id="questions-h">{title}</h2>{line ? <p>{line}</p> : null}</div>
          {all ? <a className="link" href="/faqs/">See all questions</a> : null}
        </div>
        <div className="faq span-6 start-7">
          {items.map((f) => <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
        </div>
      </div>
    </section>
  );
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

export const garmentTile = (slug: string): TileData => {
  const g = garment(slug);
  return { title: g.name, href: `/tailoring/${g.slug}/`, cta: `See ${g.name.toLowerCase()}`, line: `Stitching from ${g.from}`, photos: [g.photo] };
};

export function RelatedGarments({ slugs, title = "Goes well with" }: { slugs: string[]; title?: string }) {
  return <CatalogueSection label={title} title={title} rows={[{ kind: "two", tiles: slugs.slice(0, 2).map(garmentTile) }]} />;
}

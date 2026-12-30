import { DemoFaqs, GarmentCard } from "./demo/DemoParts";
import { cardOf } from "./demo/cards";
import { JsonLd } from "./JsonLd";
import { Pic } from "./Pic";
import { GOOGLE_REVIEWS, REVIEWS, SITE_URL, STEPS, type Photo } from "@/lib/site";
import type { Post } from "@/lib/journal";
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

// Short points side by side: options, reasons, stages of the work.
export function Points({ id, title, items, more, ground = "ivory", children }: { id: string; title: string; items: readonly { name: string; line: string }[]; more?: [href: string, label: string]; ground?: "ivory" | "white"; children?: React.ReactNode }) {
  return (
    <section className={ground === "ivory" ? "band band--ivory band--slim" : "band band--slim"} id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="head"><h2 id={`${id}-h`}>{title}</h2>{more ? <a className="more" href={more[0]}>{more[1]}</a> : null}</div>
        {children}
        <ul className={items.length % 3 === 0 ? "points points--three" : "points"}>{items.map((o) => <li key={o.name}><h3>{o.name}</h3><p>{o.line}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function Gallery({ photos, title = "A Closer Look" }: { photos: Photo[]; title?: string }) {
  return (
    <section className="band band--slim" id="gallery" aria-labelledby="gallery-h">
      <div className="wrap">
        <div className="head"><h2 id="gallery-h">{title}</h2></div>
        <ul className="shots">{photos.map((p) => <li key={p.src}><Pic photo={p} sizes={p.w > p.h ? "(max-width: 899px) 90vw, 60vw" : "(max-width: 899px) 50vw, 33vw"} /></li>)}</ul>
      </div>
    </section>
  );
}

const LONG_LIST = 12;
const PostLinks = ({ posts }: { posts: Post[] }) => <ul className="links links--posts">{posts.map((p) => <li key={p.slug}><a href={`/${p.slug}/`}><strong>{p.title}</strong><b>{p.minutes} min</b></a></li>)}</ul>;

// A long list shows its first articles; the rest are in the page, folded.
export function PostList({ posts, title, id }: { posts: Post[]; title: string; id: string }) {
  return (
    <section className="band band--slim posts" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="head"><h2 id={`${id}-h`}>{title}</h2></div>
        <PostLinks posts={posts.slice(0, LONG_LIST)} />
        {posts.length > LONG_LIST ? <details><summary>Show {posts.length - LONG_LIST} More</summary><PostLinks posts={posts.slice(LONG_LIST)} /></details> : null}
      </div>
    </section>
  );
}

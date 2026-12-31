import { Pic } from "@/components/Pic";
import type { Faq } from "@/lib/faqs";
import { FABRIC_BRANDS, type Photo } from "@/lib/site";

export type CardData = { id?: string; name: string; line?: string; from: string; href: string; photo: Photo; options?: string };

export function GarmentCard({ card, sizes, level = 3 }: { card: CardData; sizes: string; level?: 3 | 4 }) {
  const H = `h${level}` as "h3" | "h4";
  return (
    <li className="card" id={card.id}>
      <a href={card.href}>
        <span className="card__photo"><Pic photo={card.photo} sizes={sizes} /></span>
        <H>{card.name}</H>
        {card.line ? <p>{card.line}</p> : null}
        {card.options ? <p className="card__options">Choose: {card.options}</p> : null}
        <p className="card__price">Stitching from {card.from}</p>
      </a>
    </li>
  );
}

// An answer; the words named in its link lead to that page.
export function Answer({ faq }: { faq: Faq }) {
  if (!faq.link) return <p>{faq.a}</p>;
  const { on, href } = faq.link;
  const at = faq.a.indexOf(on);
  if (at < 0) throw new Error(`"${on}" is not in the answer to: ${faq.q}`);
  return <p>{faq.a.slice(0, at)}<a className="textlink" href={href}>{on}</a>{faq.a.slice(at + on.length)}</p>;
}

// slim: two separate columns, so opening a question moves only the ones below it
export function DemoFaqs({ items, slim = false, title = "Frequently Asked Questions" }: { items: Faq[]; slim?: boolean; title?: string }) {
  const list = items.map((f) => <details key={f.q}><summary>{f.q}</summary><Answer faq={f} /></details>);
  const half = Math.ceil(list.length / 2);
  return (
    <section className={slim ? "band band--slim" : "band"} aria-labelledby="faq-h">
      <div className={slim ? "wrap" : "wrap split split--text"}>
        <div className={slim ? "head" : undefined}><h2 id="faq-h">{title}</h2><a className="more" href="/faqs/">View All FAQs</a></div>
        <div className="qa">{slim ? <><div>{list.slice(0, half)}</div><div>{list.slice(half)}</div></> : list}</div>
      </div>
    </section>
  );
}

// Each brand's name in its own lettering; a brand without a logo yet is set in the site's type.
export function FabricBrands({ title = "Premium Fabric Brands We Use" }: { title?: string | null }) {
  return (
    <div className="brands">
      {title ? <h3>{title}</h3> : null}
      <ul>
        {FABRIC_BRANDS.map(({ name, logo }) => (
          <li key={name}>{logo ? <img src={logo.src} alt={name} width={Math.round((logo.w / logo.h) * logo.show)} height={logo.show} loading="lazy" decoding="async" /> : <strong>{name}</strong>}</li>
        ))}
      </ul>
    </div>
  );
}

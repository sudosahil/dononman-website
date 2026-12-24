import { Pic } from "@/components/Pic";
import type { Faq } from "@/lib/faqs";
import type { Photo } from "@/lib/site";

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

export function DemoFaqs({ items }: { items: Faq[] }) {
  return (
    <section className="band" aria-labelledby="faq-h">
      <div className="wrap split split--text">
        <div><h2 id="faq-h">Common Questions</h2><a className="more" href="/faqs/">See All Questions</a></div>
        <div className="qa">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  );
}

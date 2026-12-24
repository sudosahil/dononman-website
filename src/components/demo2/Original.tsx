import { Pic } from "@/components/Pic";
import type { Photo } from "@/lib/site";

// Pieces of Sahil's own site (the main link), written for the demo's stylesheet: the edge-to-edge
// tiles and the wide banner. The hero is the main site's own component, HeroFull.

export type Tile = { id?: string; name: string; line: string; cta: string; href: string; photo: Photo };

export function Tiles({ items, wide = false }: { items: Tile[]; wide?: boolean }) {
  return (
    <ul className={wide ? "tiles tiles--wide" : "tiles"}>
      {items.map((t) => (
        <li key={t.name} id={t.id}><a href={t.href}>
          <Pic photo={t.photo} sizes={wide ? "100vw" : "(max-width: 699px) 100vw, 50vw"} />
          <span className="tiles__text"><strong>{t.name}</strong><span>{t.line}</span><span className="button button--white">{t.cta}</span></span>
        </a></li>
      ))}
    </ul>
  );
}

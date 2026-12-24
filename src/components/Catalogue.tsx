import { Uncover } from "./MotionParts";
import type { Photo } from "@/lib/site";

// Catalogue tiles after Boggi (Sahil's pick, 11 Dec 2026): photographs almost edge to edge with thin gaps, a large
// title and a solid white button on each. Two big tiles, a row of four, or one wide banner.
export type TileData = { title: string; href: string; cta: string; photos: Photo[]; line?: string; id?: string; align?: "left" };

export function CatalogueRow({ tiles, kind }: { tiles: TileData[]; kind: "two" | "four" | "wide" }) {
  return (
    <div className={`catrow catrow--${kind}`}>
      {tiles.map((t, i) => (
        <Uncover key={t.title} className={`ctile${t.align ? " ctile--left" : ""}`} delay={i * 0.08} id={t.id}>
          <a className="ctile__link" href={t.href}>
            <span className={`ctile__media${t.photos.length > 1 ? " ctile__media--strip" : ""}`}>
              {t.photos.map((ph) => (
                <img key={ph.src} src={ph.src} alt={t.photos.length > 1 ? "" : ph.alt} width={ph.w} height={ph.h} loading="lazy" decoding="async" style={{ objectPosition: ph.pos ?? "50% 30%" }} />
              ))}
            </span>
            <span className="ctile__shade" aria-hidden="true" />
            <span className="ctile__text">
              <span className="ctile__title">{t.title}</span>
              {t.line ? <span className="ctile__line">{t.line}</span> : null}
              <span className="ctile__btn">{t.cta}</span>
            </span>
          </a>
        </Uncover>
      ))}
    </div>
  );
}

// A catalogue block with a short heading over it, for inner pages.
export function CatalogueSection({ label, title, rows }: { label: string; title?: string; rows: { kind: "two" | "four" | "wide"; tiles: TileData[] }[] }) {
  return (
    <section className="catsec catsec--head" aria-label={label}>
      {title ? <div className="wrap catsec__head"><h2>{title}</h2></div> : null}
      {rows.map((r, i) => <CatalogueRow key={i} kind={r.kind} tiles={r.tiles} />)}
    </section>
  );
}

// Garments without a photograph of their own: a quiet list of names, a line and a price, so the page needs no
// more pictures than it has good ones. Each row can carry an anchor id for links from the nav.
export type GarmentRow = { name: string; line: string; price?: string; href: string; id?: string };

export function GarmentList({ title, rows, note, id = "garments" }: { title: string; rows: GarmentRow[]; note?: string; id?: string }) {
  return (
    <section className="section garments" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 id={`${id}-h`} className="garments__title">{title}</h2>
        <ul className="garments__list">
          {rows.map((r) => (
            <li key={r.name} id={r.id}>
              <a href={r.href}>
                <span className="garments__name">{r.name}</span>
                <span className="garments__line">{r.line}</span>
                <span className="garments__price">{r.price ?? <span aria-hidden="true">&rarr;</span>}</span>
              </a>
            </li>
          ))}
        </ul>
        {note ? <p className="garments__note">{note}</p> : null}
      </div>
    </section>
  );
}

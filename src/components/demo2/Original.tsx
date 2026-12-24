import { Pic } from "@/components/Pic";
import { PHOTO, type Photo } from "@/lib/site";

// Pieces of Sahil's own site (the main link), written for the demo's stylesheet: the photograph hero,
// the edge-to-edge tiles, the wide banner and the teal steps band.

export function Hero({ title, line, action, second }: { title: string; line: string; action: string; second: { href: string; label: string } }) {
  return (
    <section className="hfull" aria-labelledby="hero-h">
      <Pic photo={PHOTO.hero} sizes="(max-width: 899px) 180vw, 100vw" priority />
      <div className="wrap"><div className="hfull__text">
        <h1 id="hero-h">{title}</h1>
        <p>{line}</p>
        <div className="actions"><a className="button button--white" href={action}>Request a Home Fitting</a><a className="more" href={second.href}>{second.label}</a></div>
      </div></div>
    </section>
  );
}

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

export function Steps({ title, steps }: { title: string; steps: { title: string; line: string }[] }) {
  return (
    <section className="tealband" aria-labelledby="steps-h">
      <div className="wrap"><h2 id="steps-h">{title}</h2><ol>{steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.line}</p></li>)}</ol></div>
    </section>
  );
}

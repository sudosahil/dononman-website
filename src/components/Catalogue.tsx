// A list of links in two columns: garments with their price, occasions or cities.
export type GarmentRow = { name: string; line: string; price?: string; href: string };

export function GarmentList({ title, rows, note, id = "garments" }: { title: string; rows: GarmentRow[]; note?: string; id?: string }) {
  return (
    <section className="band" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="head"><h2 id={`${id}-h`}>{title}</h2></div>
        <ul className="links">
          {rows.map((r) => <li key={r.name}><a href={r.href}><strong>{r.name}</strong><span>{r.line}</span>{r.price ? <b>{r.price}</b> : null}</a></li>)}
        </ul>
        {note ? <p className="note">{note}</p> : null}
      </div>
    </section>
  );
}

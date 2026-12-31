// The page parts of the site, in the design of the client's demo (src/app/(demo)/demo/demo.css); what only the inner
// pages need is in inner.css.
import { DemoHeader } from "./demo/DemoHeader";
import { Pic } from "./Pic";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP, type Photo } from "@/lib/site";

const FITTING = { href: "/book/", label: "Request a Home Fitting" };
type LinkTo = { href: string; label: string };

export function Nav({ current }: { current?: string }) {
  return <DemoHeader base="" current={current} />;
}

// The hero of an inner page: the words on ivory, one photograph or two beside them, edge to edge.
export function PageHero({ title, line, photos, cta = FITTING, second }: { title: string; line: string; photos: Photo[]; cta?: LinkTo; second?: LinkTo }) {
  return (
    <section className="hero hero--split" aria-labelledby="hero-h">
      <div className="hero__media">
        {photos.map((p, i) => <Pic key={p.src} photo={p} priority={i === 0} lazy={false} sizes={p.w > p.h ? "(max-width: 899px) 150vw, 80vw" : `(max-width: 899px) ${100 / photos.length}vw, ${50 / photos.length}vw`} />)}
      </div>
      <div className="wrap hero__words">
        <h1 id="hero-h">{title}</h1>
        <p>{line}</p>
        <div className="actions">
          <a className="button" href={cta.href}>{cta.label}</a>
          {second ? <a className="button button--line" href={second.href}>{second.label}</a> : null}
        </div>
      </div>
    </section>
  );
}

// The top of a page without a photograph.
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return <section className="band band--ivory pagehead" aria-labelledby="page-h"><div className="wrap"><h1 id="page-h">{title}</h1>{children}</div></section>;
}

// Words beside one photograph; on ivory the photograph stands on the left.
export function SplitSection({ id, title, children, photo, ground }: { id: string; title: string; children: React.ReactNode; photo: Photo; ground?: "surface" }) {
  return (
    <section className={ground ? "band band--ivory" : "band"} id={id} aria-labelledby={`${id}-h`}>
      <div className={ground ? "wrap split split--left" : "wrap split"}>
        <div><h2 id={`${id}-h`}>{title}</h2>{children}</div>
        <figure className="photo photo--wide"><Pic photo={photo} sizes={photo.w > photo.h ? "(max-width: 899px) 180vw, 90vw" : "(max-width: 899px) 100vw, 50vw"} /></figure>
      </div>
    </section>
  );
}

// The last band before the footer, on pages without the booking form.
export function Closing({ title = "Personal Tailoring, at Your Door" }: { title?: string }) {
  return (
    <section className="band band--ivory closing" aria-labelledby="close-h">
      <div className="wrap">
        <h2 id="close-h">{title}</h2>
        <p>Meet our master tailor and choose fabrics and styles at your convenience. The ₹700 home visit fee is adjusted against your final invoice.</p>
        <a className="button" href={FITTING.href}>{FITTING.label}</a>
        <p>Prefer to speak with us? Call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or message us on <a href={WHATSAPP}>WhatsApp</a>.</p>
      </div>
    </section>
  );
}

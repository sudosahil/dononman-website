// Page parts in the taste-skill kit's markup (assets/starter.html, sections-library.md). The kit's
// system.css, motion and layout files style them; KitScripts runs system.js, motion.js and layout.js.
import { Pic } from "./Pic";
import {
  ADDRESS_LINE, COLLECTION, EMAIL, FABRIC_NOTE, HOURS, MAIN_ACTION, MAPS_WORKSHOP, NAV, PHONE_DISPLAY, PHONE_TEL, PHOTO, SISTER_SITES,
  SOCIALS, VISIT_CHARGE, WHATSAPP, type Photo,
} from "@/lib/site";

export function MArrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

// The approved logo (team feedback, 19 Dec 2026): navy wordmark in the header, the white logo with its tagline on
// the navy footer. TODO(client): vector (SVG) logo files (question 10); these are high-resolution PNGs.
function Logo({ full }: { full?: boolean }) {
  return full ? (
    <a className="nav__logo logo-img" href="/" aria-label="Dononman, home">
      <img src="/logo/dononman-logo-white.png" alt="Dononman. You deserve a better you." width={900} height={210} loading="lazy" />
    </a>
  ) : (
    <a className="nav__logo logo-img" href="/" aria-label="Dononman, home">
      <img src="/logo/dononman-wordmark.png" alt="Dononman" width={640} height={89} />
    </a>
  );
}

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// nav-mega: one word (Tailoring) opens a panel of link columns and one picture card
export function Nav({ current }: { current?: string }) {
  const [tailoring, ...rest] = NAV;
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={tailoring.href} aria-current={current === tailoring.href ? "page" : undefined}>{tailoring.label} <Chev /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Suits and jackets</p>
                  {COLLECTION.filter((g) => ["two-piece-suits", "three-piece-suits", "tuxedos", "blazers"].includes(g.id)).map((g) => (
                    <a key={g.id} href={`/tailoring/#${g.id}`}>{g.name}<span>{g.from}</span></a>
                  ))}
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Shirts, trousers and occasionwear</p>
                  {COLLECTION.filter((g) => ["formal-shirts", "trousers", "waistcoats", "nehru-jackets", "jodhpuri-suits"].includes(g.id)).map((g) => (
                    <a key={g.id} href={`/tailoring/#${g.id}`}>{g.name}<span>{g.from}</span></a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="/tailoring/#blazers">
                  <div className="panel"><img className="frame__img" src="/photos/tile-green-blazer-400.webp" alt={PHOTO.greenBlazer.alt} loading="lazy" /></div>
                  <span className="t-card">Blazer stitching from ₹6,500</span>
                  <span className="t-small muted">{FABRIC_NOTE}</span>
                </a>
              </div>
            </div>
          </div>
          {rest.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={item.href} aria-current={current === item.href ? "page" : undefined}>{item.label}</a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/book/">{MAIN_ACTION}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

// The footer (team feedback, 19 Dec 2026, section 17): navy, the white logo, gold hairlines, four link columns,
// then every way to reach us.
export function Footer() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Premium tailoring, brought to your doorstep</h2>
            <p>{VISIT_CHARGE}</p>
          </div>
          <a className="btn btn--primary btn--xl" href="/book/">{MAIN_ACTION}<MArrow /></a>
        </div>
        <div className="closing__links">
          <div className="foot">
            <div className="foot__brand">
              <Logo full />
              <ul className="foot__contact">
                <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
                <li><a href={WHATSAPP}>WhatsApp {PHONE_DISPLAY}</a></li>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={MAPS_WORKSHOP}>{ADDRESS_LINE}</a></li>
                <li>Visits {HOURS}</li>
              </ul>
              <ul className="foot__social">{SOCIALS.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
            </div>
            <div className="footer__col"><h3>Our Collection</h3><ul>
              <li><a href="/tailoring/#two-piece-suits">Suits</a></li><li><a href="/tailoring/#tuxedos">Tuxedos</a></li>
              <li><a href="/tailoring/#blazers">Blazers</a></li><li><a href="/tailoring/#formal-shirts">Shirts</a></li>
              <li><a href="/tailoring/#trousers">Trousers</a></li><li><a href="/tailoring/#waistcoats">Waistcoats</a></li></ul></div>
            <div className="footer__col"><h3>Company</h3><ul>
              <li><a href="/about-dononman/">About Us</a></li><li><a href="/fabrics-craft/">Our Craftsmanship</a></li>
              <li><a href="/client-stories/">Client Stories</a></li><li><a href="/how-it-works/">How It Works</a></li>
              <li><a href="/#locations">Service Locations</a></li></ul></div>
            <div className="footer__col"><h3>Customer Support</h3><ul>
              <li><a href="/book/#contact-h">Contact Us</a></li><li><a href="/#faq">FAQs</a></li>
              <li><a href="/pricing/">Pricing</a></li><li><a href="/privacy-return-policy/">Privacy Policy</a></li>
              <li><a href="/terms-and-conditions/">Terms &amp; Conditions</a></li><li><a href="/privacy-return-policy/#returns">Returns &amp; Alterations</a></li></ul></div>
            <div className="footer__col"><h3>Our Brands</h3><ul>
              {SISTER_SITES.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Dononman</span>
            {/* TODO(client): confirm this credit for the restyled photographs */}<span className="credits">Some photographs are created or restyled with AI.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// The dealt hero (split): words on span-5, the photograph on span-6 start-7, one float card
export function Hero({
  title, lead, photo, primary = { href: "/book/", label: MAIN_ACTION }, secondary, float, id = "hero-h",
}: {
  title: string;
  lead: string;
  photo: Photo;
  primary?: { href: string; label: string } | null;
  secondary?: { href: string; label: string };
  float?: { row: [string, string]; title: string };
  id?: string;
}) {
  return (
    <section className="hero hero--split" data-enter aria-labelledby={id}>
      <div className="wrap"><div className="hero-text grid hero__grid">
        <div className="hero__text span-5">
          <h1 id={id}>{title}</h1>
          <p className="hero__lead">{lead}</p>
          {primary || secondary ? (
            <div className="btn-row">
              {primary ? <a className="btn btn--primary" href={primary.href}>{primary.label}<MArrow /></a> : null}
              {secondary ? <a className="btn btn--secondary" href={secondary.href}>{secondary.label}</a> : null}
            </div>
          ) : null}
        </div>
        <div className="hero__media span-6 start-7">
          <Pic photo={photo} priority sizes={photo.w > photo.h ? "(max-width: 1023px) 180vw, 85vw" : "(max-width: 1023px) 100vw, 45vw"} />
          {float ? (
            <div className="ly-float">
              <div className="ly-float__row"><span>{float.row[0]}</span><span>{float.row[1]}</span></div>
              <div className="ly-float__title">{float.title}</div>
            </div>
          ) : null}
        </div>
      </div></div>
    </section>
  );
}

// A split section: the h2 and its words on the left, one photograph on span-6 start-7
export function SplitSection({
  id, title, muted, children, photo, ground, h, frame = "square",
}: {
  id: string; title: string; muted?: string; children: React.ReactNode; photo: Photo; ground?: "surface"; h?: 1 | 2; frame?: "square" | "fill";
}) {
  return (
    <section className={`section${ground ? " ground-surface" : ""}`} id={id} aria-labelledby={`${id}-h`} style={h === 2 ? ({ "--h": 2 } as React.CSSProperties) : undefined}>
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head"><h2 id={`${id}-h`}>{title}{muted ? <> <span className="muted">{muted}</span></> : null}</h2></div>
          {children}
        </div>
        <div className={`frame frame--photo frame--${frame} span-6 start-7`}>
          <Pic className="frame__img" photo={photo} />
        </div>
      </div>
    </section>
  );
}

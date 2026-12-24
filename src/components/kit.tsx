// Page parts in the taste-skill kit's markup (assets/starter.html, sections-library.md). The kit's
// system.css, motion and layout files style them; KitScripts runs system.js, motion.js and layout.js.
import { Pic } from "./Pic";
import {
  EMAIL, HOURS, MAIN_ACTION, MAPS_WORKSHOP, NAV, PHONE_DISPLAY, PHONE_TEL, PHOTO, SISTER_SITES, SOCIALS, STREET_ADDRESS, VISIT_CHARGE, WHATSAPP, type Photo,
} from "@/lib/site";
import { PLACES } from "@/lib/locations";

export function MArrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo({ full }: { full?: boolean }) {
  return full ? (
    <a className="nav__logo logo-img" href="/" aria-label="Dononman, home">
      <img src="/logo/dononman-logo.png" alt="Dononman. You deserve a better you." width={900} height={210} loading="lazy" />
    </a>
  ) : (
    <a className="nav__logo logo-img" href="/" aria-label="Dononman, home">
      <img className="logo-ink" src="/logo/dononman-wordmark-black.png" alt="Dononman" width={640} height={89} />
      <img className="logo-ivory" src="/logo/dononman-wordmark-ivory.png" alt="" width={640} height={89} />
    </a>
  );
}

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

type MenuLink = [href: string, label: string];
const COLLECTION_MENU: { title: string; links: MenuLink[] }[] = [
  { title: "Suits", links: [["/tailoring/suits/#two-piece", "Two-piece suits"], ["/tailoring/suits/#three-piece", "Three-piece suits"], ["/occasions/business-suits/", "Business suits"], ["/occasions/wedding-suits/", "Wedding suits"]] },
  { title: "Western wear", links: [["/tailoring/tuxedos/", "Tuxedos"], ["/tailoring/blazers/", "Blazers"], ["/tailoring/blazers/#sport-jackets", "Sport jackets"], ["/tailoring/shirts/", "Formal shirts"], ["/tailoring/trousers/", "Trousers"], ["/tailoring/waistcoats/", "Waistcoats"]] },
  { title: "Indian occasionwear", links: [["/tailoring/jodhpuri-suits/", "Jodhpuri suits"], ["/tailoring/nehru-jackets/", "Nehru jackets"]] },
  { title: "Explore", links: [["/tailoring/", "View all collections"], ["/fabrics-craft/", "Explore fabrics"], ["/pricing/", "View pricing"], ["/book/", "Request a home fitting"]] },
];
const OCCASIONS_MENU: MenuLink[] = [["/occasions/business-suits/", "Business and corporate"], ["/occasions/wedding-suits/", "Weddings"], ["/tailoring/tuxedos/", "Evening and black tie"], ["/tailoring/blazers/", "Smart casual"]];
const ABOUT_MENU: MenuLink[] = [["/about-dononman/", "About Dononman"], ["/about-dononman/#workshop", "Our workshop"], ["/client-transformations/", "Client stories"], ["/sustainability/", "Sustainability"], ["/get-in-touch/", "Contact us"]];

// A short menu under one word of the nav, as wide as its links.
function DropMenu({ links }: { links: MenuLink[] }) {
  return <div className="nav__menu nav__menu--drop"><div className="wrap menu-col">{links.map(([href, label]) => <a key={label} href={href}>{label}</a>)}</div></div>;
}

function CollectionMenu() {
  return (
    <div className="nav__menu">
      <div className="wrap grid">
        {COLLECTION_MENU.map((c) => (
          <div className="menu-col span-2" key={c.title}>
            <p className="t-label">{c.title}</p>
            {c.links.map(([href, label]) => <a key={label} href={href}>{label}</a>)}
          </div>
        ))}
        <a className="menu-card span-3 start-10" href="/tailoring/blazers/">
          <div className="panel"><img className="frame__img" src="/photos/tile-green-blazer-400.webp" alt={PHOTO.greenBlazer.alt} loading="lazy" /></div>
          <span className="t-card">Blazers from ₹6,500</span>
          <span className="t-small muted">Stitching charge, fabric extra</span>
        </a>
      </div>
    </div>
  );
}

const MENUS: Record<string, React.ReactNode> = { "Our collection": <CollectionMenu />, Occasions: <DropMenu links={OCCASIONS_MENU} />, "About us": <DropMenu links={ABOUT_MENU} /> };

// nav-mega: Our collection opens a panel of link columns; Occasions and About us open a short list (plan, section 4)
export function Nav({ current }: { current?: string }) {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {NAV.map((item) => (
            <div className={`nav__item${item.label === "Our collection" ? "" : " nav__item--drop"}`} key={item.href}>
              <a className="nav__link" href={item.href} aria-current={current === item.href ? "page" : undefined}>{item.label}{MENUS[item.label] ? <> <Chev /></> : null}</a>
              {MENUS[item.label] ?? null}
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

// The footer's four columns (plan, section 20)
const FOOTER: { title: string; links: MenuLink[] }[] = [
  { title: "Our collection", links: [["/tailoring/suits/", "Suits"], ["/tailoring/tuxedos/", "Tuxedos"], ["/tailoring/blazers/", "Blazers"], ["/tailoring/shirts/", "Shirts"], ["/tailoring/trousers/", "Trousers"], ["/tailoring/waistcoats/", "Waistcoats"], ["/tailoring/jodhpuri-suits/", "Jodhpuri suits"], ["/tailoring/nehru-jackets/", "Nehru jackets"]] },
  { title: "Experience", links: [["/how-it-works/", "How it works"], ["/fabrics-craft/", "Fabrics & craft"], ["/international-clients/", "International clients"], ["/locations/", "Service locations"], ["/book/", "Home fitting"]] },
  { title: "Company", links: [["/about-dononman/", "About us"], ["/about-dononman/#workshop", "Our workshop"], ["/client-transformations/", "Client stories"], ["/sustainability/", "Sustainability"]] },
  { title: "Support", links: [["/get-in-touch/", "Contact us"], ["/faqs/", "FAQs"], ["/pricing/", "Pricing"], ["/privacy-return-policy/", "Privacy and returns"], ["/terms-and-conditions/", "Terms and conditions"], ["/cancellation-refund-policy/", "Cancellation policy"], ["/sitemap/", "Sitemap"]] },
];

// footer.closing: close-type (row 1) and footer-columns (row 2)
export function Footer() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Personal tailoring, at your door</h2>
            <p>Meet our master tailor and choose fabrics and styles at your convenience. {VISIT_CHARGE}</p>
          </div>
          <a className="btn btn--primary btn--xl" href="/book/">{MAIN_ACTION}<MArrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo full />
              <ul className="footer__contact">
                <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
                <li><a href={WHATSAPP}>WhatsApp</a></li>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={MAPS_WORKSHOP}>Workshop: {STREET_ADDRESS}, Mumbai 400015</a></li>
                <li>Visits {HOURS}</li>
              </ul>
            </div>
            {FOOTER.map((c) => (
              <div className="span-2 footer__col" key={c.title}><h3>{c.title}</h3><ul>{c.links.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></div>
            ))}
          </div>
          <div className="footer__lists">
            <p><span>We visit</span>{PLACES.map((p) => <a key={p.slug} href={`/locations/${p.slug}/`}>{p.name}</a>)}</p>
            <p><span>Our group</span>{SISTER_SITES.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
            <p><span>Follow us</span>{SOCIALS.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Dononman</span>
            {/* TODO(client): confirm this credit for the restyled and generated photographs */}<span className="credits">Some photographs are created or restyled with AI.</span>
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

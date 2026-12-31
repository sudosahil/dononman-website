import { EMAIL, FULL_ADDRESS, HOURS, MAPS_WORKSHOP, PHONE_DISPLAY, PHONE_TEL, SISTER_SITES, SOCIALS, WHATSAPP } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import { Social } from "./Social";
import { Year } from "./Year";
import { fittingOf, placeOf, type DemoBase, type DemoLink } from "./menu";

const columns = (base: DemoBase): { title: string; links: DemoLink[] }[] => [
  { title: "Our Collection", links: [[placeOf(base, "suits"), "Suits"], [placeOf(base, "tuxedos"), "Tuxedos"], [placeOf(base, "blazers"), "Blazers"], [placeOf(base, "shirts"), "Formal Shirts"], [placeOf(base, "trousers"), "Trousers"], [placeOf(base, "waistcoats"), "Waistcoats"], [placeOf(base, "indian-occasionwear"), "Indian Occasionwear"]] },
  { title: "Experience", links: [["/how-it-works/", "How It Works"], ["/fabrics-craft/", "Fabrics & Craft"], ["/international-clients/", "International Clients"], ["/locations/", "Service Locations"], [fittingOf(base), "Request a Home Fitting"]] },
  { title: "Company", links: [["/about-dononman/", "About Us"], ["/our-workshop/", "Our Workshop"], ["/client-transformations/", "Client Stories"], ["/sustainability/", "Sustainability"], ["/blog/", "Journal"]] },
  { title: "Support", links: [["/get-in-touch/", "Contact Us"], ["/faqs/", "FAQs"], ["/pricing/", "Pricing"], ["/privacy-return-policy/", "Privacy Policy"], ["/terms-and-conditions/", "Terms & Conditions"], ["/cancellation-refund-policy/", "Cancellation Policy"], ["/sitemap/", "Sitemap"]] },
];

const PHONE_ICON = "M5 3.5h3.6l1.7 4.4-2.2 1.6a12 12 0 0 0 6.400 6.400l1.6-2.200 4.400 1.700V19a1.500 1.500 0 0 1-1.500 1.500A15.500 15.500 0 0 1 3.500 5 1.500 1.500 0 0 1 5 3.500Z";
const MAIL_ICON = "M3.500 5.500h17v13h-17zM3.500 6.500l8.500 6.500 8.500-6.500";
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

export function DemoFooter({ base = "/demo" }: { base?: DemoBase }) {
  const client = base !== "/demo2";
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__main">
          <div className="foot__brand">
            <img src="/logo/dononman-logo-white.png" alt="Dononman. You deserve a better you." width={900} height={210} loading="lazy" />
            {client ? (
              <>
                <div className="foot__office">
                  <h2>Office Address</h2>
                  <p>{FULL_ADDRESS}</p>
                  <a href={MAPS_WORKSHOP}>Get Directions</a>
                </div>
                <div className="foot__cities"><h2>Cities We Serve</h2><p>{PLACES.map((p) => <a key={p.slug} href={`/locations/${p.slug}/`}>{p.name}</a>)}</p></div>
              </>
            ) : null}
            <ul>
              <li><a className="foot__contact" href={PHONE_TEL}><Icon d={PHONE_ICON} />{PHONE_DISPLAY}</a></li>
              {client ? null : <li><a href={WHATSAPP}>WhatsApp</a></li>}
              <li><a className="foot__contact" href={`mailto:${EMAIL}`}><Icon d={MAIL_ICON} />{EMAIL}</a></li>
              {client ? null : <li><a href={MAPS_WORKSHOP}>Workshop: {FULL_ADDRESS}</a></li>}
              <li>Appointments available {HOURS}</li>
            </ul>
            {client ? <Social /> : null}
          </div>
          {columns(base).map((c) => <nav key={c.title} aria-label={c.title}><h2>{c.title}</h2><ul>{c.links.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>)}
        </div>
        <div className="foot__lists">
          {!client ? <p><span>We visit</span>{PLACES.map((p) => <a key={p.slug} href={`/locations/${p.slug}/`}>{p.name}</a>)}</p> : null}
          <p><span>Our Group</span>{SISTER_SITES.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
          {client ? null : <p><span>Follow us</span>{SOCIALS.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>}
        </div>
        <p className="foot__legal"><span>&copy; <Year built={new Date().getFullYear()} /> Dononman. All rights reserved.</span>{!client ? <span>Some photographs are created or restyled with AI.</span> : null}</p>
      </div>
    </footer>
  );
}

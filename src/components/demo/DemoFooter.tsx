import { EMAIL, HOURS, MAPS_WORKSHOP, PHONE_DISPLAY, PHONE_TEL, SISTER_SITES, SOCIALS, STREET_ADDRESS, WHATSAPP } from "@/lib/site";
import { PLACES } from "@/lib/locations";
import { Social } from "./Social";
import type { DemoBase, DemoLink } from "./menu";

const columns = (base: DemoBase, C = `${base}/tailoring/`): { title: string; links: DemoLink[] }[] => [
  { title: "Our Collection", links: [[`${C}#suits`, "Suits"], [`${C}#tuxedos`, "Tuxedos"], [`${C}#blazers`, "Blazers"], [`${C}#shirts`, "Shirts"], [`${C}#trousers`, "Trousers"], [`${C}#waistcoats`, "Waistcoats"], [`${C}#indian-occasionwear`, "Indian Occasionwear"]] },
  { title: "Experience", links: [["/how-it-works/", "How It Works"], ["/fabrics-craft/", "Fabrics & Craft"], ["/international-clients/", "International Clients"], ["/locations/", "Service Locations"], [`${base}/home/#fitting`, "Home Fitting"]] },
  { title: "Company", links: [["/about-dononman/", "About Us"], ["/about-dononman/#workshop", "Our Workshop"], ["/client-transformations/", "Client Stories"], ["/sustainability/", "Sustainability"]] },
  { title: "Support", links: [["/get-in-touch/", "Contact Us"], ["/faqs/", "FAQs"], ["/pricing/", "Pricing"], ["/privacy-return-policy/", "Privacy Policy"], ["/terms-and-conditions/", "Terms & Conditions"], ["/cancellation-refund-policy/", "Cancellation Policy"], ["/sitemap/", "Sitemap"]] },
];

export function DemoFooter({ base = "/demo" }: { base?: DemoBase }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__main">
          <div className="foot__brand">
            <img src="/logo/dononman-logo-white.png" alt="Dononman. You deserve a better you." width={900} height={210} loading="lazy" />
            <ul>
              <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
              <li><a href={WHATSAPP}>WhatsApp</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={MAPS_WORKSHOP}>Workshop: {STREET_ADDRESS}, Mumbai 400015</a></li>
              <li>Visits {HOURS}</li>
            </ul>
            {base === "/demo" ? <Social /> : null}
          </div>
          {columns(base).map((c) => <nav key={c.title} aria-label={c.title}><h2>{c.title}</h2><ul>{c.links.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>)}
        </div>
        <div className="foot__lists">
          {base === "/demo2" ? <p><span>We visit</span>{PLACES.map((p) => <a key={p.slug} href={`/locations/${p.slug}/`}>{p.name}</a>)}</p> : null}
          <p><span>Our group</span>{SISTER_SITES.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
          <p><span>Follow us</span>{SOCIALS.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
        </div>
        <p className="foot__legal"><span>&copy; 2026 Dononman</span>{base === "/demo2" ? <span>Some photographs are created or restyled with AI.</span> : null}</p>
      </div>
    </footer>
  );
}

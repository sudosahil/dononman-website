import { Arrow } from "./Arrow";
import { ADDRESS_LINE, AREAS, EMAIL, MAIN_ACTION, NAV, PHONE_DISPLAY, PHONE_TEL, SISTER_SITES, VISIT_CHARGE, WHATSAPP } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="contact" className="closing">
      <div className="wrap">
        <div className="closing__call">
        <div className="split">
          <h2 className="h1">A fitting at your door</h2>
          <div className="stack">
            <p className="lede">{VISIT_CHARGE}</p>
            <a className="btn btn--bone" href="/book/">{MAIN_ACTION}<Arrow /></a>
          </div>
        </div>
        <div className="footer__cols">
          <div className="footer__col">
            <h3>Dononman</h3>
            <p>Custom suit tailoring at your door in {AREAS}.</p>
            <p>{ADDRESS_LINE}</p>
          </div>
          <nav className="footer__col" aria-label="Pages">
            <h3>Pages</h3>
            {NAV.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer__col">
            <h3>Contact</h3>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <a href={WHATSAPP}>WhatsApp</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="footer__col">
            <h3>Also from Dononman</h3>
            {SISTER_SITES.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}
            <a href="/privacy-return-policy/">Privacy and returns</a>
            <a href="/terms-and-conditions/">Terms and conditions</a>
          </div>
        </div>
        </div>
        {/* TODO(client): consent for a "Website by Sahil Undale" credit (question 13) */}
        <p className="footer__legal">© 2026 Dononman. Photography: Dononman and Pexels.</p>
      </div>
    </footer>
  );
}

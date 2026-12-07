import { Arrow } from "./Arrow";
import { MAIN_ACTION, PHONE_DISPLAY, PHONE_TEL, VISIT_CHARGE, WHATSAPP } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="contact">
      <section className="closing on-ink" aria-labelledby="closing-h">
        <div className="wrap g12 closing__grid">
          <h2 id="closing-h" className="h-xxl closing__title">A fitting at your door</h2>
          <div className="closing__side">
            <p className="lede">{VISIT_CHARGE}</p>
            <a className="btn btn--brass" href="/book/">{MAIN_ACTION}<Arrow /></a>
          </div>
        </div>
      </section>
      <div className="footer">
        <div className="wrap g12 footer__cols">
          <div className="footer__brand">
            <span className="logo" role="img" aria-label="Dononman" />
            <p>Custom suit tailoring in Mumbai, Thane and Navi Mumbai.</p>
          </div>
          <nav className="footer__col" aria-label="Pages">
            <h2>Pages</h2>
            <a href="/tailoring/">Tailoring</a>
            <a href="/how-it-works/">How it works</a>
            <a href="/fabrics-craft/">Fabrics &amp; craft</a>
            <a href="/pricing/">Pricing</a>
            <a href="/client-stories/">Client stories</a>
          </nav>
          <div className="footer__col">
            <h2>Contact</h2>
            <a href="/book/">Request a home fitting</a>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <a href={WHATSAPP}>WhatsApp</a>
          </div>
        </div>
        <div className="wrap footer__legal">© 2026 Dononman. Photography: Pexels (stand-in images).</div>
      </div>
    </footer>
  );
}

import { Pic } from "@/components/Pic";
import { DemoFaqs, GarmentCard, type CardData } from "@/components/demo/DemoParts";
import { fittingOf, type DemoBase } from "@/components/demo/menu";
import { FAQ_FABRIC } from "@/lib/faqs";
import { garment } from "@/lib/garments";
import { PHOTO } from "@/lib/site";

const card = (id: string, name: string, slug: string, over: Partial<CardData> = {}): CardData => {
  const g = garment(slug);
  return { id, name, line: g.line, from: g.from, href: `/tailoring/${slug}/`, photo: g.photo, options: g.options.map((o) => o.name).join(", ").toLowerCase(), ...over };
};

const GROUPS: { id: string; name: string; line: string; cards: CardData[]; kind: "two" | "three" }[] = [
  { id: "suits", name: "Suits", line: "For work, weddings and travel.", kind: "two", cards: [
    card("two-piece-suits", "Two-Piece Suits", "two-piece-suits", { line: "Jacket and trousers, cut from one cloth.", photo: PHOTO.collSuit }),
    card("three-piece-suits", "Three-Piece Suits", "three-piece-suits", { line: "With a matching waistcoat, for formal days.", from: "₹9,999", photo: PHOTO.collThreePiece }),
  ] },
  { id: "western-wear", name: "Western Wear", line: "Jackets, shirts and trousers that work together.", kind: "three", cards: [
    card("tuxedos", "Tuxedos", "tuxedos", { line: "Two-piece and three-piece, for evenings.", photo: PHOTO.collTuxedo }),
    card("blazers", "Blazers", "blazers", { line: "To wear with trousers or denim.", photo: PHOTO.collBlazer }),
    card("sport-jackets", "Sport Jackets", "sport-jackets", { line: "Tweed, wool and colour.", photo: PHOTO.collSportJacket }),
    card("shirts", "Formal Shirts", "shirts", { photo: PHOTO.collShirt }), card("trousers", "Trousers", "trousers", { photo: PHOTO.collTrousers }), card("waistcoats", "Waistcoats", "waistcoats", { photo: PHOTO.collWaistcoat }),
  ] },
  { id: "indian-occasionwear", name: "Indian Occasionwear", line: "Closed collars for weddings and ceremonies.", kind: "two", cards: [
    card("jodhpuri-suits", "Jodhpuri Suits", "jodhpuri-suits", { line: "Jodhpuri and Prince suits for formal days.", photo: PHOTO.collJodhpuri }),
    card("nehru-jackets", "Nehru Jackets", "nehru-jackets", { photo: PHOTO.collNehru }),
  ] },
];
const TIERS = [
  ["Classic", "Made to your measurements in our workshop.", "₹6,500"],
  ["High-End", "The higher tier for blazers, suits and tuxedos.", "₹9,500"],
  ["Semi-bespoke", "Half canvas through the chest and lapel.", "₹16,000"],
  ["Full bespoke", "Handmade, with a full canvas.", "₹35,000"],
];

// The collection page, on the site itself (base "") and on the client's demo. `children` stand under the hero.
export function CollectionView({ base, children }: { base: DemoBase; children?: React.ReactNode }) {
  return (
    <>
      <section className="hero hero--inner" aria-labelledby="hero-h">
        <img className="hero__photo" src={PHOTO.hero.src} srcSet="/photos/hero-blue-suit-800.webp 800w, /photos/hero-blue-suit-1200.webp 1200w, /photos/hero-blue-suit.webp 2400w" sizes="(max-width: 899px) 180vw, 100vw" alt={PHOTO.hero.alt} width={2400} height={1350} fetchPriority="high" />
        <div className="wrap hero__words">
          <h1 id="hero-h">Our Collection</h1>
          <p>Every garment is measured at your home, hotel or office and made in our own workshop.</p>
          <div className="actions"><a className="button" href={fittingOf(base)}>Request a Home Fitting</a><a className="button button--line" href="/pricing/">View Pricing</a></div>
        </div>
      </section>

      {children}
      <nav className="jump" aria-label="Collections"><ul className="wrap">{GROUPS.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.name}</a></li>)}<li><a href="#construction">Construction</a></li></ul></nav>

      {GROUPS.map((g, i) => (
        <section className={`band${i === 1 ? " band--ivory" : ""}`} id={g.id} key={g.id} aria-labelledby={`${g.id}-h`}>
          <div className="wrap">
            <div className="head"><h2 id={`${g.id}-h`}>{g.name}</h2><p>{g.line}</p></div>
            <ul className={`cards cards--${g.kind}`}>{g.cards.map((c) => <GarmentCard key={c.id} card={c} sizes={g.kind === "two" ? "(max-width: 899px) 100vw, 50vw" : "(max-width: 899px) 50vw, 33vw"} />)}</ul>
          </div>
        </section>
      ))}

      <section className="band band--navy" id="construction" aria-labelledby="construction-h">
        <div className="wrap split">
          <figure className="photo photo--wide"><Pic photo={PHOTO.canvasChest} sizes="(max-width: 899px) 100vw, 50vw" /></figure>
          <div>
            <h2 id="construction-h">Four Ways a Jacket Is Built</h2>
            <table className="prices">
              <caption>Blazer stitching charges, GST included. Fabric is extra and depends on your selection.</caption>
              <tbody>{TIERS.map(([n, l, p]) => <tr key={n}><th scope="row">{n}<small>{l}</small></th><td>{p}</td></tr>)}</tbody>
            </table>
            <a className="more" href="/fabrics-craft/">Explore Fabrics &amp; Craft</a>
          </div>
        </div>
      </section>

      <DemoFaqs items={FAQ_FABRIC} slim />

      <section className="band band--ivory closing" aria-labelledby="close-h">
        <div className="wrap"><h2 id="close-h">See the Fabrics at Your Door</h2><p>Our master tailor brings samples, takes your measurements and agrees every detail with you.</p><a className="button" href={fittingOf(base)}>Request a Home Fitting</a></div>
      </section>
    </>
  );
}

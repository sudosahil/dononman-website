import type { Metadata } from "next";
import { Pic } from "@/components/Pic";
import { DemoFaqs } from "@/components/demo/DemoParts";
import { INDIAN, SUITS, WESTERN } from "@/components/demo2/items";
import { IndexList, Rail, type Item } from "@/components/demo2/Pickers";
import { FAQ_FABRIC } from "@/lib/faqs";
import { PHOTO } from "@/lib/site";

export const metadata: Metadata = { title: "Design demo 2: our collection | Dononman" };

const INDEX = [...SUITS, ...WESTERN, ...INDIAN].map((g) => ({ ...g, href: `#${g.id}` }));
const TIERS = [
  ["Classic", "Made to your measurements in our workshop.", "₹6,500"],
  ["High-end", "The higher tier for blazers, suits and tuxedos.", "₹9,500"],
  ["Semi-bespoke", "Half canvas through the chest and lapel.", "₹16,000"],
  ["Full bespoke", "Handmade, with a full canvas.", "₹35,000"],
];

// Sahil's edge-to-edge tiles: the name on the photograph, a white button under it.
function Tiles({ items }: { items: Item[] }) {
  return (
    <ul className="tiles">
      {items.map((g) => (
        <li key={g.name} id={g.id}><a href={g.href}>
          <Pic photo={g.photo} sizes="(max-width: 699px) 100vw, 50vw" />
          <span className="tiles__text"><strong>{g.name}</strong><span>Stitching from {g.from}</span><span className="button button--white">See {g.name}</span></span>
        </a></li>
      ))}
    </ul>
  );
}

export default function Demo2Tailoring() {
  return (
    <>
      <section className="indexhero" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="indexhero__head"><h1 id="hero-h">Our Collection</h1><p>Measured at your home, hotel or office, and made in our own workshop. Prices are for stitching, fabric is extra.</p></div>
          <IndexList items={INDEX} />
        </div>
      </section>

      <section className="band band--flush" id="suits" aria-labelledby="suits-h">
        <div className="wrap head"><h2 id="suits-h">Suits</h2><p>For work, weddings and travel.</p></div>
        <Tiles items={SUITS} />
      </section>

      <section className="band band--ivory" id="western-wear" aria-labelledby="western-h">
        <div className="wrap head"><h2 id="western-h">Western Wear</h2></div>
        <Rail items={WESTERN} label="Western wear" />
      </section>

      <section className="band band--flush" id="indian-occasionwear" aria-labelledby="indian-h">
        <div className="wrap head"><h2 id="indian-h">Indian Occasionwear</h2><p>Closed collars for weddings and ceremonies.</p></div>
        <Tiles items={INDIAN} />
      </section>

      <section className="band band--navy" id="construction" aria-labelledby="construction-h">
        <div className="wrap">
          <div className="head"><h2 id="construction-h">Four Ways a Jacket Is Built</h2><a className="more" href="/fabrics-craft/">Explore Fabrics &amp; Craft</a></div>
          <ol className="tiers">{TIERS.map(([n, l, p]) => <li key={n}><h3>{n}</h3><p>{l}</p><strong>{p}</strong></li>)}</ol>
          <p className="tiers__note">Blazer stitching charges, GST included. Fabric is extra.</p>
        </div>
      </section>

      <DemoFaqs items={FAQ_FABRIC} />

      <section className="travel closing2 closing" aria-labelledby="close-h">
        <Pic photo={PHOTO.samples} sizes="100vw" />
        <div className="wrap"><div>
          <h2 id="close-h">See the Fabrics at Your Door</h2>
          <p>Our master tailor brings samples, takes your measurements and agrees every detail with you.</p>
          <a className="button button--white" href="/demo2/home/#fitting">Request a Home Fitting</a>
        </div></div>
      </section>
    </>
  );
}

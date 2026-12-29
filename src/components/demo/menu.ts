export type DemoLink = readonly [href: string, label: string];

// The mega menu of the plan (section 4.2). On the site itself (base "") garments open their own page; on the two demos they
// open their place on the demo's collection page, and pages the demos do not redraw open on the site.
export type DemoBase = "" | "/demo" | "/demo2";

const SITE_PLACES: Record<string, string> = {
  "two-piece-suits": "/tailoring/suits/#two-piece", "three-piece-suits": "/tailoring/suits/#three-piece",
  "sport-jackets": "/tailoring/blazers/#sport-jackets", "indian-occasionwear": "/tailoring/#indian-occasionwear",
};
export const placeOf = (base: DemoBase, id: string) => (base ? `${base}/tailoring/#${id}` : SITE_PLACES[id] ?? `/tailoring/${id}/`);
export const homeOf = (base: DemoBase) => (base ? `${base}/home/` : "/");
export const fittingOf = (base: DemoBase) => (base ? `${base}/home/#fitting` : "/book/");

export const collection = (base: DemoBase): { title: string; links: DemoLink[] }[] => {
  const at = (id: string) => placeOf(base, id);
  return [
    { title: "Suits", links: [[at("two-piece-suits"), "Two-Piece Suits"], [at("three-piece-suits"), "Three-Piece Suits"], ["/occasions/business-suits/", "Business Suits"], ["/occasions/wedding-suits/", "Wedding Suits"]] },
    { title: "Western Wear", links: [[at("tuxedos"), "Tuxedos"], [at("blazers"), "Blazers"], [at("sport-jackets"), "Sport Jackets"], [at("shirts"), "Formal Shirts"], [at("trousers"), "Trousers"], [at("waistcoats"), "Waistcoats"]] },
    { title: "Indian Occasionwear", links: [[at("jodhpuri-suits"), "Jodhpuri Suits"], [at("nehru-jackets"), "Nehru Jackets"]] },
    { title: "Explore", links: [[`${base}/tailoring/`, "View All Collections"], ["/fabrics-craft/", "Explore Fabrics"], ["/pricing/", "View Pricing"], [fittingOf(base), "Request a Home Fitting"]] },
  ];
};
export const occasions = (base: DemoBase): DemoLink[] => [["/occasions/business-suits/", "Business & Corporate"], ["/occasions/wedding-suits/", "Weddings"], [placeOf(base, "tuxedos"), "Evening & Black Tie"], [placeOf(base, "blazers"), "Smart Casual"]];
export const ABOUT: DemoLink[] = [["/about-dononman/", "About Dononman"], ["/about-dononman/#workshop", "Our Workshop"], ["/client-transformations/", "Client Stories"], ["/sustainability/", "Sustainability"], ["/get-in-touch/", "Contact Us"]];

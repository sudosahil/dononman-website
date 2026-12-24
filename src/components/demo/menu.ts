export type DemoLink = readonly [href: string, label: string];
const C = "/demo/tailoring/";

// The mega menu of the plan (section 4.2). Garments open their place on the demo's collection page; pages that the demo
// does not redraw open on the live site.
export const COLLECTION: { title: string; links: DemoLink[] }[] = [
  { title: "Suits", links: [[`${C}#two-piece-suits`, "Two-Piece Suits"], [`${C}#three-piece-suits`, "Three-Piece Suits"], ["/occasions/business-suits/", "Business Suits"], ["/occasions/wedding-suits/", "Wedding Suits"]] },
  { title: "Western Wear", links: [[`${C}#tuxedos`, "Tuxedos"], [`${C}#blazers`, "Blazers"], [`${C}#sport-jackets`, "Sport Jackets"], [`${C}#shirts`, "Formal Shirts"], [`${C}#trousers`, "Trousers"], [`${C}#waistcoats`, "Waistcoats"]] },
  { title: "Indian Occasionwear", links: [[`${C}#jodhpuri-suits`, "Jodhpuri Suits"], [`${C}#nehru-jackets`, "Nehru Jackets"]] },
  { title: "Explore", links: [[C, "View All Collections"], ["/fabrics-craft/", "Explore Fabrics"], ["/pricing/", "View Pricing"], ["/demo/home/#fitting", "Request a Home Fitting"]] },
];
export const OCCASIONS: DemoLink[] = [["/occasions/business-suits/", "Business & Corporate"], ["/occasions/wedding-suits/", "Weddings"], [`${C}#tuxedos`, "Evening & Black Tie"], [`${C}#blazers`, "Smart Casual"]];
export const ABOUT: DemoLink[] = [["/about-dononman/", "About Dononman"], ["/about-dononman/#workshop", "Our Workshop"], ["/client-transformations/", "Client Stories"], ["/sustainability/", "Sustainability"], ["/get-in-touch/", "Contact Us"]];

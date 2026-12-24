import type { CSSProperties } from "react";

export const SITE_URL = "https://dononman.com";
export const SITE_NAME = "Dononman";
export const MAIN_ACTION = "Request a home fitting";
export const VISIT_CHARGE = "A ₹700 master-visit charge is adjusted against your final invoice.";
export const PHONE_DISPLAY = "+91 88791 21121";
export const PHONE_TEL = "tel:+918879121121";
export const WHATSAPP_NUMBER = "918879121121"; // TODO(client): confirm the WhatsApp business number to use (question 12)
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}`;
export const EMAIL = "info@dononman.com";
// The workshop address, from Dononman's own contact page (dononman.com/get-in-touch, read 14 Dec 2026). By Sahil's
// instruction (14 Dec 2026) the city is named only here and in the schema, never in the page copy.
export const STREET_ADDRESS = "116, V. J. Doshi Building, Gala No. 1, Tokersey Jivraj Road, Sewri";
export const ADDRESS_LINE = `Workshop: ${STREET_ADDRESS}, Mumbai 400015`;
export const GOOGLE_REVIEWS = "https://www.google.com/search?q=Dononman+men%27s+tailor+reviews";

export const SISTER_SITES = [
  { href: "https://dononmaninternational.com", label: "Dononman International" },
  { href: "https://alterdry.com", label: "Alterdry" },
  { href: "https://uniformweavers.com", label: "Uniform Weavers" },
] as const;

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

// The path as the exported site serves it: "/pricing/", also when a file server shows "/pricing/index.html".
export function sitePath(pathname: string): string {
  const clean = pathname.replace(/index\.html$/, "");
  return clean.endsWith("/") ? clean : `${clean}/`;
}

// Every photo has smaller copies next to it: name-400.webp, name-800.webp, name-1200.webp (only those narrower than the original).
export type Photo = { src: string; alt: string; w: number; h: number; pos?: string; standIn?: boolean; restyled?: boolean };

// Dononman's own garments, restyled with Nano Banana (Gemini) from the client's phone photographs on 13 Dec 2026:
// the garment is kept; the setting, light and models are generated. Models' faces show (client's wish, 13 Dec 2026);
// they are generated people, never a real client.
// Prompts and sources: updates/nano-banana-prompts.md. TODO(client): Dononman to approve these restyled photographs.
export const PHOTO = {
  hero: { src: "/photos/hero-blue-suit.webp", alt: "A man in a royal blue two-piece suit by Dononman and a white shirt, standing by a tall window", w: 2400, h: 1350, pos: "72% 30%", restyled: true },
  greySuit: { src: "/photos/tile-grey-suit.webp", alt: "A man in a light grey two-piece suit by Dononman, a pale blue shirt and brown suede loafers", w: 1500, h: 2000, pos: "50% 12%", restyled: true },
  greenBlazer: { src: "/photos/tile-green-blazer.webp", alt: "A man in a bottle-green chalk-stripe blazer by Dononman over a cream knit polo", w: 1500, h: 2000, pos: "50% 12%", restyled: true },
  redJacket: { src: "/photos/tile-red-jacket.webp", alt: "A man in a rust red wool sport jacket by Dononman, a white shirt and charcoal trousers", w: 1500, h: 2000, pos: "50% 12%", restyled: true },
  // A real photograph of the tailor at work, from dononman.com (15 Dec 2026): cropped and slightly warmed, nothing generated.
  measureShoulder: { src: "/photos/measuring-shoulder.webp", alt: "Dononman's tailor measures across a client's shoulders at home", w: 1100, h: 1200, pos: "50% 20%" },
  // Real stills from Dononman's own footage (Drive folders, 16 Dec 2026): cropped and slightly warmed, nothing generated.
  fittingWide: { src: "/photos/fitting-lapel-wide.webp", alt: "Dononman's tailor looks down at the basted lapel of a grey-green suit as he checks it on a client at home, a tape measure hanging from the cloth", w: 2400, h: 1401, pos: "62% 38%" },
  fitting: { src: "/photos/fitting-lapel.webp", alt: "Dononman's tailor checks the lapel of a grey-green suit at its trial fitting, the white basting thread still in the cloth", w: 1600, h: 1600, pos: "45% 20%" },
  measureCollar: { src: "/photos/measuring-collar.webp", alt: "A tailor's hands hold a tape measure around the collar of a client's white shirt", w: 1600, h: 1600, pos: "30% 40%" },
  samples: { src: "/photos/fabric-samples.webp", alt: "A client and a Dononman consultant go through a book of fabric samples at the client's home", w: 2400, h: 1173, pos: "75% 50%" },
  stitching: { src: "/photos/stitching.webp", alt: "A tailor guides grey cloth under the needle of a sewing machine", w: 960, h: 1080, pos: "50% 0%" },
  craft: { src: "/photos/craft-lining.webp", alt: "A navy tweed jacket laid open on a cutting table to show its lining and the Dononman label, beside shears, chalk and a tape measure", w: 2400, h: 1350, pos: "60% 50%", restyled: true },
} satisfies Record<string, Photo>;


export const TAILORING = [
  { key: "suit", name: "Suits", line: "Two-piece and three-piece suits made to your measurements.", from: "from ₹8,000" },
  { key: "blazer", name: "Blazers", line: "Classic and high-end blazers, half-canvas or full-canvas on request.", from: "from ₹6,500" },
  { key: "jacket", name: "Sport jackets", line: "Tweed, wool and colour, cut like a blazer.", from: "from ₹6,500" },
  { key: "waistcoat", name: "Waistcoats", line: "Waistcoats and Nehru jackets.", from: "from ₹4,000" },
  { key: "shirt", name: "Shirts", line: "Cut to your measurements from your own fabric or ours.", from: "from ₹1,250" },
] as const;

export const STEPS = [
  { title: "Send a request by form, call or WhatsApp", text: "Send your name, area and what you need by form, call or WhatsApp. We confirm a day and a time." },
  { title: "Choose the fabric and be measured at home", text: "The tailor comes to your home, hotel or office with fabric samples, takes your measurements and agrees the design with you." },
  { title: "Cut and stitched in our workshop", text: "Your garment is cut and stitched in our workshop. Standard orders take 7 to 10 days; express takes 3 days for select garments." }, // TODO(client): express days, garments, charge (question 2)
  { title: "Fitting and delivery at your door", text: "We bring the finished garment to your door on the agreed date. If the fit needs adjusting, the alterations are free." },
] as const;

export const CONSTRUCTION = [
  { name: "Classic", line: "Made to your measurements in our workshop.", price: "₹6,500" },
  { name: "High-end", line: "The higher tier for blazers, suits and tuxedos.", price: "₹9,500" },
  { name: "Semi-bespoke", line: "Half-canvas: a canvas layer through the chest and lapel keeps the jacket in shape.", price: "₹16,000" },
  { name: "Full bespoke", line: "Handmade with a full canvas. The highest tier we make.", price: "₹35,000" },
] as const;

// A null means the rate card shows a dash. TODO(client): confirm what a dash means (question 3).
export const RATES: ReadonlyArray<readonly [string, string | null, string]> = [
  ["Shirt", "₹1,250", "₹1,850"],
  ["Trousers", "₹1,500", "₹2,500"],
  ["Waistcoat or Nehru jacket", "₹4,000", "₹6,000"],
  ["Blazer", "₹6,500", "₹9,500"],
  ["Two-piece suit", "₹8,000", "₹12,000"],
  ["Three-piece suit", "₹9,999", "₹14,000"],
  ["Jodhpuri or Prince suit", "₹9,000", "₹15,000"],
  ["Two-piece tuxedo", null, "₹9,999"],
  ["Three-piece tuxedo", null, "₹18,000"],
];

export const REVIEWS = [
  { quote: "The experts came home for measurements and did all the trials at home too.", name: "Rithin Rathnakar" },
  { quote: "They also have a good selection of premium fabric for bespoke tailoring.", name: "Tushar Chaudhari" },
  { quote: "Trials were arranged on time and the final delivery was exactly as promised.", name: "Akshay Ranalkar" },
] as const;

export const FAQ = [
  { q: "Where do you come for a fitting?", a: "To your home, hotel or office. Tell us the address when you book, and we confirm the visit." }, // TODO(client): service area no longer named on the page (Sahil, 14 Dec 2026); confirm visits outside it are refused politely
  { q: "Do I need to visit a store?", a: "No. We have no store. Fabric selection, measurements and delivery all happen at your door." },
  { q: "Can I use my own fabric for an order?", a: "Yes. Bring your own, or choose from our collection during the visit." },
  { q: "How long does an order take?", a: "Standard orders take 7 to 10 days. Express takes 3 days for select garments, depending on the fabric and the design." },
  { q: "What if the order does not fit?", a: "We make alterations free of charge." },
  { q: "How do I pay for an order?", a: "By cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance." }, // TODO(client): payment methods for foreign clients (question 5)
] as const;

export const NAV = [
  { href: "/tailoring/", label: "Tailoring" },
  { href: "/how-it-works/", label: "Process" },
  { href: "/fabrics-craft/", label: "Fabrics" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/client-stories/", label: "Reviews" },
  { href: "/about-dononman/", label: "About" },
] as const;

// Facts still to come from Dononman (report, open questions). Each is used only when it is filled in;
// until then the site shows nothing in its place, never a guess.
export const PENDING = {
  openingHours: null as string | null,      // question 7
  replyTime: null as string | null,         // question 6, e.g. "We reply within two hours, 10:00 to 20:00"
  foreignPayment: null as string | null,    // question 5
  expressDetails: null as string | null,    // question 2
  founderStory: null as string | null,      // question 8
  team: [] as { name: string; role: string; photo: string }[], // question 8, portraits with permission
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? null,
};

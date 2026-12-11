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
export const ADDRESS_LINE = "Sewri, Mumbai 400015"; // TODO(client): full street address for the schema and footer
export const AREAS = "Mumbai, Thane and Navi Mumbai"; // TODO(client): is Pune a service area? (question 1)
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
export type Photo = { src: string; alt: string; w: number; h: number; pos?: string; standIn?: boolean };

// Dononman's own photographs (see images/manifest.md)
export const PHOTO = {
  heroBlazer: { src: "/photos/blazer-green-pinstripe-front.webp", alt: "A bottle-green pinstriped wool blazer on a tailor's mannequin, seen from the front", w: 899, h: 1599, pos: "50% 30%" },
  blazerAngle: { src: "/photos/blazer-green-pinstripe-angle.webp", alt: "The same green pinstriped blazer turned to show the notch lapel and flap pockets", w: 899, h: 1599, pos: "50% 30%" },
  blazerSide: { src: "/photos/blazer-green-pinstripe-side.webp", alt: "The green pinstriped blazer seen from the side, showing the sleeve buttons", w: 899, h: 1599, pos: "50% 35%" },
  blazerBeige: { src: "/photos/blazer-beige-front.webp", alt: "A beige textured blazer on a mannequin", w: 1200, h: 1600, pos: "50% 35%" },
  tweedOpen: { src: "/photos/blazer-navy-tweed-lining-open.webp", alt: "A navy herringbone tweed jacket opened to show its lining and inside pocket", w: 899, h: 1599, pos: "50% 40%" },
  tweedLabel: { src: "/photos/blazer-navy-tweed-lining-label.webp", alt: "The inside of a navy tweed jacket with a Dononman label in the lining", w: 899, h: 1599, pos: "50% 55%" },
  liningLabel: { src: "/photos/lining-label-closeup.webp", alt: "A gold paisley jacket lining with the Dononman label", w: 1200, h: 1600, pos: "50% 45%" },
  suitBlue: { src: "/photos/suit-blue.webp", alt: "A royal blue two-piece suit made by Dononman, worn at a fitting in a hotel room", w: 576, h: 960, pos: "50% 30%" },
  suitBlueSide: { src: "/photos/suit-blue-side.webp", alt: "The blue suit from the side, showing the line of the jacket and trousers", w: 624, h: 1088, pos: "50% 30%" },
  suitNavyFit: { src: "/photos/suit-navy-fit.webp", alt: "A navy suit at its trial fitting, the jacket basted with white thread", w: 624, h: 1088, pos: "50% 25%" },
  suitGrey: { src: "/photos/suit-grey-light.webp", alt: "A light grey two-piece suit worn at a fitting", w: 624, h: 960, pos: "50% 30%" },
  jacketCheck: { src: "/photos/jacket-check.webp", alt: "A grey and rust check sport jacket at a fitting", w: 816, h: 720, pos: "50% 30%" },
  jacketRed: { src: "/photos/jacket-red.webp", alt: "A rust red wool jacket over a white shirt", w: 720, h: 768, pos: "50% 30%" },
  jacketLinenFit: { src: "/photos/jacket-linen-fit.webp", alt: "A blue linen jacket at its trial fitting, chalk marks and basting still on it", w: 767, h: 848, pos: "50% 30%" },
  jacketCharcoal: { src: "/photos/jacket-charcoal.webp", alt: "A charcoal tweed blazer with a red pocket square over a patterned shirt", w: 675, h: 768, pos: "50% 35%" },
  waistcoatNavy: { src: "/photos/waistcoat-navy.webp", alt: "A navy pinstripe waistcoat at its trial fitting", w: 750, h: 976, pos: "50% 30%" },
  shirtWhite: { src: "/photos/shirt-white.webp", alt: "A white made-to-measure shirt worn with navy trousers", w: 888, h: 1088, pos: "50% 30%" },
  shirtBack: { src: "/photos/shirt-back.webp", alt: "The back of a white made-to-measure shirt, checked for fit", w: 1020, h: 1312, pos: "50% 30%" },
  measureTape: { src: "/photos/measure-tape.webp", alt: "A Dononman tailor with a tape measure beside a client in a basted jacket", w: 750, h: 1088, pos: "50% 30%" },
  swatchTable: { src: "/photos/swatch-table.webp", alt: "Fabric swatch books and samples laid out on a table at a home fitting", w: 832, h: 600, pos: "50% 50%" },
} satisfies Record<string, Photo>;


export const TAILORING = [
  { key: "suit", name: "Suits", line: "Two-piece and three-piece suits made to your measurements.", from: "from ₹8,000", photo: PHOTO.suitGrey },
  { key: "blazer", name: "Blazers", line: "Classic and high-end blazers, half-canvas or full-canvas on request.", from: "from ₹6,500", photo: PHOTO.blazerAngle },
  { key: "jacket", name: "Sport jackets", line: "Tweed, wool and colour, cut like a blazer.", from: "from ₹6,500", photo: PHOTO.jacketCharcoal },
  { key: "waistcoat", name: "Waistcoats", line: "Waistcoats and Nehru jackets.", from: "from ₹4,000", photo: PHOTO.waistcoatNavy },
  { key: "shirt", name: "Shirts", line: "Cut to your measurements from your own fabric or ours.", from: "from ₹1,250", photo: PHOTO.shirtWhite },
] as const;

export const STEPS = [
  { title: "Send a request by form, call or WhatsApp", text: "Send your name, area and what you need by form, call or WhatsApp. We confirm a day and a time." },
  { title: "Choose the fabric and be measured at home", text: "The tailor comes to your home or office with fabric samples, takes your measurements and agrees the design with you." },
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
  { q: "Which cities get delivery and fittings?", a: "Mumbai, Thane and Navi Mumbai." },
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
  streetAddress: null as string | null,     // question 7: printed with Sewri, Mumbai 400015 once given
  replyTime: null as string | null,         // question 6, e.g. "We reply within two hours, 10:00 to 20:00"
  foreignPayment: null as string | null,    // question 5
  expressDetails: null as string | null,    // question 2
  founderStory: null as string | null,      // question 8
  team: [] as { name: string; role: string; photo: string }[], // question 8, portraits with permission
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? null,
};

import type { CSSProperties } from "react";

export const MAIN_ACTION = "Request a home fitting";
export const VISIT_CHARGE = "A ₹700 master-visit charge is adjusted against your final invoice.";
export const PHONE_DISPLAY = "88791 21121";
export const PHONE_TEL = "tel:+918879121121";
export const WHATSAPP = "https://wa.me/918879121121";

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

// The path as the exported site serves it: "/pricing/", also when a file server shows "/pricing/index.html".
export function sitePath(pathname: string): string {
  const clean = pathname.replace(/index\.html$/, "");
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export const TAILORING = [
  { key: "suit", name: "Suits", line: "Two-piece and three-piece suits made to your measurements.", from: "from ₹8,000", src: "/stock/cat-suit.jpg", alt: "A man in a blue two-piece suit and tie against a grey wall", pos: "50% 50%" },
  { key: "tuxedo", name: "Tuxedos", line: "Two-piece and three-piece tuxedos for evenings and weddings.", from: "from ₹9,999", src: "/stock/cat-tux.jpg", alt: "A man in a black tuxedo and bow tie, hand on his lapel", pos: "50% 50%" },
  { key: "blazer", name: "Blazers", line: "Classic and high-end blazers, with half-canvas or full-canvas construction on request.", from: "from ₹6,500", src: "/stock/cat-blazer.jpg", alt: "A man in a grey blazer over a blue shirt, hand in his pocket", pos: "50% 50%" },
  { key: "shirt", name: "Shirts", line: "Cut to your measurements from your own fabric or ours.", from: "from ₹1,250", src: "/stock/cat-shirt.jpg", alt: "A man in a crisp white dress shirt, looking to the side", pos: "50% 50%" },
  { key: "occasion", name: "Indian occasionwear", line: "Jodhpuri and Prince suits, and Nehru jackets.", from: "from ₹4,000", src: "/stock/cat-occ.jpg", alt: "A man in a navy Jodhpuri suit with gold buttons and a red pocket square", pos: "50% 50%" },
] as const;

export const STEP_PICS = [
  { src: "/stock/7147552.jpg", alt: "Fabric swatches and paper samples on a wooden table", pos: "50% 40%" },
  { src: "/stock/6766286.jpg", alt: "A tailor measuring a client's sleeve with a tape", pos: "50% 40%" },
  { src: "/stock/33078826.jpg", alt: "A tailor at work on navy cloth in a workshop", pos: "50% 50%" },
  { src: "/stock/6765658.jpg", alt: "A tailor checking the fit of a waistcoat on a client", pos: "50% 40%" },
] as const;

export const STEPS = [
  { title: "Request a home fitting", text: "Send your name, area and what you need by form, call or WhatsApp. We confirm a day and a time." },
  { title: "Choose fabric and be measured", text: "The tailor comes to your home or office with fabric samples, takes your measurements and agrees the design with you." },
  { title: "We make it in our workshop", text: "Your garment is cut and stitched in our workshop. Standard orders take 7 to 10 days; express takes 3 days for select garments." },
  { title: "Fitting and delivery", text: "We bring the finished garment to your door on the agreed date. If the fit needs adjusting, the alterations are free." },
] as const;

export const CONSTRUCTION = [
  { name: "Classic", line: "Made to your measurements in our workshop.", price: "₹6,500" },
  { name: "High-end", line: "The higher tier for blazers, suits and tuxedos.", price: "₹9,500" },
  { name: "Semi-bespoke", line: "Half-canvas: a canvas layer through the chest and lapel keeps the jacket in shape.", price: "₹16,000" },
  { name: "Full bespoke", line: "Handmade with a full canvas. The highest tier we make.", price: "₹35,000" },
] as const;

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
  { q: "How do I pay for an order?", a: "By cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance." },
] as const;

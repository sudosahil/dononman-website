import type { CSSProperties } from "react";

export const SITE_URL = "https://dononman.com";
export const SITE_NAME = "Dononman";
export const MAIN_ACTION = "Request a Home Fitting";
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
// Dononman's Google Business Profile, as the old site's review widget links it (read 19 Dec 2026).
export const GOOGLE_REVIEWS = "https://maps.google.com/?cid=14794294592362078263";
export const MAPS_WORKSHOP = "https://maps.app.goo.gl/jJwdHhK3Tp4ScXT86";
// From dononman.com's footer and contact page (19 Dec 2026). TODO(client): LinkedIn, if active.
export const SOCIALS = [
  { href: "https://www.instagram.com/donon_man/", label: "Instagram" },
  { href: "https://www.facebook.com/Dononmanmenstailoratdoorstep/", label: "Facebook" },
] as const;
// The visit hours on dononman.com/get-in-touch and its terms page (19 Dec 2026). TODO(client): confirm.
export const HOURS = "10 AM to 9 PM, 7 days a week";
export const FABRIC_NOTE = "Fabric charges are additional and depend on your selection.";
// Team feedback (19 Dec 2026, section 14): subject to operational confirmation. TODO(client): confirm Pune.
export const LOCATIONS = [
  { name: "Mumbai", line: "Home, hotel and office visits across the city" },
  { name: "Navi Mumbai", line: "Home and office visits" },
  { name: "Thane", line: "Home and office visits" },
  { name: "Pune", line: "Visits by appointment" },
] as const;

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
export type Photo = { src: string; alt: string; w: number; h: number; pos?: string; standIn?: boolean; restyled?: boolean; generated?: boolean };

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
  // Generated with Nano Banana (Gemini) on 19 Dec 2026 for the team's feedback (sections 5 and 6): campaign pictures
  // of generic models, not Dononman's own garments. Prompts: updates/nano-banana-prompts.md.
  // TODO(client): approve these, or replace them with photographs of Dononman's own garments.
  heroCampaign: { src: "/photos/hero-campaign.webp", alt: "Three men in a stone hall: one in a black tuxedo, one in a navy two-piece suit, one in an ivory Jodhpuri suit", w: 2400, h: 1350, pos: "72% 45%", generated: true },
  heroCampaignTall: { src: "/photos/hero-campaign-tall.webp", alt: "Three men in a stone hall: one in a black tuxedo, one in a navy two-piece suit, one in an ivory Jodhpuri suit", w: 1440, h: 1802, pos: "50% 60%", generated: true },
  threePiece: { src: "/photos/tile-three-piece.webp", alt: "A man in a charcoal three-piece suit, the jacket open over the matching waistcoat, with a burgundy tie", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  tuxedo: { src: "/photos/tile-tuxedo.webp", alt: "A man in a black peak-lapel tuxedo with a white dress shirt and a black bow tie", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  trousers: { src: "/photos/tile-trousers.webp", alt: "A man in grey flannel tailored trousers with a sharp crease, a light blue shirt and brown suede loafers", w: 1500, h: 2000, pos: "50% 30%", generated: true },
  waistcoat: { src: "/photos/tile-waistcoat.webp", alt: "A man in a navy five-button waistcoat over a white shirt and grey tie, with matching trousers", w: 1500, h: 2000, pos: "50% 15%", generated: true },
  nehru: { src: "/photos/tile-nehru.webp", alt: "A man in a bottle-green Nehru jacket over an ivory kurta and churidar", w: 1500, h: 2000, pos: "50% 15%", generated: true },
  jodhpuri: { src: "/photos/tile-jodhpuri.webp", alt: "A man in a midnight navy Jodhpuri bandhgala suit with a closed mandarin collar", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  craft: { src: "/photos/craft-lining.webp", alt: "A navy tweed jacket laid open on a cutting table to show its lining and the Dononman label, beside shears, chalk and a tape measure", w: 2400, h: 1350, pos: "60% 50%", restyled: true },
} satisfies Record<string, Photo>;


// The collection (team feedback, 19 Dec 2026, section 6). Prices are Classic stitching charges from the rate card;
// a garment without a photograph of its own shows a type card until Dononman sends one (TODO(client)).
export type Garment = { id: string; name: string; line: string; from: string; photo?: Photo };
export const COLLECTION: Garment[] = [
  { id: "two-piece-suits", name: "Two-Piece Suits", line: "Jacket and trousers, cut to your measurements.", from: "Stitching from ₹8,000", photo: PHOTO.greySuit },
  { id: "three-piece-suits", name: "Three-Piece Suits", line: "A suit with a matching waistcoat.", from: "Stitching from ₹9,999", photo: PHOTO.threePiece },
  { id: "tuxedos", name: "Tuxedos", line: "Two-piece and three-piece, for evenings and weddings.", from: "Stitching from ₹9,999", photo: PHOTO.tuxedo },
  { id: "blazers", name: "Blazers", line: "Wool, tweed and colour, worn with trousers or denim.", from: "Stitching from ₹6,500", photo: PHOTO.greenBlazer },
  { id: "formal-shirts", name: "Formal Shirts", line: "Your fabric or ours.", from: "Stitching from ₹1,250", photo: PHOTO.measureCollar },
  { id: "trousers", name: "Trousers", line: "Made alone or to go with a jacket.", from: "Stitching from ₹1,500", photo: PHOTO.trousers },
  { id: "waistcoats", name: "Waistcoats", line: "To wear alone or with a suit.", from: "Stitching from ₹4,000", photo: PHOTO.waistcoat },
  { id: "nehru-jackets", name: "Nehru Jackets", line: "A band collar, for festive and formal days.", from: "Stitching from ₹4,000", photo: PHOTO.nehru },
  { id: "jodhpuri-suits", name: "Jodhpuri Suits", line: "Jodhpuri and Prince suits for weddings and ceremonies.", from: "Stitching from ₹9,000", photo: PHOTO.jodhpuri },
];

export const OCCASIONS = [
  { name: "Business & Corporate", products: "Formal suits, shirts and trousers", href: "#two-piece-suits" },
  { name: "Weddings", products: "Tuxedos, three-piece suits and Jodhpuri suits", href: "#jodhpuri-suits" },
  { name: "Black Tie & Evening", products: "Tuxedos and evening jackets", href: "#tuxedos" },
  { name: "Smart Casual", products: "Blazers, sport jackets and trousers", href: "#blazers" },
] as const;

export const STEPS = [
  { title: "Request a Home Fitting", text: "Share your requirements and preferred location by form, call or WhatsApp. We confirm a day and a time." },
  { title: "Consultation & Measurements", text: "Our master tailor visits your home, hotel or office with fabric samples, takes your measurements and agrees the design with you." },
  { title: "Tailoring & Trial", text: "Your garment is cut and stitched in our workshop and fitted on you at a trial. Standard orders take 7 to 10 days." }, // TODO(client): express days, garments, charge (question 2); trials included
  { title: "Final Delivery", text: "Your finished garment is delivered to your doorstep. If the fit needs adjusting, alterations are free." },
] as const;

export const WHY = [
  { title: "We come to you", text: "Fabric selection, measurements and trials at your home, hotel or office. There is no store to visit." },
  { title: "Our own workshop", text: "Every garment is cut and stitched by our own tailors, not sent out." },
  { title: "A trial before it is finished", text: "The fit is checked on you before the garment is completed." },
  { title: "Prices published", text: "Stitching charges with GST are on the rate card. Fabric is priced by the metre." },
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

// Homepage FAQ (team feedback, section 16). Only questions with a confirmed answer are shown.
// TODO(client): answers for "What happens if I do not place an order after the visit?" (question 4) and
// "How many trials are included?"; until then they are not shown.
export const FAQ = [
  { q: "How does doorstep tailoring work?", a: "You request a home fitting. Our master tailor visits you with fabric samples and takes your measurements. The garment is made in our workshop, tried on you, and delivered to your door." },
  { q: "How much does a customised suit cost?", a: "Two-piece suit stitching starts at ₹8,000 (Classic) and ₹12,000 (High-end), including GST. Fabric is added to that, depending on the cloth you choose." },
  { q: "Is fabric included in the stitching charges?", a: "No. Fabric charges are additional and depend on your selection: suiting from ₹1,200 to ₹13,000 a metre, shirting from ₹1,100 to ₹4,500 a metre." },
  { q: "Is there a home visit charge?", a: "Yes. A ₹700 master-visit charge is adjusted against your final invoice." },
  { q: "Can I provide my own fabric?", a: "Yes. Bring your own, or choose from our collection during the visit." },
  { q: "How long does delivery take?", a: "Standard orders take 7 to 10 days." },
  { q: "Do you provide express tailoring?", a: "Yes, in 3 days for select garments, depending on the fabric and the design." },
  { q: "Are alterations included?", a: "Yes. If the fit needs adjusting after delivery, we make alterations free of charge." },
  { q: "Which locations do you cover?", a: "Mumbai, Navi Mumbai, Thane and Pune." },
  { q: "Do you visit hotels and offices?", a: "Yes. We come to your home, hotel or office. Tell us the address when you book." },
  { q: "How do I pay for an order?", a: "By cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance." }, // TODO(client): payment methods for foreign clients (question 5)
] as const;

export const NAV = [
  { href: "/tailoring/", label: "Our Tailoring" },
  { href: "/how-it-works/", label: "How It Works" },
  { href: "/fabrics-craft/", label: "Fabrics & Craftsmanship" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/client-stories/", label: "Client Stories" },
  { href: "/about-dononman/", label: "About Us" },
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

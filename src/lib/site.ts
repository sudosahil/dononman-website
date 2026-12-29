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
// The workshop address, from Dononman's own contact page (dononman.com/get-in-touch, read 14 Dec 2026). The city
// is also named on the location pages, as the team's plan of 23 Dec 2026 asks (sections 12 and 23).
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
export const FABRIC_NOTE = "Fabric is extra and depends on what you choose.";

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
  hero: { src: "/photos/hero-blue-suit.webp", alt: "A man in a royal blue two-piece suit by Dononman and a white shirt, standing by a tall window", w: 2400, h: 1350, pos: "72% 0%", restyled: true },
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
  stitching: { src: "/photos/stitching.webp", alt: "A tailor guides grey cloth under the needle of a sewing machine", w: 1720, h: 1935, pos: "50% 0%" },
  // Generated with Nano Banana (Gemini) on 19 Dec 2026 for the team's feedback (sections 5 and 6): campaign pictures
  // of generic models, not Dononman's own garments. Prompts: updates/nano-banana-prompts.md.
  // TODO(client): approve these, or replace them with photographs of Dononman's own garments.
  heroCampaign: { src: "/photos/hero-campaign.webp", alt: "Three men in a stone hall: one in a black tuxedo, one in a navy two-piece suit, one in an ivory Jodhpuri suit", w: 2400, h: 1350, pos: "72% 45%", generated: true },
  heroCampaignTall: { src: "/photos/hero-campaign-tall.webp", alt: "Three men in a stone hall: one in a black tuxedo, one in a navy two-piece suit, one in an ivory Jodhpuri suit", w: 1440, h: 1802, pos: "50% 60%", generated: true },
  threePiece: { src: "/photos/tile-three-piece.webp", alt: "A man in a charcoal three-piece suit, the jacket open over the matching waistcoat, with a burgundy tie", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  tuxedo: { src: "/photos/tile-tuxedo.webp", alt: "A man in a black peak-lapel tuxedo with a white dress shirt and a black bow tie", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  trousers: { src: "/photos/tile-trousers.webp", alt: "A man in grey flannel tailored trousers with a sharp crease, a light blue shirt and brown suede loafers", w: 1500, h: 2000, pos: "50% 30%", generated: true },
  // two crops of the photograph above, so a shirt and trousers can stand side by side without the same face twice
  blueShirt: { src: "/photos/tile-blue-shirt.webp", alt: "A man in a light blue button-down shirt, the sleeves turned back, with grey tailored trousers", w: 1200, h: 1600, pos: "50% 10%", generated: true },
  flannelTrousers: { src: "/photos/tile-flannel-trousers.webp", alt: "Grey flannel tailored trousers with a sharp crease, worn with a brown belt and suede loafers", w: 1200, h: 1600, pos: "42% 50%", generated: true },
  waistcoat: { src: "/photos/tile-waistcoat.webp", alt: "A man in a navy five-button waistcoat over a white shirt and grey tie, with matching trousers", w: 1500, h: 2000, pos: "50% 15%", generated: true },
  nehru: { src: "/photos/tile-nehru.webp", alt: "A man in a bottle-green Nehru jacket over an ivory kurta and churidar", w: 1500, h: 2000, pos: "50% 15%", generated: true },
  jodhpuri: { src: "/photos/tile-jodhpuri.webp", alt: "A man in a midnight navy Jodhpuri bandhgala suit with a closed mandarin collar", w: 1500, h: 2000, pos: "50% 12%", generated: true },
  // The client's demo (25 Dec 2026): every photograph is used once. Generated with Nano Banana (Gemini) as one series:
  // full length, every man turned to the left in his own natural pose, the same height and place in the frame. Generic models, not Dononman's own
  // garments. Prompts: updates/nano-banana-prompts.md. TODO(client): approve these.
  homeSuit: { src: "/photos/home-suit.webp", alt: "A man in a mid-blue two-piece suit, a white shirt and a navy knitted tie, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeTuxedo: { src: "/photos/home-tuxedo.webp", alt: "A man in a black shawl-collar tuxedo and a black bow tie, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeBlazer: { src: "/photos/home-blazer.webp", alt: "A man in a camel-brown wool blazer, an open white shirt and navy trousers, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeShirt: { src: "/photos/home-shirt.webp", alt: "A man in a white formal shirt tucked into charcoal trousers, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeTrousers: { src: "/photos/home-trousers.webp", alt: "A man in olive-brown pleated wool trousers with turned-up cuffs and a cream sweater, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeWaistcoat: { src: "/photos/home-waistcoat.webp", alt: "A man in a navy six-button waistcoat over a white shirt and grey tie, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeJodhpuri: { src: "/photos/home-jodhpuri.webp", alt: "A man in a maroon Jodhpuri suit with a closed collar and a cream pocket square, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeNehru: { src: "/photos/home-nehru.webp", alt: "A man in a dusty blue Nehru jacket over a white kurta and churidar, turned to the left", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  collSuit: { src: "/photos/coll-suit.webp", alt: "A man in a light grey two-piece suit and a pale blue open-collar shirt, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collThreePiece: { src: "/photos/coll-three-piece.webp", alt: "A man in a charcoal three-piece suit, the jacket open over the waistcoat, with a burgundy tie, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collTuxedo: { src: "/photos/coll-tuxedo.webp", alt: "A man in a midnight-blue tuxedo with black satin lapels and a bow tie, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collBlazer: { src: "/photos/coll-blazer.webp", alt: "A man in a bottle-green chalk-stripe blazer, a cream polo and grey trousers, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collSportJacket: { src: "/photos/coll-sport-jacket.webp", alt: "A man in a rust-red wool sport jacket, an open white shirt and charcoal trousers, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collShirt: { src: "/photos/coll-shirt.webp", alt: "A man in a light blue formal shirt tucked into navy trousers, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collTrousers: { src: "/photos/coll-trousers.webp", alt: "A man in mid-grey flannel trousers with a sharp crease and a navy knitted polo, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collWaistcoat: { src: "/photos/coll-waistcoat.webp", alt: "A man in a burgundy waistcoat and matching trousers over a white shirt, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collJodhpuri: { src: "/photos/coll-jodhpuri.webp", alt: "A man in a black Jodhpuri suit with a closed collar and a white pocket square, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  collNehru: { src: "/photos/coll-nehru.webp", alt: "A man in a navy turban and a bottle-green Nehru jacket over an ivory kurta, turned to the left", w: 1500, h: 2000, pos: "50% 50%", generated: true },
  // The four occasions, each man on the right and turned to the left, so the words stand on the calm side.
  occasionBusiness: { src: "/photos/occasion-office.webp", alt: "A man in a navy pinstripe business suit and a green tie in the lobby of an office tower", w: 2400, h: 1350, pos: "78% 0%", generated: true },
  occasionWeddings: { src: "/photos/occasion-courtyard.webp", alt: "A groom in an ivory Jodhpuri suit in a sandstone courtyard hung with marigolds", w: 2400, h: 1350, pos: "78% 0%", generated: true },
  occasionEvening: { src: "/photos/occasion-hall.webp", alt: "A man in a black peak-lapel tuxedo in a panelled hotel hall at night", w: 2400, h: 1350, generated: true },
  occasionCasual: { src: "/photos/occasion-terrace.webp", alt: "A man in a sand linen blazer, a navy knitted polo and white trousers on a courtyard terrace", w: 2400, h: 1350, generated: true },
  // Real: stills from Dononman's own film (Drive, 13 Mar 2025) and a photograph from the "Dononman Images" folder.
  visitNotes: { src: "/photos/visit-notes.webp", alt: "Dononman's consultant writes the details of a visit in a notebook at the client's home", w: 1800, h: 1800, pos: "50% 20%" },
  delivered: { src: "/photos/delivery-suit.webp", alt: "A client buttons the cuff of his finished grey-green suit at home", w: 1000, h: 1080, pos: "50% 10%" },
  liningLabel: { src: "/photos/lining-label.webp", alt: "Inside a tan Dononman jacket: a cream and gold paisley lining, hand-finished edge stitching and the Dononman label", w: 1770, h: 1858, pos: "50% 45%" },
  canvasChest: { src: "/photos/canvas-chest.webp", alt: "A dinner jacket in the making on a dress form, its canvas and hand stitching still open to view", w: 1600, h: 1632, pos: "50% 30%" },
  craft: { src: "/photos/craft-lining.webp", alt: "A navy tweed jacket laid open on a cutting table to show its lining and the Dononman label, beside shears, chalk and a tape measure", w: 2400, h: 1350, pos: "60% 50%", restyled: true },
} satisfies Record<string, Photo>;


export const STEPS = [
  { title: "Request a Home Fitting", text: "Share what you need and where you are, by form, call or WhatsApp. We confirm a day and a time." },
  { title: "Consultation and Measurements", text: "Our master tailor visits your home, hotel or office with fabric samples, measures you and agrees the design with you." },
  { title: "Tailoring and Trial", text: "Your garment is cut and stitched in our workshop, then fitted on you at a trial. Standard orders take 7 to 10 days." },
  { title: "Final Delivery", text: "Your finished garment is delivered to your door. Alterations are free for 7 days after delivery." }, // from the returns policy on dononman.com
] as const;

export const CONSTRUCTION = [
  { name: "Classic", line: "Made to your measurements in our workshop.", price: "₹6,500" },
  { name: "High-end", line: "The higher tier for blazers, suits and tuxedos.", price: "₹9,500" },
  { name: "Semi-bespoke", line: "Half-canvas: a canvas layer through the chest and lapel keeps the jacket in shape.", price: "₹16,000" },
  { name: "Full bespoke", line: "Handmade with a full canvas. The highest tier we make.", price: "₹35,000" },
] as const;

// The premium fabric brands Dononman uses, in the client's own list and order (27 Dec 2026). Names only: their logos need permission.
// TODO(client): founding years for Scabal and Roberto Nesta, which came without one.
export const FABRIC_BRANDS: ReadonlyArray<{ name: string; est?: number }> = [
  { name: "Vitale Barberis Canonico", est: 1663 },
  { name: "Reda", est: 1865 },
  { name: "Dormeuil", est: 1842 },
  { name: "Drago", est: 1973 },
  { name: "Loro Piana", est: 1924 },
  { name: "Holland & Sherry", est: 1836 },
  { name: "Scabal" },
  { name: "Roberto Nesta" },
];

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

export const NAV = [
  { href: "/tailoring/", label: "Our collection" },
  { href: "/occasions/business-suits/", label: "Occasions" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/fabrics-craft/", label: "Fabrics & craft" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about-dononman/", label: "About us" },
] as const;

// Facts still to come from Dononman (report, open questions). Each is used only when it is filled in;
// until then the site shows nothing in its place, never a guess.
export const PENDING = {
  replyTime: null as string | null,         // question 6, e.g. "We reply within two hours, 10:00 to 20:00"
  foreignPayment: null as string | null,    // question 5
  expressDetails: null as string | null,    // question 2
  founderStory: null as string | null,      // question 8
  team: [] as { name: string; role: string; photo: string }[], // question 8, portraits with permission
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? null,
};

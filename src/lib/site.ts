import type { CSSProperties } from "react";

export const SITE_URL = "https://dononman.com";
export const SITE_NAME = "Dononman";
export const MAIN_ACTION = "Request a home fitting";
export const VISIT_CHARGE = "The ₹700 home visit fee is adjusted against your final invoice.";
export const PHONE_DISPLAY = "+91 88791 21121";
export const PHONE_TEL = "tel:+918879121121";
export const WHATSAPP_NUMBER = "918879121121"; // TODO(client): confirm the WhatsApp business number to use (question 12)
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}`;
export const EMAIL = "info@dononman.com";
// The workshop address, matched to the Google Business Profile, the client's reference for it (read 31 Dec 2026). The city
// is also named on the location pages, as the team's plan of 23 Dec 2026 asks (sections 12 and 23).
export const STREET_ADDRESS = "Gala No. 1, 116, V. J. Doshi Building, Tokershi Jivraj Road, next to Jubilee Heights, Block Sector, Sewri";
export const FULL_ADDRESS = `${STREET_ADDRESS}, Mumbai – 400015`;
export const ADDRESS_LINE = `Workshop: ${FULL_ADDRESS}`;
// Dononman's Google Business Profile, as the old site's review widget links it (read 19 Dec 2026).
export const GOOGLE_REVIEWS = "https://maps.google.com/?cid=14794294592362078263";
export const MAPS_WORKSHOP = "https://maps.app.goo.gl/jJwdHhK3Tp4ScXT86";
// Instagram and Facebook from dononman.com (19 Dec 2026); LinkedIn from the client (31 Dec 2026).
export const SOCIALS = [
  { href: "https://www.instagram.com/donon_man/", label: "Instagram" },
  { href: "https://www.facebook.com/Dononmanmenstailoratdoorstep/", label: "Facebook" },
  { href: "https://www.linkedin.com/company/dononman-bespoke-tailor-on-door/", label: "LinkedIn" },
] as const;
// The visit hours on dononman.com/get-in-touch and its terms page (19 Dec 2026). TODO(client): confirm.
export const HOURS = "daily, 10 am–9 pm";

// The client's own tracking properties (31 Dec 2026). GA4 is loaded by their Tag Manager container, so the
// site must not load it as well. The Meta Pixel is not in the container, so the site loads it (components/Track.tsx).
export const GTM_ID = "GTM-TZWQVD4N";
export const GA_ID = "G-F69Z9CX95C";
export const META_PIXEL_ID = "690011403510384";

// The web app that stores enquiries in Dononman's Google Sheet (integrations/google-sheets/SETUP.md). While it is not set,
// the form opens WhatsApp instead. Approved by the client on 31 Dec 2026; for now it runs
// in Sahil's Google account. TODO(client): move it to the company account before launch.
export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";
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
  measureShoulder: { src: "/photos/measuring-shoulder.webp", alt: "Master tailor taking a client's shoulder measurements at home", w: 1100, h: 1200, pos: "50% 20%" },
  // Real stills from Dononman's own footage (Drive folders, 16 Dec 2026): cropped and slightly warmed, nothing generated.
  fittingWide: { src: "/photos/fitting-lapel-wide.webp", alt: "Dononman's tailor looks down at the basted lapel of a grey-green suit as he checks it on a client at home, a tape measure hanging from the cloth", w: 2400, h: 1401, pos: "62% 38%" },
  fitting: { src: "/photos/fitting-lapel.webp", alt: "Master tailor checking the lapel and fit of a suit during a trial", w: 1600, h: 1600, pos: "45% 20%" },
  measureCollar: { src: "/photos/measuring-collar.webp", alt: "Master tailor measuring the collar of a client's white formal shirt", w: 1600, h: 1600, pos: "30% 40%" },
  samples: { src: "/photos/fabric-samples.webp", alt: "Client comparing fabric samples with a Dononman consultant at home", w: 2400, h: 1173, pos: "75% 50%" },
  stitching: { src: "/photos/stitching.webp", alt: "Tailor stitching grey fabric in the Dononman workshop", w: 1720, h: 1935, pos: "50% 0%" },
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
  homeSuit: { src: "/photos/home-suit.webp", alt: "Man wearing a mid-blue two-piece suit with a navy knitted tie", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeTuxedo: { src: "/photos/home-tuxedo.webp", alt: "Man wearing a black shawl-collar tuxedo with a black bow tie", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeBlazer: { src: "/photos/home-blazer.webp", alt: "Camel-brown wool blazer paired with a white shirt and navy trousers", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeShirt: { src: "/photos/home-shirt.webp", alt: "White formal shirt paired with charcoal trousers", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeTrousers: { src: "/photos/home-trousers.webp", alt: "Olive-brown pleated wool trousers with turned-up cuffs", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeWaistcoat: { src: "/photos/home-waistcoat.webp", alt: "Navy five-button waistcoat worn over a white shirt", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeJodhpuri: { src: "/photos/home-jodhpuri.webp", alt: "Maroon Jodhpuri suit with a cream pocket square", w: 2800, h: 2000, pos: "50% 50%", generated: true },
  homeNehru: { src: "/photos/home-nehru.webp", alt: "Dusty blue Nehru jacket worn over a white kurta", w: 2800, h: 2000, pos: "50% 50%", generated: true },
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
  occasionBusiness: { src: "/photos/occasion-office.webp", alt: "Man wearing a navy pinstripe business suit in an office lobby", w: 2400, h: 1350, pos: "78% 0%", generated: true },
  occasionWeddings: { src: "/photos/occasion-courtyard.webp", alt: "Man wearing an ivory Jodhpuri suit in a decorated courtyard", w: 2400, h: 1350, pos: "78% 0%", generated: true },
  occasionEvening: { src: "/photos/occasion-hall.webp", alt: "Man wearing a black tuxedo and bow tie for a formal evening", w: 2400, h: 1350, generated: true },
  occasionCasual: { src: "/photos/occasion-terrace.webp", alt: "Sand-coloured linen blazer paired with a navy polo and white trousers", w: 2400, h: 1350, generated: true },
  // Real: stills from Dononman's own film (Drive, 13 Mar 2025) and a photograph from the "Dononman Images" folder.
  visitNotes: { src: "/photos/visit-notes.webp", alt: "Dononman consultant recording a client's tailoring requirements", w: 1800, h: 1800, pos: "50% 20%" },
  delivered: { src: "/photos/delivery-suit.webp", alt: "A client buttons the cuff of his finished grey-green suit at home", w: 1000, h: 1080, pos: "50% 10%" },
  liningLabel: { src: "/photos/lining-label.webp", alt: "Interior of a tan Dononman jacket with a cream and gold paisley lining and decorative edge stitching", w: 1770, h: 1858, pos: "50% 45%" },
  canvasChest: { src: "/photos/canvas-chest.webp", alt: "A dinner jacket in the making on a dress form, its canvas and hand stitching still open to view", w: 1600, h: 1632, pos: "50% 30%" },
  // Real photographs of clients in their own garments at a hotel or office fitting (WhatsApp album, 9 Dec 2026), only cropped.
  // Sahil confirmed on 25 Dec 2026 that the clients shown agree to be on the website.
  clientBlueSuit: { src: "/photos/client-blue-suit.webp", alt: "Dononman client wearing a royal blue two-piece suit with a pale shirt", w: 768, h: 1024, pos: "50% 30%" },
  clientBlueJacket: { src: "/photos/client-blue-jacket.webp", alt: "Dononman client wearing a textured blue jacket with dark trousers", w: 744, h: 992, pos: "50% 30%" },
  clientTweed: { src: "/photos/client-tweed-jacket.webp", alt: "Dononman client wearing a charcoal jacket with a red pocket square", w: 744, h: 992, pos: "50% 30%" },
  clientShirt: { src: "/photos/client-white-shirt.webp", alt: "Dononman client wearing a white formal shirt with navy trousers", w: 840, h: 1120, pos: "50% 30%" },
  clientRedJacket: { src: "/photos/client-red-jacket.webp", alt: "A Dononman client in his rust-red jacket and dark trousers in a hotel room", w: 864, h: 1152, pos: "50% 30%" },
  hotelFitting: { src: "/photos/hotel-fitting.webp", alt: "Dononman's tailor marks the front of a dark jacket on a client in a hotel room", w: 899, h: 1599, pos: "50% 30%" },
  measureSleeve: { src: "/photos/measuring-sleeve.webp", alt: "Dononman's tailor measures a client's waist and sleeve in the client's living room", w: 1600, h: 1201, pos: "50% 30%" },
  measureChest: { src: "/photos/measuring-chest.webp", alt: "Dononman's tailor takes a client's chest measurement at home", w: 1600, h: 1201, pos: "50% 30%" },
  swatchBook: { src: "/photos/swatch-book.webp", alt: "Hands turn the pages of fabric sample books on a client's table", w: 2400, h: 1350, pos: "60% 50%" },
  cutPieces: { src: "/photos/cut-pieces.webp", alt: "Navy jacket pieces cut and marked with white thread on the workshop table", w: 2400, h: 3200, pos: "50% 50%" },
  craft: { src: "/photos/craft-lining.webp", alt: "A navy tweed jacket laid open on a cutting table to show its lining and the Dononman label, beside shears, chalk and a tape measure", w: 2400, h: 1350, pos: "60% 50%", restyled: true },
} satisfies Record<string, Photo>;


// The client's own wording (homepage audit, 31 Dec 2026, container 06). Every page that shows the four steps reads them here.
export const STEPS = [
  { title: "Request a Home Fitting", text: "Share your requirements and location. Our team will confirm a convenient appointment." },
  { title: "Consultation & Measurements", text: "Our master tailor brings fabric samples, takes your measurements and helps you choose your design." },
  { title: "Tailoring & Trial", text: "We cut and stitch your garment in our workshop, then arrange a trial to refine the fit." },
  { title: "Final Delivery", text: "Your garment is delivered within 7–10 days of order confirmation, with complimentary alterations for seven days after delivery." },
] as const;

export const CONSTRUCTION = [
  { name: "Classic", line: "Made to your measurements in our workshop.", price: "₹6,500" },
  { name: "High-End", line: "The higher tier for blazers, suits and tuxedos.", price: "₹9,500" },
  { name: "Semi-bespoke", line: "Half-canvas: a canvas layer through the chest and lapel keeps the jacket in shape.", price: "₹16,000" },
  { name: "Full bespoke", line: "Handmade with a full canvas. The highest tier we make.", price: "₹35,000" },
] as const;

// The premium fabric brands Dononman uses, in the client's own list and order (27 Dec 2026). The client asked on 30 Dec
// for no founding dates and for each name in its own lettering, so these are the brands' own wordmarks in one navy, with
// "1663", "Est. 1836" and Reda's crown (it has 1865 engraved in it) left out. `h` is the drawn height in px, set by eye so
// the eight look the same size. TODO(client): the logo of Roberto Nesta (none found online; its name is set in our own
// type until then), and each brand's or its supplier's consent to show its logo.
export type FabricBrand = { name: string; logo?: { src: string; w: number; h: number; show: number } };
export const FABRIC_BRANDS: readonly FabricBrand[] = [
  { name: "Vitale Barberis Canonico", logo: { src: "/logo/fabrics/vitale-barberis-canonico.webp", w: 1391, h: 420, show: 74 } },
  { name: "Reda", logo: { src: "/logo/fabrics/reda.svg", w: 371, h: 100, show: 32 } },
  { name: "Dormeuil", logo: { src: "/logo/fabrics/dormeuil.webp", w: 906, h: 120, show: 20 } },
  { name: "Drago", logo: { src: "/logo/fabrics/drago.webp", w: 688, h: 120, show: 26 } },
  { name: "Loro Piana", logo: { src: "/logo/fabrics/loro-piana.svg", w: 410, h: 100, show: 38 } },
  { name: "Holland & Sherry", logo: { src: "/logo/fabrics/holland-sherry.svg", w: 1740, h: 100, show: 12 } },
  { name: "Scabal", logo: { src: "/logo/fabrics/scabal.svg", w: 744, h: 100, show: 19 } },
  { name: "Roberto Nesta" },
];

// A null means the rate card shows a dash. TODO(client): confirm what a dash means (question 3).
export const RATES: ReadonlyArray<readonly [string, string | null, string]> = [
  ["Formal Shirt", "₹1,250", "₹1,850"],
  ["Trousers", "₹1,500", "₹2,500"],
  ["Waistcoat or Nehru Jacket", "₹4,000", "₹6,000"],
  ["Blazer", "₹6,500", "₹9,500"],
  ["Two-Piece Suit", "₹8,000", "₹12,000"],
  ["Three-Piece Suit", "₹9,999", "₹14,000"],
  ["Jodhpuri or Prince Suit", "₹9,000", "₹15,000"],
  ["Two-Piece Tuxedo", null, "₹9,999"],
  ["Three-Piece Tuxedo", null, "₹18,000"],
];

export const REVIEWS = [
  { quote: "The experts came home for measurements and did all the trials at home too.", name: "Rithin Rathnakar" },
  { quote: "They also have a good selection of premium fabric for bespoke tailoring.", name: "Tushar Chaudhari" },
  { quote: "Trials were arranged on time and the final delivery was exactly as promised.", name: "Akshay Ranalkar" },
] as const;

// Longer reviews from the same Google profile, as dononman.com shows them (read 30 Dec 2026), for the Client Stories page.
// Words are the clients' own, cut short; the garment and the occasion are what each review itself says.
export const STORIES = [
  { quote: "The fit is immaculate, tailored close to the body without feeling tight.", name: "Dhanish Mehta", garment: "Black tuxedo suit", occasion: "Long events" },
  { quote: "Took proper measurements at our office itself.", name: "Akshay Ranalkar", garment: "Suit and shirts", occasion: "Measured at the office" },
  { quote: "The fit felt perfect and very comfortable.", name: "Aarav Mehta", garment: "Suit with white piping", occasion: "A special occasion" },
  { quote: "Really loved the fitting. Would definitely go for more in the future.", name: "Sreekanth Agneeaswaran", garment: "Three shirts", occasion: "Own fabric" },
  { quote: "My bespoke suit in Mumbai fits perfectly.", name: "Yogi Anil Bijalwan", garment: "Bespoke suit", occasion: "Mumbai" },
  { quote: "The experts came home for measurements and did all the trials at home too.", name: "Rithin Rathnakar", garment: "Suit", occasion: "Measured and tried on at home" },
] as const;

// The audit suggested "With a yellow tie" for the first, to be checked: the yellow in the photograph is a garment tag.
export const CLIENT_PHOTOS: { photo: Photo; garment: string; line: string; href: string }[] = [
  { photo: PHOTO.clientBlueSuit, garment: "Royal Blue Two-Piece Suit", line: "With a pale shirt", href: "/tailoring/two-piece-suits/" },
  { photo: PHOTO.clientTweed, garment: "Charcoal Jacket", line: "With a red pocket square", href: "/tailoring/sport-jackets/" },
  { photo: PHOTO.clientBlueJacket, garment: "Textured Blue Jacket", line: "With dark trousers", href: "/tailoring/blazers/" },
  { photo: PHOTO.clientShirt, garment: "White Formal Shirt", line: "With navy trousers", href: "/tailoring/shirts/" },
  { photo: PHOTO.clientRedJacket, garment: "Rust-Red Jacket", line: "With dark trousers", href: "/tailoring/sport-jackets/" },
  { photo: PHOTO.hotelFitting, garment: "Dark Jacket, at the Trial", line: "Marked by our tailor in a hotel room", href: "/tailoring/sport-jackets/" },
];

// From the terms and the express page of dononman.com (read 30 Dec 2026). TODO(client): confirm that both still apply.
export const EXPRESS = "Express adds 10% to the total bill. There is no express charge on orders above ₹30,000.";

// Facts still to come from Dononman (report, open questions). Each is used only when it is filled in;
// until then the site shows nothing in its place, never a guess.
export const PENDING = {
  replyTime: null as string | null,         // question 6, e.g. "We reply within two hours, 10:00 to 20:00"
  foreignPayment: null as string | null,    // question 5
  expressDetails: null as string | null,    // question 2
  founderStory: null as string | null,      // question 8
  team: [] as { name: string; role: string; photo: string }[], // question 8, portraits with permission
};

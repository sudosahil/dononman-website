import { PHOTO, type Photo } from "./site";
import type { Faq } from "./faqs";

// The eight garment pages of the plan (23 Dec 2026, sections 7 and 21). Prices are the rate card's stitching charges.
// `options` is the plan's table 7.4. TODO(client): production to confirm every option listed here.
export type Style = { name: string; line: string; price: string; id?: string };
export type Garment = {
  slug: string; name: string; from: string; title: string; line: string; seoTitle: string; description: string;
  photo: Photo; hero: Photo[]; second: Photo; intro: string; styles: Style[]; options: string[]; cloth: "suiting" | "shirting";
  faqs: Faq[]; related: string[];
};

export const GARMENTS: Garment[] = [
  {
    slug: "suits", name: "Suits", from: "₹8,000", title: "Custom Suits, Made to Your Measurements",
    line: "Two-piece and three-piece suits for work, weddings and travel. Measured at your door.",
    seoTitle: "Custom suits and made-to-measure suits", description: "Two-piece and three-piece suits made to your measurements. A tailor visits your home, hotel or office. Stitching from ₹8,000, fabric extra.",
    photo: PHOTO.greySuit, hero: [PHOTO.hero], second: PHOTO.threePiece,
    intro: "A suit is cut for the way you stand and for where you will wear it. The tailor measures you, shows you cloth and agrees the details before anything is cut.",
    styles: [
      { name: "Two-piece suit", line: "Jacket and trousers", price: "from ₹8,000", id: "two-piece" },
      { name: "Three-piece suit", line: "With a matching waistcoat", price: "from ₹9,999", id: "three-piece" },
    ],
    options: ["Lapels", "Buttons", "Vents", "Pockets", "Fit", "Lining"], cloth: "suiting",
    faqs: [{ q: "Should I choose a two-piece or a three-piece suit?", a: "A two-piece is easier to wear every day. A three-piece looks more formal and still looks finished with the jacket off, which suits a wedding or a long evening." }],
    related: ["waistcoats", "shirts", "tuxedos"],
  },
  {
    slug: "tuxedos", name: "Tuxedos", from: "₹9,999", title: "Bespoke Tuxedos for Evenings and Weddings",
    line: "Two-piece and three-piece tuxedos, fitted on you before they are finished.",
    seoTitle: "Bespoke tuxedos", description: "Two-piece and three-piece tuxedos made to your measurements, with a trial at your door. Stitching from ₹9,999, fabric extra.",
    photo: PHOTO.tuxedo, hero: [PHOTO.tuxedo, PHOTO.fitting], second: PHOTO.fitting,
    intro: "A tuxedo differs from a suit in its satin: on the lapels, the buttons and often along the trouser leg. The rest is fit, and that is settled at the trial.",
    styles: [
      { name: "Two-piece tuxedo", line: "Jacket and trousers", price: "₹9,999" },
      { name: "Three-piece tuxedo", line: "With a waistcoat", price: "₹18,000" },
    ],
    options: ["Satin lapels", "Buttons", "Lining", "Trouser detailing"], cloth: "suiting",
    faqs: [{ q: "When should I wear a tuxedo and not a suit?", a: "When the invitation says black tie, or at an evening wedding or reception. For daytime events a suit is the safer choice." }],
    related: ["suits", "waistcoats", "shirts"],
  },
  {
    slug: "blazers", name: "Blazers", from: "₹6,500", title: "Custom Blazers and Sport Jackets",
    line: "Wool, tweed and colour, to wear with trousers or denim.",
    seoTitle: "Custom blazer stitching and sport jackets", description: "Blazers and sport jackets made to your measurements, from Classic to full bespoke. Stitching from ₹6,500, fabric extra.",
    photo: PHOTO.greenBlazer, hero: [PHOTO.greenBlazer, PHOTO.redJacket], second: PHOTO.redJacket,
    intro: "A blazer has to work with trousers it was not made with, so cloth and length matter most. Bring the trousers you plan to wear it with to the fitting.",
    styles: [
      { name: "Blazer", line: "Classic or High-end", price: "from ₹6,500" },
      { name: "Sport jacket", line: "Tweed, wool and colour, cut like a blazer", price: "from ₹6,500", id: "sport-jackets" },
      { name: "Semi-bespoke blazer", line: "Half-canvas", price: "₹16,000" },
      { name: "Full bespoke blazer", line: "Handmade", price: "₹35,000" },
    ],
    options: ["Lapels", "Pockets", "Buttons", "Construction"], cloth: "suiting",
    faqs: [{ q: "What is the difference between a blazer and a sport jacket?", a: "A blazer is usually one solid colour and a little smarter. A sport jacket uses textured or patterned cloth, such as tweed, and is more relaxed." }],
    related: ["trousers", "shirts", "suits"],
  },
  {
    slug: "shirts", name: "Shirts", from: "₹1,250", title: "Shirts Tailored to You",
    line: "Formal shirts with the collar, cuffs and fit you choose.",
    seoTitle: "Custom-tailored shirts", description: "Formal shirts made to your measurements from your own fabric or ours. Stitching from ₹1,250, fabric extra.",
    photo: PHOTO.measureCollar, hero: [PHOTO.measureCollar], second: PHOTO.trousers,
    intro: "Collar, shoulder and sleeve decide whether a shirt fits. We measure all three on you, then you choose the collar and cuffs.",
    styles: [
      { name: "Classic shirt", line: "Made to your measurements", price: "₹1,250" },
      { name: "High-end shirt", line: "The higher tier", price: "₹1,850" },
    ],
    options: ["Collar", "Cuffs", "Placket", "Fit", "Monogram"], cloth: "shirting",
    faqs: [{ q: "Can you make a shirt from my own fabric?", a: "Yes. Keep it ready for the visit and the tailor checks that there is enough." }],
    related: ["trousers", "suits", "blazers"],
  },
  {
    slug: "trousers", name: "Trousers", from: "₹1,500", title: "Formal Trousers, Cut to Fit",
    line: "Made alone or to go with a jacket you already own.",
    seoTitle: "Custom formal trousers", description: "Formal trousers made to your measurements, on their own or to go with a jacket. Stitching from ₹1,500, fabric extra.",
    photo: PHOTO.trousers, hero: [PHOTO.trousers, PHOTO.stitching], second: PHOTO.stitching,
    intro: "Good trousers sit at the waist without a belt pulling them in, and fall straight to the shoe. Wear the shoes you will use most when you are measured.",
    styles: [
      { name: "Classic trousers", line: "Made to your measurements", price: "₹1,500" },
      { name: "High-end trousers", line: "The higher tier", price: "₹2,500" },
    ],
    options: ["Pleats", "Waistband", "Pockets", "Bottom finish"], cloth: "suiting",
    faqs: [{ q: "Can you match trousers to a jacket I own?", a: "Show the jacket to the tailor at the visit. An exact match in the same cloth is rare, so a clear contrast often looks better." }],
    related: ["blazers", "shirts", "suits"],
  },
  {
    slug: "waistcoats", name: "Waistcoats", from: "₹4,000", title: "Waistcoats Made to Measure",
    line: "To complete a suit, or to wear on their own.",
    seoTitle: "Custom waistcoats", description: "Waistcoats made to your measurements, to match a suit or to wear alone. Stitching from ₹4,000, fabric extra.",
    photo: PHOTO.waistcoat, hero: [PHOTO.waistcoat, PHOTO.craft], second: PHOTO.threePiece,
    intro: "A waistcoat should cover the trouser waistband and lie flat across the chest. We cut it to match your suit, or in a cloth of its own.",
    styles: [
      { name: "Classic waistcoat", line: "Made to your measurements", price: "₹4,000" },
      { name: "High-end waistcoat", line: "The higher tier", price: "₹6,000" },
    ],
    options: ["Neckline", "Buttons", "Pockets", "Back fabric"], cloth: "suiting",
    faqs: [{ q: "Can I add a waistcoat to a suit I already own?", a: "Yes. The same cloth is not always available, so many clients choose one that contrasts with the suit." }],
    related: ["suits", "nehru-jackets", "trousers"],
  },
  {
    slug: "jodhpuri-suits", name: "Jodhpuri Suits", from: "₹9,000", title: "Jodhpuri Suits for Ceremonies",
    line: "Closed-collar Jodhpuri and Prince suits for weddings and formal days.",
    seoTitle: "Jodhpuri suit tailor", description: "Jodhpuri and Prince suits made to your measurements for weddings and ceremonies. Stitching from ₹9,000, fabric extra.",
    photo: PHOTO.jodhpuri, hero: [PHOTO.jodhpuri, PHOTO.measureShoulder], second: PHOTO.nehru,
    intro: "The closed collar is the centre of a Jodhpuri suit, so it is measured with care: close to the neck, never tight. Buttons and finishing set how formal it looks.",
    styles: [
      { name: "Classic Jodhpuri or Prince suit", line: "Made to your measurements", price: "₹9,000" },
      { name: "High-end Jodhpuri or Prince suit", line: "The higher tier", price: "₹15,000" },
    ],
    options: ["Collar", "Buttons", "Styling", "Finishing"], cloth: "suiting",
    faqs: [{ q: "Is a Jodhpuri suit only for weddings?", a: "No. In a dark, plain cloth it works for formal dinners and official events too." }],
    related: ["nehru-jackets", "tuxedos", "suits"],
  },
  {
    slug: "nehru-jackets", name: "Nehru Jackets", from: "₹4,000", title: "Nehru Jackets, Made to Measure",
    line: "A band collar, over a kurta or a shirt.",
    seoTitle: "Custom Nehru jackets", description: "Nehru jackets made to your measurements, to wear over a kurta or a shirt. Stitching from ₹4,000, fabric extra.",
    photo: PHOTO.nehru, hero: [PHOTO.nehru, PHOTO.samples], second: PHOTO.jodhpuri,
    intro: "A Nehru jacket goes over a kurta for a festival and over a shirt for the office. Tell the tailor which you will wear more, since the fit differs.",
    styles: [
      { name: "Classic Nehru jacket", line: "Made to your measurements", price: "₹4,000" },
      { name: "High-end Nehru jacket", line: "The higher tier", price: "₹6,000" },
    ],
    options: ["Collar", "Pockets", "Buttons", "Fabric"], cloth: "suiting",
    faqs: [{ q: "Can I wear a Nehru jacket with trousers?", a: "Yes, over a plain shirt with tailored trousers." }],
    related: ["jodhpuri-suits", "waistcoats", "shirts"],
  },
];

export const garment = (slug: string): Garment => {
  const g = GARMENTS.find((x) => x.slug === slug);
  if (!g) throw new Error(`No such garment: ${slug}`);
  return g;
};

// Occasions (section 8). Business and weddings have pages now; evening and smart casual are phase 2 and link to a garment.
export type Occasion = {
  slug: string; name: string; title: string; line: string; seoTitle: string; description: string; hero: Photo[]; second: Photo;
  intro: string; outfits: { garment: string; line: string }[]; advice: { name: string; line: string }[]; faqs: Faq[];
};
export const OCCASIONS: Occasion[] = [
  {
    slug: "business-suits", name: "Business and Corporate", title: "Business Suits, Fitted at Your Office",
    line: "Suits, shirts and trousers for working days, measured between meetings.",
    seoTitle: "Custom business suits", description: "Business suits, formal shirts and trousers made to your measurements. The tailor comes to your office. Suit stitching from ₹8,000, fabric extra.",
    hero: [PHOTO.greySuit, PHOTO.threePiece], second: PHOTO.occasionBusiness,
    intro: "Workwear earns its place by being worn often. Start with one suit you can wear every week, then add shirts and trousers that go with it.",
    outfits: [{ garment: "suits", line: "One navy or grey suit covers most working days" }, { garment: "shirts", line: "White and pale blue go with every suit" }, { garment: "trousers", line: "A second pair to wear with a blazer" }],
    advice: [{ name: "Colour", line: "Navy, charcoal and mid grey" }, { name: "Cloth", line: "Lighter wool blends for hot months and air-conditioned offices" }, { name: "Details", line: "Notch lapels, two buttons, a plain lining" }],
    faqs: [{ q: "Can the tailor come to my office?", a: "Yes. Tell us the address and a time that works, and we confirm the visit." }, { q: "Can you take orders for a team?", a: "Yes. Tell us how many people and the date you need them by. Bulk orders may need a partial advance." }],
  },
  {
    slug: "wedding-suits", name: "Weddings", title: "Wedding Suits for the Groom and Guests",
    line: "Tuxedos, three-piece suits and Jodhpuri suits, tried on before the day.",
    seoTitle: "Wedding suits for men", description: "Wedding tuxedos, three-piece suits and Jodhpuri suits made to your measurements, with a trial at your door. Stitching from ₹9,000, fabric extra.",
    hero: [PHOTO.jodhpuri, PHOTO.tuxedo], second: PHOTO.occasionWeddings,
    intro: "Most weddings mean more than one outfit. Start from the ceremony, then choose what you will wear in the evening. Tell us the date first, so there is time for a trial.",
    outfits: [{ garment: "jodhpuri-suits", line: "For the ceremony" }, { garment: "tuxedos", line: "For the reception" }, { garment: "suits", line: "A three-piece for the groom or close family" }],
    advice: [{ name: "Colour", line: "Ivory and navy for the day, black or midnight blue for the evening" }, { name: "Cloth", line: "Lighter cloth for outdoor and summer events" }, { name: "Timing", line: "Order early enough for a trial and any adjustment" }],
    faqs: [{ q: "How early should I order a wedding suit?", a: "Standard orders take 7 to 10 days. Allow more time if several people or several outfits are involved." }, { q: "Can you make outfits for the family too?", a: "Yes. Everyone can be measured during the same visit." }],
  },
];

export const OCCASION_LINKS = [
  { name: "Business and corporate", line: "Suits, formal shirts and trousers", href: "/occasions/business-suits/" },
  { name: "Weddings", line: "Tuxedos, three-piece and Jodhpuri suits", href: "/occasions/wedding-suits/" },
  { name: "Evening and black tie", line: "Tuxedos and dinner jackets", href: "/tailoring/tuxedos/" },
  { name: "Smart casual", line: "Blazers, sport jackets and trousers", href: "/tailoring/blazers/" },
] as const;

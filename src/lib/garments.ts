import { PHOTO, type Photo } from "./site";
import type { Faq } from "./faqs";

// The eleven garment pages of the plan (23 Dec 2026, sections 7 and 21; two-piece, three-piece and sport jackets are its phase 2). Prices are the rate card's stitching charges.
// `options` is the plan's table 7.4. TODO(client): production to confirm every option listed here.
export type Style = { name: string; line: string; price: string; id?: string; href?: string };
export type Option = { name: string; line: string };
export type Garment = {
  slug: string; name: string; from: string; title: string; line: string; seoTitle: string; description: string;
  photo: Photo; hero: Photo[]; second: Photo; gallery: Photo[]; intro: string; styles: Style[]; options: Option[]; cloth: "suiting" | "shirting";
  faqs: Faq[]; related: string[];
};

export const GARMENTS: Garment[] = [
  {
    slug: "suits", name: "Suits", from: "₹8,000", title: "Custom Suits, Made to Your Measurements",
    line: "Two-piece and three-piece suits for work, weddings and travel. Measured at your door.",
    seoTitle: "Custom suits and made-to-measure suits", description: "Two-piece and three-piece suits made to your measurements. A tailor visits your home, hotel or office. Stitching from ₹8,000, fabric extra.",
    photo: PHOTO.collSuit, hero: [PHOTO.greySuit, PHOTO.threePiece], second: PHOTO.clientBlueSuit, gallery: [PHOTO.homeSuit, PHOTO.collSuit, PHOTO.collThreePiece],
    intro: "A suit is cut for the way you stand and for where you will wear it. The tailor measures you, shows you cloth and agrees the details before anything is cut.",
    styles: [
      { name: "Two-piece suit", line: "Jacket and trousers", price: "from ₹8,000", id: "two-piece", href: "/tailoring/two-piece-suits/" },
      { name: "Three-piece suit", line: "With a matching waistcoat", price: "from ₹9,999", id: "three-piece", href: "/tailoring/three-piece-suits/" },
    ],
    options: [{ name: "Lapels", line: "Notch for most days, peak for a more formal line" }, { name: "Buttons", line: "One, two or a double-breasted front" }, { name: "Vents", line: "None, one at the centre or two at the sides" }, { name: "Pockets", line: "Flap, jetted or patch" }, { name: "Fit", line: "Close, regular or relaxed" }, { name: "Lining", line: "Plain, patterned, or only half the jacket for hot days" }], cloth: "suiting",
    faqs: [{ q: "Should I choose a two-piece or a three-piece suit?", a: "A two-piece is easier to wear every day. A three-piece looks more formal and still looks finished with the jacket off, which suits a wedding or a long evening." }],
    related: ["waistcoats", "shirts", "tuxedos"],
  },
  {
    slug: "tuxedos", name: "Tuxedos", from: "₹9,999", title: "Bespoke Tuxedos for Evenings and Weddings",
    line: "Two-piece and three-piece tuxedos, fitted on you before they are finished.",
    seoTitle: "Bespoke tuxedos", description: "Two-piece and three-piece tuxedos made to your measurements, with a trial at your door. Stitching from ₹9,999, fabric extra.",
    photo: PHOTO.tuxedo, hero: [PHOTO.tuxedo], second: PHOTO.canvasChest, gallery: [PHOTO.homeTuxedo, PHOTO.collTuxedo, PHOTO.occasionEvening],
    intro: "A tuxedo differs from a suit in its satin: on the lapels, the buttons and often along the trouser leg. The rest is fit, and that is settled at the trial.",
    styles: [
      { name: "Two-piece tuxedo", line: "Jacket and trousers", price: "₹9,999" },
      { name: "Three-piece tuxedo", line: "With a waistcoat", price: "₹18,000" },
    ],
    options: [{ name: "Satin lapels", line: "Peak or shawl, faced in satin" }, { name: "Buttons", line: "Covered in the same satin" }, { name: "Lining", line: "Plain or patterned, seen only when the jacket opens" }, { name: "Trouser detailing", line: "A satin stripe along the outer seam" }], cloth: "suiting",
    faqs: [{ q: "When should I wear a tuxedo and not a suit?", a: "When the invitation says black tie, or at an evening wedding or reception. For daytime events a suit is the safer choice." }],
    related: ["suits", "waistcoats", "shirts"],
  },
  {
    slug: "blazers", name: "Blazers", from: "₹6,500", title: "Custom Blazers, Made to Your Measurements",
    line: "Wool, tweed and colour, to wear with trousers or denim.",
    seoTitle: "Custom blazer stitching", description: "Blazers made to your measurements, from Classic to full bespoke. Stitching from ₹6,500, fabric extra.",
    photo: PHOTO.greenBlazer, hero: [PHOTO.greenBlazer], second: PHOTO.hotelFitting, gallery: [PHOTO.collBlazer, PHOTO.homeBlazer, PHOTO.clientBlueJacket],
    intro: "A blazer has to work with trousers it was not made with, so cloth and length matter most. Bring the trousers you plan to wear it with to the fitting.",
    styles: [
      { name: "Blazer", line: "Classic or High-End", price: "from ₹6,500" },
      { name: "Sport jacket", line: "Tweed, wool and colour, cut like a blazer", price: "from ₹6,500", id: "sport-jackets", href: "/tailoring/sport-jackets/" },
      { name: "Semi-bespoke blazer", line: "Half-canvas", price: "₹16,000" },
      { name: "Full bespoke blazer", line: "Handmade", price: "₹35,000" },
    ],
    options: [{ name: "Lapels", line: "Notch or peak, narrow or wide" }, { name: "Pockets", line: "Patch for a relaxed look, flap for a smarter one" }, { name: "Buttons", line: "Horn, metal or matched to the cloth" }, { name: "Construction", line: "From Classic to a full bespoke jacket made by hand" }], cloth: "suiting",
    faqs: [{ q: "What is the difference between a blazer and a sport jacket?", a: "A blazer is usually one solid colour and a little smarter. A sport jacket uses textured or patterned cloth, such as tweed, and is more relaxed." }],
    related: ["trousers", "shirts", "suits"],
  },
  {
    slug: "shirts", name: "Shirts", from: "₹1,250", title: "Shirts Tailored to You",
    line: "Formal shirts with the collar, cuffs and fit you choose.",
    seoTitle: "Custom-tailored shirts", description: "Formal shirts made to your measurements from your own fabric or ours. Stitching from ₹1,250, fabric extra.",
    photo: PHOTO.collShirt, hero: [PHOTO.homeShirt], second: PHOTO.measureCollar, gallery: [PHOTO.collShirt, PHOTO.blueShirt, PHOTO.clientShirt],
    intro: "Collar, shoulder and sleeve decide whether a shirt fits. We measure all three on you, then you choose the collar and cuffs.",
    styles: [
      { name: "Classic shirt", line: "Made to your measurements", price: "₹1,250" },
      { name: "High-End shirt", line: "The higher tier", price: "₹1,850" },
    ],
    options: [{ name: "Collar", line: "Spread, semi-spread, point or band" }, { name: "Cuffs", line: "Button cuffs, or double cuffs for cufflinks" }, { name: "Placket", line: "A stitched front band, or a plain front" }, { name: "Fit", line: "Slim, regular or relaxed" }, { name: "Monogram", line: "Your initials on the cuff, pocket or tail" }], cloth: "shirting",
    faqs: [{ q: "Can you make a shirt from my own fabric?", a: "Yes. Keep it ready for the visit and the tailor checks that there is enough." }],
    related: ["trousers", "suits", "blazers"],
  },
  {
    slug: "trousers", name: "Trousers", from: "₹1,500", title: "Formal Trousers, Cut to Fit",
    line: "Made alone or to go with a jacket you already own.",
    seoTitle: "Custom formal trousers", description: "Formal trousers made to your measurements, on their own or to go with a jacket. Stitching from ₹1,500, fabric extra.",
    photo: PHOTO.trousers, hero: [PHOTO.homeTrousers], second: PHOTO.stitching, gallery: [PHOTO.collTrousers, PHOTO.flannelTrousers, PHOTO.trousers],
    intro: "Good trousers sit at the waist without a belt pulling them in, and fall straight to the shoe. Wear the shoes you will use most when you are measured.",
    styles: [
      { name: "Classic trousers", line: "Made to your measurements", price: "₹1,500" },
      { name: "High-End trousers", line: "The higher tier", price: "₹2,500" },
    ],
    options: [{ name: "Pleats", line: "Flat front, one pleat or two" }, { name: "Waistband", line: "With belt loops, or with side adjusters" }, { name: "Pockets", line: "Slanted or straight at the side" }, { name: "Bottom finish", line: "A plain hem or a turn-up" }], cloth: "suiting",
    faqs: [{ q: "Can you match trousers to a jacket I own?", a: "Show the jacket to the tailor at the visit. An exact match in the same cloth is rare, so a clear contrast often looks better." }],
    related: ["blazers", "shirts", "suits"],
  },
  {
    slug: "waistcoats", name: "Waistcoats", from: "₹4,000", title: "Waistcoats Made to Measure",
    line: "To complete a suit, or to wear on their own.",
    seoTitle: "Custom waistcoats", description: "Waistcoats made to your measurements, to match a suit or to wear alone. Stitching from ₹4,000, fabric extra.",
    photo: PHOTO.waistcoat, hero: [PHOTO.waistcoat], second: PHOTO.craft, gallery: [PHOTO.collWaistcoat, PHOTO.homeWaistcoat, PHOTO.waistcoat],
    intro: "A waistcoat should cover the trouser waistband and lie flat across the chest. We cut it to match your suit, or in a cloth of its own.",
    styles: [
      { name: "Classic waistcoat", line: "Made to your measurements", price: "₹4,000" },
      { name: "High-End waistcoat", line: "The higher tier", price: "₹6,000" },
    ],
    options: [{ name: "Neckline", line: "A V-neck, with or without lapels" }, { name: "Buttons", line: "Five or six, or a double-breasted front" }, { name: "Pockets", line: "Two or four, jetted or with a welt" }, { name: "Back fabric", line: "Lining cloth, or the same cloth as the front" }], cloth: "suiting",
    faqs: [{ q: "Can I add a waistcoat to a suit I already own?", a: "Yes. The same cloth is not always available, so many clients choose one that contrasts with the suit." }],
    related: ["suits", "nehru-jackets", "trousers"],
  },
  {
    slug: "jodhpuri-suits", name: "Jodhpuri Suits", from: "₹9,000", title: "Jodhpuri Suits for Ceremonies",
    line: "Closed-collar Jodhpuri and Prince suits for weddings and formal days.",
    seoTitle: "Jodhpuri suit tailor", description: "Jodhpuri and Prince suits made to your measurements for weddings and ceremonies. Stitching from ₹9,000, fabric extra.",
    photo: PHOTO.jodhpuri, hero: [PHOTO.homeJodhpuri], second: PHOTO.measureShoulder, gallery: [PHOTO.collJodhpuri, PHOTO.jodhpuri, PHOTO.occasionWeddings],
    intro: "The closed collar is the centre of a Jodhpuri suit, so it is measured with care: close to the neck, never tight. Buttons and finishing set how formal it looks.",
    styles: [
      { name: "Classic Jodhpuri or Prince suit", line: "Made to your measurements", price: "₹9,000" },
      { name: "High-End Jodhpuri or Prince suit", line: "The higher tier", price: "₹15,000" },
    ],
    options: [{ name: "Collar", line: "The height and how closely it sits" }, { name: "Buttons", line: "Metal, covered or matched to the cloth" }, { name: "Styling", line: "The front, the length and the chest pocket" }, { name: "Finishing", line: "Piping, lining and the trouser that goes with it" }], cloth: "suiting",
    faqs: [{ q: "Is a Jodhpuri suit only for weddings?", a: "No. In a dark, plain cloth it works for formal dinners and official events too." }],
    related: ["nehru-jackets", "tuxedos", "suits"],
  },
  {
    slug: "nehru-jackets", name: "Nehru Jackets", from: "₹4,000", title: "Nehru Jackets, Made to Measure",
    line: "A band collar, over a kurta or a shirt.",
    seoTitle: "Custom Nehru jackets", description: "Nehru jackets made to your measurements, to wear over a kurta or a shirt. Stitching from ₹4,000, fabric extra.",
    photo: PHOTO.nehru, hero: [PHOTO.nehru], second: PHOTO.samples, gallery: [PHOTO.collNehru, PHOTO.homeNehru, PHOTO.nehru],
    intro: "A Nehru jacket goes over a kurta for a festival and over a shirt for the office. Tell the tailor which you will wear more, since the fit differs.",
    styles: [
      { name: "Classic Nehru jacket", line: "Made to your measurements", price: "₹4,000" },
      { name: "High-End Nehru jacket", line: "The higher tier", price: "₹6,000" },
    ],
    options: [{ name: "Collar", line: "The height of the band" }, { name: "Pockets", line: "Jetted or patch, with a chest pocket if you like" }, { name: "Buttons", line: "Metal, wood or covered" }, { name: "Fabric", line: "Plain, textured or patterned" }], cloth: "suiting",
    faqs: [{ q: "Can I wear a Nehru jacket with trousers?", a: "Yes, over a plain shirt with tailored trousers." }],
    related: ["jodhpuri-suits", "waistcoats", "shirts"],
  },
  {
    slug: "two-piece-suits", name: "Two-Piece Suits", from: "₹8,000", title: "Custom Two-Piece Suits",
    line: "A jacket and trousers cut from one cloth, for the office and most occasions after it.",
    seoTitle: "Custom two-piece suits", description: "Custom two-piece suits measured at your home, hotel or office. Stitching ₹8,000 for Classic and ₹12,000 for High-End with GST, fabric extra.",
    photo: PHOTO.homeSuit, hero: [PHOTO.hero], second: PHOTO.measureSleeve, gallery: [PHOTO.collSuit, PHOTO.greySuit, PHOTO.clientBlueSuit],
    intro: "This is the suit to start with. In navy or mid grey it works for meetings, dinners and weddings, and the jacket and trousers can also be worn apart.",
    styles: [
      { name: "Classic two-piece suit", line: "Made to your measurements", price: "₹8,000" },
      { name: "High-End two-piece suit", line: "The higher tier", price: "₹12,000" },
    ],
    options: [{ name: "Lapels", line: "Notch is the usual choice; peak is dressier" }, { name: "Buttons", line: "Two is the standard front, one is sleeker" }, { name: "Vents", line: "Two at the sides move best when you sit" }, { name: "Pockets", line: "Flap for the office, jetted for the evening" }, { name: "Fit", line: "Close, regular or relaxed" }, { name: "Lining", line: "Plain or patterned, full or half" }], cloth: "suiting",
    faqs: [{ q: "Which colour should my first two-piece suit be?", a: "Navy or mid grey. Both go with white and pale blue shirts and with black or brown shoes, so one suit covers most days." }, { q: "Should I order a second pair of trousers?", a: "Trousers wear out before a jacket does, so a second pair in the same cloth keeps the suit in use for longer. Order it with the suit, while the cloth is available." }],
    related: ["three-piece-suits", "shirts", "blazers"],
  },
  {
    slug: "three-piece-suits", name: "Three-Piece Suits", from: "₹9,999", title: "Custom Three-Piece Suits",
    line: "Jacket, trousers and a matching waistcoat, for weddings and formal days.",
    seoTitle: "Custom three-piece suits", description: "Custom three-piece suits with a matching waistcoat, measured at your door. Stitching ₹9,999 for Classic and ₹14,000 for High-End with GST, fabric extra.",
    photo: PHOTO.collThreePiece, hero: [PHOTO.threePiece], second: PHOTO.measureChest, gallery: [PHOTO.collThreePiece, PHOTO.homeWaistcoat, PHOTO.collWaistcoat],
    intro: "The waistcoat keeps you looking finished when the jacket comes off. All three pieces are cut from the same cloth and fitted together, so the waistcoat covers the waistband and the jacket still closes cleanly over it.",
    styles: [
      { name: "Classic three-piece suit", line: "Made to your measurements", price: "₹9,999" },
      { name: "High-End three-piece suit", line: "The higher tier", price: "₹14,000" },
    ],
    options: [{ name: "Waistcoat", line: "Single or double-breasted, with or without lapels" }, { name: "Lapels", line: "Peak lapels suit the formality of three pieces" }, { name: "Buttons", line: "The jacket front and the waistcoat are chosen together" }, { name: "Pockets", line: "Jetted or flap" }, { name: "Fit", line: "The jacket needs room for the waistcoat" }, { name: "Lining", line: "It also shows on the back of the waistcoat" }], cloth: "suiting",
    faqs: [{ q: "Is a three-piece suit too warm for Mumbai?", a: "It can be outdoors. A lighter cloth helps, and so does leaving the waistcoat for the evening. The tailor brings samples in different weights." }, { q: "Can I wear the waistcoat on its own?", a: "Yes, over a shirt with the suit trousers or with trousers in another colour." }],
    related: ["two-piece-suits", "waistcoats", "tuxedos"],
  },
  {
    slug: "sport-jackets", name: "Sport Jackets", from: "₹6,500", title: "Made-to-Measure Sport Jackets",
    line: "Tweed, textured wool and colour, for days without a suit.",
    seoTitle: "Made-to-measure sport jackets", description: "Made-to-measure sport jackets in tweed, textured wool and colour, measured at your door. Stitching from ₹6,500 with GST, fabric extra.",
    photo: PHOTO.collSportJacket, hero: [PHOTO.redJacket], second: PHOTO.clientTweed, gallery: [PHOTO.collSportJacket, PHOTO.clientRedJacket, PHOTO.occasionCasual],
    intro: "A sport jacket is the relaxed one: softer in the shoulder, with texture or pattern in the cloth. It is made to be worn with trousers that do not match, from flannel to denim.",
    styles: [
      { name: "Classic sport jacket", line: "Made to your measurements", price: "₹6,500" },
      { name: "High-End sport jacket", line: "The higher tier", price: "₹9,500" },
      { name: "Semi-bespoke", line: "Half-canvas", price: "₹16,000" },
      { name: "Full bespoke", line: "Handmade", price: "₹35,000" },
    ],
    options: [{ name: "Lapels", line: "Notch, in a medium or wide cut" }, { name: "Pockets", line: "Patch or flap, with a ticket pocket if you like" }, { name: "Buttons", line: "Horn, leather or a contrasting colour" }, { name: "Construction", line: "Soft and light, or half canvas for more shape" }], cloth: "suiting",
    faqs: [{ q: "Can I wear a sport jacket to the office?", a: "Yes, where a suit is not expected. Choose a quiet pattern and wear it with tailored trousers and a plain shirt." }, { q: "Is tweed too heavy for Mumbai?", a: "Most tweed is made for cold weather, so it suits travel and air-conditioned rooms. For everyday wear here, ask to see textured cloth in a lighter weight." }],
    related: ["blazers", "trousers", "shirts"],
  },
];

export const garment = (slug: string): Garment => {
  const g = GARMENTS.find((x) => x.slug === slug);
  if (!g) throw new Error(`No such garment: ${slug}`);
  return g;
};

// The four occasion pages (section 8). `details` is what to settle with the tailor for that occasion.
export type Occasion = {
  slug: string; name: string; title: string; line: string; seoTitle: string; description: string; hero: Photo[]; second: Photo; gallery: Photo[];
  intro: string; outfits: { garment: string; line: string }[]; advice: Option[]; details: Option[]; faqs: Faq[];
};
export const OCCASIONS: Occasion[] = [
  {
    slug: "business-suits", name: "Business & Corporate", title: "Business Suits, Fitted at Your Office",
    line: "Suits, shirts and trousers for working days, measured between meetings.",
    seoTitle: "Custom business suits", description: "Business suits, formal shirts and trousers made to your measurements. The tailor comes to your office. Suit stitching from ₹8,000, fabric extra.",
    hero: [PHOTO.occasionBusiness], second: PHOTO.hotelFitting, gallery: [PHOTO.homeSuit, PHOTO.collShirt, PHOTO.collTrousers],
    intro: "Workwear earns its place by being worn often. Start with one suit you can wear every week, then add shirts and trousers that go with it.",
    outfits: [{ garment: "suits", line: "One navy or grey suit covers most working days" }, { garment: "shirts", line: "White and pale blue go with every suit" }, { garment: "trousers", line: "A second pair to wear with a blazer" }],
    advice: [{ name: "Colour", line: "Navy, charcoal and mid grey" }, { name: "Cloth", line: "Lighter wool blends for hot months and air-conditioned offices" }, { name: "Shirts", line: "White and pale blue, with a semi-spread collar" }],
    details: [{ name: "Lapels and buttons", line: "Notch lapels and two buttons stay right for years" }, { name: "Pockets", line: "Flap pockets, with one inside for a phone or cards" }, { name: "Lining", line: "Plain, or a colour only you see" }, { name: "Fit", line: "Room to sit, type and drive" }],
    faqs: [{ q: "Can the tailor come to my office?", a: "Yes. Tell us the address and a time that works, and we confirm the visit." }, { q: "Can you take orders for a team?", a: "Yes. Tell us how many people and the date you need them by. Bulk orders may need a partial advance." }],
  },
  {
    slug: "wedding-suits", name: "Weddings", title: "Wedding Suits for the Groom and Guests",
    line: "Tuxedos, three-piece suits and Jodhpuri suits, tried on before the day.",
    seoTitle: "Wedding suits for men", description: "Wedding tuxedos, three-piece suits and Jodhpuri suits made to your measurements, with a trial at your door. Stitching from ₹9,000, fabric extra.",
    hero: [PHOTO.occasionWeddings], second: PHOTO.jodhpuri, gallery: [PHOTO.homeJodhpuri, PHOTO.homeTuxedo, PHOTO.collThreePiece],
    intro: "Most weddings mean more than one outfit. Start from the ceremony, then choose what you will wear in the evening. Tell us the date first, so there is time for a trial.",
    outfits: [{ garment: "jodhpuri-suits", line: "For the ceremony" }, { garment: "tuxedos", line: "For the reception" }, { garment: "suits", line: "A three-piece for the groom or close family" }],
    advice: [{ name: "Colour", line: "Ivory and navy for the day, black or midnight blue for the evening" }, { name: "Cloth", line: "Lighter cloth for outdoor and summer events" }, { name: "Timing", line: "Order early enough for a trial and any adjustment" }],
    details: [{ name: "Buttons", line: "Metal or covered, to go with the jewellery and the stole" }, { name: "Lining", line: "A pattern or a colour from the wedding" }, { name: "Initials", line: "Ask about your initials or the date inside the jacket" }, { name: "Family", line: "Cloth and pocket squares that go together without matching" }],
    faqs: [{ q: "How early should I order a wedding suit?", a: "Standard orders are delivered within 7–10 days of order confirmation. Allow more time if several people or several outfits are involved." }, { q: "Can you make outfits for the family too?", a: "Yes. Everyone can be measured during the same visit." }],
  },
  {
    slug: "evening-wear", name: "Evening & Black Tie", title: "Evening Wear for Black Tie and Receptions",
    line: "Tuxedos and dinner jackets, cut for you and tried on at your door.",
    seoTitle: "Evening wear and black tie suits for men", description: "Tuxedos and dinner jackets made to your measurements for black tie, receptions and galas. Stitching from ₹9,999 with GST, fabric extra.",
    hero: [PHOTO.occasionEvening], second: PHOTO.canvasChest, gallery: [PHOTO.homeTuxedo, PHOTO.collTuxedo, PHOTO.collShirt],
    intro: "Read the invitation first. Black tie means a tuxedo with a bow tie. Where it only says formal, a dark suit is enough, and a tuxedo can feel like too much.",
    outfits: [{ garment: "tuxedos", line: "Black or midnight blue, with satin lapels" }, { garment: "waistcoats", line: "Worn low, under a dinner jacket" }, { garment: "shirts", line: "White, with double cuffs for cufflinks" }],
    advice: [{ name: "Colour", line: "Black, or midnight blue, which looks darker than black under evening light" }, { name: "Cloth", line: "Smooth wool with little shine, so the satin stands out" }, { name: "With it", line: "A black bow tie and plain black shoes" }],
    details: [{ name: "Lapels", line: "Peak for a sharper line, shawl for a softer one" }, { name: "Front", line: "One button, or double-breasted" }, { name: "Trousers", line: "A satin stripe and no belt loops" }, { name: "Shirt front", line: "Plain or pleated" }],
    faqs: [{ q: "What is the difference between a tuxedo and a dinner jacket?", a: "Mostly the word. Americans say tuxedo for the whole suit, and the British say dinner jacket. Some people also use dinner jacket for an ivory or coloured one worn with black trousers." }, { q: "Can I wear a black suit to a black tie event?", a: "It is better not to. Without satin lapels a black suit looks like office wear next to tuxedos." }],
  },
  {
    slug: "smart-casual", name: "Smart Casual", title: "Smart Casual Tailoring for Men",
    line: "Blazers, sport jackets and trousers that do not need a tie.",
    seoTitle: "Smart casual blazers and jackets for men", description: "Blazers, sport jackets and trousers made to your measurements for dinners, travel and relaxed offices. Stitching from ₹6,500 with GST, fabric extra.",
    hero: [PHOTO.occasionCasual], second: PHOTO.clientBlueJacket, gallery: [PHOTO.homeBlazer, PHOTO.collSportJacket, PHOTO.homeTrousers],
    intro: "Smart casual is mostly fit. A jacket that sits right on the shoulder looks dressed with an open collar, and even with denim.",
    outfits: [{ garment: "blazers", line: "Navy first, then a colour" }, { garment: "sport-jackets", line: "Texture or a quiet check" }, { garment: "trousers", line: "Grey, stone or olive, to wear with both" }],
    advice: [{ name: "Colour", line: "A dark jacket with lighter trousers, or the other way round" }, { name: "Cloth", line: "Linen blends and open-weave wool for heat, flannel and tweed for travel" }, { name: "With it", line: "A knitted polo, an open shirt or a fine sweater" }],
    details: [{ name: "Pockets", line: "Patch pockets make a jacket look relaxed" }, { name: "Lining", line: "Half-lined is cooler" }, { name: "Buttons", line: "Horn or a contrasting colour" }, { name: "Length", line: "A little shorter than a suit jacket" }],
    faqs: [{ q: "Can I wear a suit jacket as a blazer?", a: "Rarely well. Suit cloth is smoother, and its trousers are easily missed. A blazer is made in cloth that stands on its own." }, { q: "Which trousers go with a navy blazer?", a: "Mid grey works everywhere. Stone, olive and white are good for daytime." }],
  },
];

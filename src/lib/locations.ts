import { PHOTO, type Photo } from "./site";
import type { Faq } from "./faqs";

// The four service areas of the plan (23 Dec 2026, section 12). Pune is served by the
// Mumbai team, by appointment (homepage audit, 31 Dec 2026): never suggest a shop, workshop or tailor based there. TODO(client): the areas covered in each city, and local reviews.
export type Place = { slug: string; name: string; title: string; line: string; seoTitle: string; description: string; hero: Photo[]; intro: string; for: { name: string; line: string }[]; garments: string[]; faqs: Faq[] };

export const PLACES: Place[] = [
  {
    slug: "mumbai", name: "Mumbai", title: "A Tailor at Home in Mumbai", line: "Our master tailor visits homes, offices and hotels across the city with fabric samples.",
    seoTitle: "Tailor at home in Mumbai", description: "Doorstep tailoring in Mumbai: a tailor visits your home, hotel or office with fabric samples. Suits, tuxedos, blazers and shirts from our workshop in Sewri.",
    hero: [PHOTO.measureChest], intro: "Our workshop is in Sewri, so your garment is cut and stitched in the same city you are measured in. You skip the traffic; the tailor travels to you.",
    for: [{ name: "At home", line: "Evenings and weekends, up to 9 pm" }, { name: "At the office", line: "A meeting room and half an hour are enough to begin" }, { name: "At your hotel", line: "For visitors, with the trial planned around your stay" }],
    garments: ["suits", "tuxedos", "blazers", "shirts"],
    faqs: [{ q: "Do you have a shop in Mumbai?", a: "No. Our workshop is in Sewri, and the tailor comes to you with the fabric samples." }, { q: "Can you visit my hotel in Mumbai?", a: "Yes. Send us the hotel and your travel dates, and we plan the visit and the trial around them." }],
  },
  {
    slug: "navi-mumbai", name: "Navi Mumbai", title: "Men's Tailor in Navi Mumbai", line: "Be measured at home or at work, without crossing the bridge to a shop.",
    seoTitle: "Men's tailor in Navi Mumbai", description: "Doorstep tailoring in Navi Mumbai: suits, tuxedos, blazers and shirts measured at your home or office and delivered to your door.",
    hero: [PHOTO.measureShoulder], intro: "The visit covers fabric, measurements and design in one sitting. We return for the trial and again with the finished garment.",
    for: [{ name: "At home", line: "The whole family can be measured in one visit" }, { name: "At the office", line: "For you, or for a team that needs the same look" }, { name: "Weekends", line: "We visit 7 days a week" }],
    garments: ["shirts", "trousers", "suits", "blazers"],
    faqs: [{ q: "Is there an extra charge to visit Navi Mumbai?", a: "The home visit is ₹700, adjusted against your final invoice. We confirm your area when you book." }, { q: "Can you measure several people at my office in Navi Mumbai?", a: "Yes. Tell us how many people and the date you need the garments by." }],
  },
  {
    slug: "thane", name: "Thane", title: "Bespoke Suit Tailor in Thane", line: "Suits, blazers and shirts, measured at your home or office.",
    seoTitle: "Bespoke suit tailor in Thane", description: "Doorstep tailoring in Thane: a master tailor brings fabric samples to your home or office and delivers the finished garment to your door.",
    hero: [PHOTO.measureCollar], intro: "Choose the cloth at your own table and in your own light. Family members can be measured during the same visit.",
    for: [{ name: "At home", line: "See the cloth in the light you will wear it in" }, { name: "For a wedding", line: "The groom, his father and brothers in one sitting" }, { name: "At the office", line: "Measured between meetings" }],
    garments: ["suits", "jodhpuri-suits", "tuxedos", "nehru-jackets"],
    faqs: [{ q: "Can you measure a wedding party at home in Thane?", a: "Yes. Tell us how many people and the wedding date, so there is time for everyone's trial." }, { q: "Do you bring fabric to Thane?", a: "Yes. The tailor brings suiting and shirting samples, and you can also use your own cloth." }],
  },
  {
    slug: "pune", name: "Pune", title: "Bespoke Suits in Pune", line: "Home, hotel and office visits by appointment.",
    seoTitle: "Bespoke suits in Pune", description: "Bespoke suits, tuxedos and blazers in Pune, measured by appointment at your home, hotel or office and made in the Dononman workshop.",
    hero: [PHOTO.delivered], intro: "Our Mumbai-based tailoring team offers doorstep appointments in Pune. Share your location and preferred date so we can confirm availability.",
    for: [{ name: "At home", line: "By appointment, with fabric samples" }, { name: "At the office", line: "One visit for you or for several colleagues" }, { name: "At your hotel", line: "If you are in the city for work or a wedding" }],
    garments: ["suits", "blazers", "tuxedos", "jodhpuri-suits"],
    faqs: [{ q: "How far ahead should I book a visit in Pune?", a: "As early as you can. Send your area and the date you need the garment, and we confirm when the tailor can come." }, { q: "Where are garments for Pune made?", a: "In our own workshop in Sewri, Mumbai, like every Dononman garment." }],
  },
];

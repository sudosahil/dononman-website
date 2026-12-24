import { PHOTO, type Photo } from "./site";

// The four service areas of the plan (23 Dec 2026, section 12). The plan lists Pune as a primary location; the old site's
// terms name only Mumbai, Navi Mumbai and Thane. TODO(client): the areas covered in each city, and local reviews.
export type Place = { slug: string; name: string; title: string; line: string; seoTitle: string; description: string; hero: Photo[]; intro: string };

export const PLACES: Place[] = [
  {
    slug: "mumbai", name: "Mumbai", title: "A tailor at home in Mumbai", line: "Our master tailor visits homes, offices and hotels across the city with fabric samples.",
    seoTitle: "Tailor at home in Mumbai", description: "Doorstep tailoring in Mumbai: a tailor visits your home, hotel or office with fabric samples. Suits, tuxedos, blazers and shirts from our workshop in Sewri.",
    hero: [PHOTO.fittingWide], intro: "Our workshop is in Sewri, so your garment is cut and stitched in the same city you are measured in. You skip the traffic; the tailor travels to you.",
  },
  {
    slug: "navi-mumbai", name: "Navi Mumbai", title: "Men's tailor in Navi Mumbai", line: "Be measured at home or at work, without crossing the bridge to a shop.",
    seoTitle: "Men's tailor in Navi Mumbai", description: "Doorstep tailoring in Navi Mumbai: suits, tuxedos, blazers and shirts measured at your home or office and delivered to your door.",
    hero: [PHOTO.measureShoulder], intro: "The visit covers fabric, measurements and design in one sitting. We return for the trial and again with the finished garment.",
  },
  {
    slug: "thane", name: "Thane", title: "Bespoke suit tailor in Thane", line: "Suits, blazers and shirts, measured at your home or office.",
    seoTitle: "Bespoke suit tailor in Thane", description: "Doorstep tailoring in Thane: a master tailor brings fabric samples to your home or office and delivers the finished garment to your door.",
    hero: [PHOTO.samples], intro: "Choose the cloth at your own table and in your own light. Family members can be measured during the same visit.",
  },
  {
    slug: "pune", name: "Pune", title: "Bespoke suits in Pune", line: "Home, hotel and office visits by appointment.",
    seoTitle: "Bespoke suits in Pune", description: "Bespoke suits, tuxedos and blazers in Pune, measured by appointment at your home, hotel or office and made in the Dononman workshop.",
    hero: [PHOTO.craft], intro: "Visits in Pune are by appointment. Tell us your area and the date you need the garment, and we confirm when the tailor can come.",
  },
];

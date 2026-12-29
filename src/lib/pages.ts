import { GARMENTS, OCCASIONS } from "./garments";
import { PLACES } from "./locations";

// Every page of the site except the thank-you page. The XML and the HTML sitemap both read it.
export const PAGE_GROUPS: { title: string; pages: (readonly [href: string, label: string])[] }[] = [
  { title: "Dononman", pages: [["/", "Home"], ["/about-dononman/", "About Dononman"], ["/client-transformations/", "Client Stories"], ["/sustainability/", "Sustainability"]] },
  { title: "Our Collection", pages: [["/tailoring/", "All Garments"], ...GARMENTS.map((g) => [`/tailoring/${g.slug}/`, g.name] as const), ...OCCASIONS.map((o) => [`/occasions/${o.slug}/`, o.seoTitle] as const)] },
  { title: "The Service", pages: [["/how-it-works/", "How It Works"], ["/fabrics-craft/", "Fabrics and Craft"], ["/pricing/", "Pricing"], ["/international-clients/", "International Clients"], ["/locations/", "Service Locations"], ...PLACES.map((p) => [`/locations/${p.slug}/`, p.name] as const)] },
  { title: "Help", pages: [["/book/", "Request a Home Fitting"], ["/get-in-touch/", "Contact Us"], ["/faqs/", "FAQs"], ["/privacy-return-policy/", "Privacy and Returns"], ["/terms-and-conditions/", "Terms and Conditions"], ["/cancellation-refund-policy/", "Cancellation and Refunds"], ["/sitemap/", "Sitemap"]] },
];

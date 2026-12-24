import { GARMENTS, OCCASIONS } from "./garments";
import { PLACES } from "./locations";

// Every page of the site except the thank-you page. The XML and the HTML sitemap both read it.
export const PAGE_GROUPS: { title: string; pages: (readonly [href: string, label: string])[] }[] = [
  { title: "Dononman", pages: [["/", "Home"], ["/about-dononman/", "About Dononman"], ["/client-transformations/", "Client stories"], ["/sustainability/", "Sustainability"]] },
  { title: "Our collection", pages: [["/tailoring/", "All garments"], ...GARMENTS.map((g) => [`/tailoring/${g.slug}/`, g.name] as const), ...OCCASIONS.map((o) => [`/occasions/${o.slug}/`, o.seoTitle] as const)] },
  { title: "The service", pages: [["/how-it-works/", "How it works"], ["/fabrics-craft/", "Fabrics and craft"], ["/pricing/", "Pricing"], ["/international-clients/", "International clients"], ["/locations/", "Service locations"], ...PLACES.map((p) => [`/locations/${p.slug}/`, p.name] as const)] },
  { title: "Help", pages: [["/book/", "Request a home fitting"], ["/get-in-touch/", "Contact us"], ["/faqs/", "FAQs"], ["/privacy-return-policy/", "Privacy and returns"], ["/terms-and-conditions/", "Terms and conditions"], ["/cancellation-refund-policy/", "Cancellation and refunds"], ["/sitemap/", "Sitemap"]] },
];

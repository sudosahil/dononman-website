// The questions of the team's plan (23 Dec 2026, section 19). Answers use only what Dononman has published or confirmed.
// The express charge comes from the terms and the express page of dononman.com (read 30 Dec 2026).
// TODO(client): confirm that charge, how many trials are included, and what happens to the ₹700 when no order is placed.
// link: words of the answer that lead to a page, so the visible text and the FAQ schema stay the same.
export type Faq = { q: string; a: string; link?: { on: string; href: string } };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const FAQ_GROUPS: FaqGroup[] = [
  { id: "general", title: "The Home Fitting", items: [
    { q: "How does doorstep tailoring work?", a: "Request a home fitting and our master tailor will visit you with fabric samples, take your measurements and help you choose your design. We then tailor your garment in our workshop, arrange a trial and deliver it to your doorstep." },
    { q: "Which locations do you serve?", a: "We offer doorstep tailoring in Mumbai, Navi Mumbai, Thane and Pune. Share your area or PIN code so we can confirm appointment availability." },
    { q: "Do you visit homes, offices and hotels?", a: "Yes, all three. Tell us the address when you book." },
    { q: "How do I schedule an appointment?", a: "Use the request form, call us or write on WhatsApp. We confirm a day and a time with you." },
  ] },
  { id: "pricing", title: "Prices", items: [
    { q: "How much does it cost to have a suit tailored in Mumbai?", a: "Stitching charges start at ₹8,000 for a two-piece suit and ₹9,999 for a three-piece suit. The final price depends on your fabric selection and tailoring option. All stitching charges include GST.", link: { on: "Stitching charges", href: "/pricing/" } },
    { q: "Is fabric included in the stitching charges?", a: "No. Suiting fabrics range from ₹1,200 to ₹13,000 per metre, while shirting fabrics range from ₹1,100 to ₹4,500 per metre. You can also provide your own fabric." },
    { q: "How much is the home visit?", a: "₹700. It is adjusted against your final invoice when you order." },
    { q: "What happens if I do not place an order?", a: "The ₹700 covers the master tailor's visit. It comes off the final invoice, so it is only adjusted when you order." },
    { q: "Are there any additional charges?", a: "Your quotation is the stitching charge, the fabric and any extras you ask for. You see it before you confirm the order." },
    { q: "How do I pay?", a: "By cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance." },
  ] },
  { id: "garments", title: "Garments and Fabric", items: [
    { q: "Can I provide my own fabric?", a: "Yes. Bring your own, or choose from our collection during the visit." },
    { q: "Do you offer both bespoke and made-to-measure tailoring?", a: "Yes. Dononman offers both bespoke and made-to-measure tailoring. Our master tailor will guide you through the available options based on your requirements, preferences and budget.", link: { on: "available options", href: "/fabrics-craft/" } },
    { q: "What is the difference between bespoke and made-to-measure?", a: "Made-to-measure adjusts an existing pattern to your measurements. Bespoke is cut from a pattern drawn for you, with more handwork and fittings." },
    { q: "What fabrics are available?", a: "Suiting and shirting fabrics across a range of prices. The premium brands we use are Vitale Barberis Canonico, Reda, Dormeuil, Drago, Loro Piana, Holland & Sherry, Scabal and Roberto Nesta. The tailor brings samples to the visit, so you choose with the cloth in your hand." },
    { q: "Can I customise the design of my suit?", a: "Yes. You can personalise your suit by choosing the fabric, lapels, buttons, lining, pockets and other finishing details with guidance from our master tailor.", link: { on: "finishing details", href: "/fabrics-craft/" } },
    { q: "Can I choose my own buttons, lining and lapels?", a: "Yes. You agree the fabric, lapel, buttons, lining and finishing with the tailor during the visit." },
    { q: "Can I share a reference photograph?", a: "Yes. Send it on WhatsApp with your request, or show it to the tailor at the visit." },
  ] },
  { id: "delivery", title: "Timing and Delivery", items: [
    { q: "How long does tailoring take?", a: "Standard orders are delivered within 7–10 days of order confirmation." },
    { q: "Is express tailoring available?", a: "Yes, in 3 days for select garments, depending on the fabric and the design. Ask for it when you book, and we confirm whether it is possible. Express adds 10% to the total bill, with no express charge on orders above ₹30,000." },
    { q: "How many trials are included?", a: "Every order has a trial at your door before the garment is finished. If the fit still needs a change after delivery, we offer complimentary alterations for seven days." },
    { q: "Are alterations included after delivery?", a: "Yes. We offer complimentary alterations for seven days after delivery." },
    { q: "Is doorstep delivery included?", a: "Yes. We bring the finished garment to your door." },
  ] },
  { id: "international", title: "Visitors from Abroad", items: [
    { q: "Can I schedule an appointment before arriving in India?", a: "Yes. Send us your travel dates and hotel on WhatsApp, and we plan the visit around them." },
    { q: "Do you provide hotel fittings?", a: "Yes. The tailor comes to your hotel with fabric samples." },
    { q: "Can my suit be completed during my stay?", a: "Standard orders are delivered within 7–10 days of order confirmation, and express takes 3 days for select garments. Tell us your departure date first, so we can confirm whether there is time." },
    { q: "Can I book with an international mobile number?", a: "Yes. WhatsApp with your country code works best." },
  ] },
];

const all = FAQ_GROUPS.flatMap((g) => g.items);
const pick = (...qs: string[]): Faq[] => qs.map((q) => {
  const f = all.find((x) => x.q === q);
  if (!f) throw new Error(`No such question: ${q}`);
  return f;
});

export const FAQ_HOME = pick("How does doorstep tailoring work?", "Which locations do you serve?", "Is fabric included in the stitching charges?", "How long does tailoring take?", "Are alterations included after delivery?", "How much does it cost to have a suit tailored in Mumbai?", "Do you offer both bespoke and made-to-measure tailoring?", "Can I customise the design of my suit?");
export const FAQ_VISIT = pick("Do you visit homes, offices and hotels?", "How much is the home visit?", "Can I provide my own fabric?", "How long does tailoring take?", "Is express tailoring available?", "How many trials are included?", "Are alterations included after delivery?");
export const FAQ_PRICES = FAQ_GROUPS[1].items;
export const FAQ_FABRIC = FAQ_GROUPS[2].items;
export const FAQ_ABROAD = [...FAQ_GROUPS[4].items, ...pick("How do I pay?")];
export const FAQ_BESPOKE = pick("What is the difference between bespoke and made-to-measure?", "How many trials are included?", "Can I share a reference photograph?", "How long does tailoring take?");
export const FAQ_WORKSHOP = pick("How long does tailoring take?", "How many trials are included?", "Can I provide my own fabric?", "Are alterations included after delivery?");

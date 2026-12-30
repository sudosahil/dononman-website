// The questions of the team's plan (23 Dec 2026, section 19). Answers use only what Dononman has published or confirmed.
// The express charge comes from the terms and the express page of dononman.com (read 30 Dec 2026).
// TODO(client): confirm that charge, how many trials are included, and what happens to the ₹700 when no order is placed.
export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const FAQ_GROUPS: FaqGroup[] = [
  { id: "general", title: "The Home Fitting", items: [
    { q: "How does doorstep tailoring work?", a: "You request a fitting. Our master tailor visits with fabric samples, measures you and agrees the design. The garment is made in our workshop, fitted on you at a trial and delivered to your door." },
    { q: "Which locations do you cover?", a: "Mumbai, Navi Mumbai, Thane and Pune. Give us your area or PIN code and we confirm the visit." },
    { q: "Do you visit homes, offices and hotels?", a: "Yes, all three. Tell us the address when you book." },
    { q: "How do I schedule an appointment?", a: "Use the request form, call us or write on WhatsApp. We confirm a day and a time with you." },
  ] },
  { id: "pricing", title: "Prices", items: [
    { q: "How much does a custom suit cost?", a: "Stitching for a two-piece suit is ₹8,000 for Classic and ₹12,000 for High-end, including GST. The fabric you choose is added to that." },
    { q: "Is fabric included in the stitching charge?", a: "No. Suiting fabric costs ₹1,200 to ₹13,000 a metre and shirting ₹1,100 to ₹4,500 a metre. You can also use your own." },
    { q: "How much is the home visit?", a: "₹700. It is adjusted against your final invoice when you order." },
    { q: "What happens if I do not place an order?", a: "The ₹700 covers the master tailor's visit. It comes off the final invoice, so it is only adjusted when you order." },
    { q: "Are there any additional charges?", a: "Your quotation is the stitching charge, the fabric and any extras you ask for. You see it before you confirm the order." },
    { q: "How do I pay?", a: "By cash, UPI or online transfer. Premium fabrics and bulk orders may need a partial advance." },
  ] },
  { id: "garments", title: "Garments and Fabric", items: [
    { q: "Can I provide my own fabric?", a: "Yes. Bring your own, or choose from our collection during the visit." },
    { q: "What is the difference between bespoke and made-to-measure?", a: "Made-to-measure adjusts an existing pattern to your measurements. Bespoke is cut from a pattern drawn for you, with more handwork and fittings." },
    { q: "What fabrics are available?", a: "Suiting and shirting fabrics across a range of prices. The premium brands we use are Vitale Barberis Canonico, Reda, Dormeuil, Drago, Loro Piana, Holland & Sherry, Scabal and Roberto Nesta. The tailor brings samples to the visit, so you choose with the cloth in your hand." },
    { q: "Can I customise my suit?", a: "Yes. The lapels, buttons, vents, pockets, fit and lining are all agreed with you, and so are the waistband and hem of the trousers." },
    { q: "Can I choose my own buttons, lining and lapels?", a: "Yes. You agree the fabric, lapel, buttons, lining and finishing with the tailor during the visit." },
    { q: "Can I share a reference photograph?", a: "Yes. Send it on WhatsApp with your request, or show it to the tailor at the visit." },
  ] },
  { id: "delivery", title: "Timing and Delivery", items: [
    { q: "How long does tailoring take?", a: "Standard orders take 7 to 10 days." },
    { q: "Is express tailoring available?", a: "Yes, in 3 days for select garments, depending on the fabric and the design. Ask for it when you book, and we confirm whether it is possible. Express adds 10% to the total bill, with no express charge on orders above ₹30,000." },
    { q: "How many trials are included?", a: "Every order has a trial at your door before the garment is finished. If the fit still needs a change after delivery, alterations are free for 7 days." },
    { q: "Are alterations included?", a: "Yes. Alterations are free for 7 days after delivery." },
    { q: "Is doorstep delivery included?", a: "Yes. We bring the finished garment to your door." },
  ] },
  { id: "international", title: "Visitors from Abroad", items: [
    { q: "Can I schedule an appointment before arriving in India?", a: "Yes. Send us your travel dates and hotel on WhatsApp, and we plan the visit around them." },
    { q: "Do you provide hotel fittings?", a: "Yes. The tailor comes to your hotel with fabric samples." },
    { q: "Can my suit be completed during my stay?", a: "Standard orders take 7 to 10 days, and express takes 3 days for select garments. Tell us your departure date first." },
    { q: "Can I book with an international mobile number?", a: "Yes. WhatsApp with your country code works best." },
  ] },
];

const all = FAQ_GROUPS.flatMap((g) => g.items);
const pick = (...qs: string[]): Faq[] => qs.map((q) => {
  const f = all.find((x) => x.q === q);
  if (!f) throw new Error(`No such question: ${q}`);
  return f;
});

export const FAQ_HOME = pick("How does doorstep tailoring work?", "Which locations do you cover?", "Is fabric included in the stitching charge?", "How long does tailoring take?", "Are alterations included?");
export const FAQ_VISIT = pick("Do you visit homes, offices and hotels?", "How much is the home visit?", "Can I provide my own fabric?", "How long does tailoring take?", "Is express tailoring available?", "How many trials are included?", "Are alterations included?");
export const FAQ_PRICES = FAQ_GROUPS[1].items;
export const FAQ_FABRIC = FAQ_GROUPS[2].items;
export const FAQ_ABROAD = [...FAQ_GROUPS[4].items, ...pick("How do I pay?")];
export const FAQ_BESPOKE = pick("What is the difference between bespoke and made-to-measure?", "How many trials are included?", "Can I share a reference photograph?", "How long does tailoring take?");
export const FAQ_WORKSHOP = pick("How long does tailoring take?", "How many trials are included?", "Can I provide my own fabric?", "Are alterations included?");

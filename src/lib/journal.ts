import fs from "node:fs";
import path from "node:path";
import index from "@/content/journal/index.json";

// The articles moved from the old WordPress site, each at its old address (scripts/import-journal.mjs).
export type Post = (typeof index)[number];
export const POSTS: Post[] = index;

const DIR = path.join(process.cwd(), "src/content/journal");
const plain = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim();

// The article's HTML with an id on every h2, and the list of those headings for the contents.
export function readPost(slug: string): { html: string; headings: { id: string; text: string }[] } {
  const headings: { id: string; text: string }[] = [];
  const html = fs.readFileSync(path.join(DIR, `${slug}.html`), "utf8").replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const id = `part-${headings.length + 1}`;
    headings.push({ id, text: plain(inner) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, headings };
}

// The plan's categories (section 16), decided by the words in the address; the first that matches wins.
const RULES: [string, string, RegExp][] = [
  ["pricing", "Pricing Guides", /cost/],
  ["visitors", "International Visitors", /foreign|tourist|international-travellers|^bespoke-suit-in-mumbai$|at-your-hotel|nri-|nris/],
  ["fabric", "Fabric Guides", /fabric|linen/],
  ["weddings", "Wedding Fashion", /wedding-outfit|wedding-groom|wedding-suits-for-men|tuxedo-suit$/],
  ["business", "Business Fashion", /office-suits|corporate/],
  ["education", "Tailoring Education", /made-to-measure-vs|bespoke-clothing|fit-matters|ready-made|consider-custom/],
  ["buying", "Suit Buying Guides", /how-to-choose|7-signs|top-5-qualities|5-reasons|choose-dononman|rescued/],
  ["style", "Style Guides", /in-style|fashion|stylish/],
  ["local", "Local Guides", /./],
];
export const categoryOf = (slug: string) => RULES.find(([, , re]) => re.test(slug))!;
export const CATEGORIES = RULES.map(([id, name]) => ({ id, name, posts: POSTS.filter((p) => categoryOf(p.slug)[0] === id) })).filter((c) => c.posts.length);

export function related(slug: string, n = 3): Post[] {
  const group = CATEGORIES.find((c) => c.id === categoryOf(slug)[0])!.posts.filter((p) => p.slug !== slug);
  return [...group, ...POSTS.filter((p) => p.slug !== slug && !group.includes(p))].slice(0, n);
}

// The service pages an article leads to, by the words in its address: one for the garment or occasion, one for the place.
const SERVICES: [RegExp, string, string][] = [
  [/foreign|tourist|international|hotel|nri|palace|regis|ritz|marriott|lalit/, "/international-clients/", "For International Clients"],
  [/tuxedo/, "/tailoring/tuxedos/", "See Tuxedos"], [/wedding/, "/occasions/wedding-suits/", "See Wedding Suits"],
  [/business|corporate|office|power-suits/, "/occasions/business-suits/", "See Business Suits"],
  [/fabric|linen/, "/fabrics/", "See Our Fabrics"], [/made-to-measure/, "/made-to-measure-tailoring/", "Made-to-Measure Tailoring"],
  [/navi-mumbai/, "/locations/navi-mumbai/", "Tailoring in Navi Mumbai"], [/thane/, "/locations/thane/", "Tailoring in Thane"],
  [/pune/, "/locations/pune/", "Tailoring in Pune"], [/bespoke/, "/bespoke-tailoring/", "Bespoke Tailoring"],
  [/mumbai|bombay|andheri|parel|bkc|lodha|altamount|carmichael|antilia/, "/locations/mumbai/", "Tailoring in Mumbai"],
  [/./, "/tailoring/", "See Our Collection"],
];
export const serviceFor = (slug: string) => SERVICES.filter(([re]) => re.test(slug)).slice(0, 2).map(([, href, label]) => [href, label] as const);

// The three guides at the top of the journal, one each for cloth, work and weddings.
export const FEATURED = ["linen-vs-wool-suit-pune", "office-suits-for-men", "pune-wedding-groom-outfit"].map((slug) => POSTS.find((p) => p.slug === slug)!);

export const longDate = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

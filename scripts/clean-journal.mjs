// Run after scripts/import-journal.mjs: node scripts/clean-journal.mjs
// Takes out of the migrated articles what the website may not say: "No.1" rankings, ratings and client counts nobody has
// verified, "luxurious", "glamorous" and "world-class", and an offer of free visits (the visit costs ₹700). Links to
// Google result pages keep their words and lose the link. Running it twice changes nothing more.
import fs from "node:fs";

const DIR = "src/content/journal";
const RANK = "(?:no\\.?\\s?1|#1)";
const like = (sample, word) => (/^[A-Z]/.test(sample) ? word[0].toUpperCase() + word.slice(1) : word);

const RULES = [
  [/<a href="https:\/\/www\.google\.com\/search[^"]*"[^>]*>([\s\S]*?)<\/a>/g, "$1"],
  // ratings and counts: whole items first, then the clause inside a sentence
  [/<li>(?:<strong>)?(?:15\+ years of tailoring experience|1000\+ satisfied corporate clients|500\+ 5-star reviews[^<]*)(?:<\/strong>)?<\/li>\s*/gi, ""],
  [/<p>(?:Dononman|The brand)(?: also)? (?:holds|has) a(?: |&nbsp;)<strong>4\.9★ Google rating with 200\+ verified reviews<\/strong>[^<]*<\/p>\s*/g, ""],
  [/With a (?:<strong>)?4\.9★ (?:Google )?rating (?:and|with) 200\+ verified (?:clients|reviews)(?:<\/strong>)?, (\w)/g, (_, c) => c.toUpperCase()],
  [/, a 4\.9★ rating,? (?:and|backed by) 200\+ verified (?:clients|reviews)/g, ""],
  [/<p>The brand has a <strong>4\.9★ Google rating with 200\+ verified reviews<\/strong>[\s\S]*?<\/p>\s*/g, ""],
  [/<p>The brand has a\s*(?:<strong>)?Google rating with 200\+ verified reviews[\s\S]*?<\/p>\s*/g, ""],
  [/Makes a Tailor “No\.1”/g, "Makes a Tailor Stand Out"],
  [/<strong>4\.9★ from 200\+ reviews<\/strong>, /g, ""],
  [/⭐?\s*(?:Rated )?4\.9★(?: Rated)?(?: on Google)?(?: ?\| ?200\+ (?:Elite )?(?:Reviews|Clients))?(?: ?\| ?)?/g, ""],
  [/<(p|strong)>\s*<\/\1>\s*/g, ""], [/<p><strong><\/strong><\/p>\s*/g, ""],
  // rankings
  [/Why Dononman is Ranked the No\.1 /g, "Why Choose Dononman as Your "],
  [/Why Dononman is Often Ranked Among the Best/g, "Why Clients Choose Dononman"],
  [new RegExp(`Why Dononman is ${RANK}(?=\\W)`, "gi"), "Why Choose Dononman"],
  [new RegExp(`Makes Dononman ${RANK} in`, "gi"), "Makes Dononman Different in"],
  [new RegExp(`\\b(best) ${RANK}(?=\\W)`, "gi"), "$1"],
  [new RegExp(`${RANK} (choice)`, "gi"), (_, w) => `${like(w, "preferred")} ${w}`],
  [new RegExp(`\\b(the(?: <[^>]+>)*) ?${RANK} (?=[“"]?(\\w))`, "gi"), (_, the, next) => `${the}${the.endsWith(">") ? "" : " "}${like(next, "right")} `],
  [new RegExp(`${RANK} `, "gi"), ""], [new RegExp(`(\\w) ${RANK}(?=\\W)`, "gi"), "$1"],
  // Dononman has no shop, in Pune or anywhere
  [/catering to both in-store visits and home consultations for premium clients/g, "with consultations at your home, hotel or office by appointment"],
  // words
  [/\bluxurious (craftsmanship|tailoring)/gi, "fine $1"],
  [/\bluxurious\b/gi, (m) => like(m, "refined")], [/\bglamorous\b/gi, (m) => like(m, "elegant")],
  [/\bworld-class (?=mills)/gi, "Fine "], [/\bworld-class\b/gi, (m) => like(m, "excellent")], [/\ba excellent/g, "an excellent"],
  [/\b(a|your) free (consultation|doorstep consultation|doorstep appointment)/gi, "$1 $2"],
  [/Book Your Free Consultation/g, "Book Your Consultation"],
];
const clean = (s) => RULES.reduce((t, [from, to]) => t.replace(from, to), s);
const cleanTitle = (s) => clean(s).replace(/\s*[|–—-]\s*Dononman\s*$/, "").replace(/\s*[–-]\s*Dononman(?= \|)/, "").replace(/\s*\|\s*Dononman Tailor Mumbai$/, "").replace(/^[^\p{L}\p{N}“"]+/u, "").replace(/^([^(]*)\)$/, "$1").replace(/\s{2,}/g, " ").replace(/^best /, "Best ").replace(/^luxury/, "Luxury").trim();

let changed = 0;
for (const f of fs.readdirSync(DIR).filter((n) => n.endsWith(".html"))) {
  const before = fs.readFileSync(`${DIR}/${f}`, "utf8"), after = clean(before);
  if (after !== before) { fs.writeFileSync(`${DIR}/${f}`, after); changed++; }
}
const index = JSON.parse(fs.readFileSync(`${DIR}/index.json`, "utf8"));
const seen = new Map();
for (const p of index) {
  p.title = cleanTitle(p.title); p.seoTitle = cleanTitle(p.seoTitle); p.description = clean(p.description);
  if (seen.has(p.seoTitle)) { // two old articles can end with one title: the later one says which part of the range it is
    const other = seen.get(p.seoTitle);
    p.seoTitle = p.title !== other.title ? p.title : `${p.seoTitle} (${new Date(p.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" })})`;
  }
  seen.set(p.seoTitle, p);
}
fs.writeFileSync(`${DIR}/index.json`, `${JSON.stringify(index, null, 2)}\n`);
console.log(`${changed} of ${index.length} articles cleaned`);

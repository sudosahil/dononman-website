// Checks the export in out/: every link and image resolves, every page has one h1, a title and a description, every
// redirect ends on a real page, and every address in the client's URL list is served or redirected.
// node scripts/check-site.mjs [file with one old address a line]
import fs from "node:fs";
import path from "node:path";

const files = fs.readdirSync("out", { recursive: true }).map((f) => f.replaceAll("\\", "/"));
const has = new Set(files);
const pages = files.filter((f) => f.endsWith("index.html") && !/^(404|_not-found)\//.test(f) && !f.startsWith("assets/"));
const redirects = JSON.parse(fs.readFileSync("vercel.json", "utf8")).redirects.filter((r) => !r.has);
const map = new Map(redirects.filter((r) => !r.source.includes(":")).map((r) => [r.source, r.destination]));
const served = (p) => has.has(path.posix.join(p.slice(1), p.endsWith("/") ? "index.html" : "")) || p === "/";
const bad = new Set(), titles = new Map();
const html = new Map(pages.map((f) => [`/${f.replace(/index\.html$/, "")}`, fs.readFileSync(`out/${f}`, "utf8")]));
const linked = new Set(["/"]);

for (const [url, h] of html) {
  const body = h.replace(/<script[\s\S]*?<\/script>/g, "");
  const n = (body.match(/<h1[\s>]/g) ?? []).length;
  if (n !== 1) bad.add(`${url}: ${n} h1`);
  const title = h.match(/<title>([^<]*)/)?.[1];
  const demo = url.startsWith("/demo/");
  if (!title) bad.add(`${url}: no title`);
  else if (titles.has(title)) bad.add(`${url}: same title as ${titles.get(title)}`);
  titles.set(title, url);
  if (!demo && url !== "/thank-you/" && !h.includes(`rel="canonical" href="https://dononman.com${url}"`)) bad.add(`${url}: canonical`);
  if (!demo && !/<meta name="description" content="[^"]{20,}/.test(h)) bad.add(`${url}: description`);
  for (const m of body.matchAll(/<(?:a|img|link|source|video)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const [p, hash] = m[1].replaceAll("&amp;", "&").split("#");
    if (/^(https?:|mailto:|tel:|data:)/.test(p)) continue;
    const at = p === "" ? url : p.split("?")[0];
    if (p !== "") linked.add(at);
    if (map.has(at)) bad.add(`${url}: links to the redirected ${at}`);
    else if (!served(at)) bad.add(`${url}: broken ${m[1]}`);
    else if (hash && html.has(at) && !html.get(at).includes(`id="${hash}"`)) bad.add(`${url}: no #${hash} on ${at}`);
  }
  for (const m of body.matchAll(/srcSet="([^"]+)"/gi)) for (const c of m[1].split(",")) if (!served(c.trim().split(" ")[0])) bad.add(`${url}: broken ${c.trim()}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { bad.add(`${url}: schema does not parse`); } }
}
for (const [from, to] of map) {
  if (served(from)) bad.add(`redirect ${from} hides a page`);
  if (!served(to.split("#")[0]) || map.has(to)) bad.add(`redirect ${from} → ${to} does not end on a page`);
}
for (const url of html.keys()) if (!linked.has(url) && !/^\/(demo|thank-you|404|_not-found)/.test(url)) bad.add(`${url}: no page links here`);
const xml = fs.readFileSync("out/sitemap.xml", "utf8");
for (const m of xml.matchAll(/<loc>https:\/\/dononman\.com([^<]*)/g)) if (!served(m[1])) bad.add(`sitemap: ${m[1]}`);

let list = "";
if (process.argv[2]) {
  const old = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).filter(Boolean).map((u) => new URL(u).pathname);
  const kept = old.filter(served), moved = old.filter((p) => map.has(p));
  for (const p of old) if (!served(p) && !map.has(p)) bad.add(`old address lost: ${p}`);
  list = `; old addresses: ${old.length}, ${kept.length} kept, ${moved.length} redirected`;
}
console.log(`${html.size} pages, ${map.size} redirects${list}; ${bad.size} problems`);
for (const b of [...bad].slice(0, 60)) console.log(" ", b);
process.exitCode = bad.size ? 1 : 0;

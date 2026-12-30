// Copies the articles of the old WordPress site (dononman.com) into src/content/journal/, so each keeps its URL.
// Run again just before launch to pick up anything the team published since: node scripts/import-journal.mjs
// Text is copied as published. Only the markup is cleaned: tags on a short list, no styles, scripts or embeds.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const ORIGIN = "https://dononman.com";
const OUT = "src/content/journal";
const IMG = "public/journal";
const redirects = Object.fromEntries(JSON.parse(fs.readFileSync("vercel.json", "utf8")).redirects.filter((r) => !r.has && !r.source.includes(":")).map((r) => [r.source, r.destination]));
const KEEP = new Set(["h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "a", "br", "table", "thead", "tbody", "tr", "th", "td", "blockquote", "figure", "figcaption", "img", "details", "summary"]);
const RENAME = { h1: "h2", h5: "h4", h6: "h4", b: "strong", i: "em" };

const get = async (url, type = "text") => {
  for (let tries = 0; ; tries++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return type === "json" ? await r.json() : type === "buffer" ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch (e) { if (tries >= 2) throw e; }
  }
};
// A few requests at a time, so the client's live site is never loaded heavily.
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…" };
const decode = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (m, h, d, n) => (h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : NAMED[n] ?? m));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (h) => decode(h.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag, name) => { const m = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i")); return m ? decode(m[1] ?? m[2]) : null; };

const images = new Map(); // full-size url -> { file, width, height }
const full = (u) => u.replace(/-\d+x\d+(\.\w+)$/, "$1");
const fileFor = (u) => `${path.parse(decodeURIComponent(new URL(u).pathname)).name.normalize("NFKD").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase().slice(0, 50)}-${createHash("md5").update(u).digest("hex").slice(0, 6)}.webp`;
const imageUrl = (tag) => { const u = attr(tag, "data-src") ?? attr(tag, "src"); return u && /^https:\/\/(www\.)?dononman\.com\/wp-content\//.test(u) ? u : null; };

const odd = new Set();
function link(href, slugs) {
  if (!href) return null;
  href = href.trim();
  if (/^(tel|mailto):/i.test(href)) return href;
  if (/^https?:\/\/(web|api)\.whatsapp\.com/i.test(href)) return "https://wa.me/918879121121";
  let u;
  try { u = new URL(href, `${ORIGIN}/`); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || /[\s%]/.test(u.hostname) || !u.hostname.includes(".")) return null;
  if (!/^(www\.)?dononman\.com$/.test(u.hostname)) return u.href;
  if (/^\/wp-/.test(u.pathname) || href.startsWith("#")) return null;
  const p = u.pathname.endsWith("/") ? u.pathname : `${u.pathname}/`;
  if (redirects[p]) return redirects[p];
  if (p === "/" || slugs.has(p.slice(1, -1)) || fs.existsSync(`src/app/(site)${p}page.tsx`)) return p;
  odd.add(p);
  return p.startsWith("/category/") ? "/blog/" : null;
}

function clean(html, slugs) {
  html = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|svg|iframe|noscript|form|button)\b[\s\S]*?<\/\1>/gi, "");
  let out = "";
  const anchors = [];
  for (const part of html.split(/(<[^>]+>)/)) {
    if (!part.startsWith("<")) { out += part.replace(/</g, "&lt;"); continue; }
    const m = part.match(/^<(\/?)([a-z0-9]+)/i);
    if (!m) continue;
    const name = RENAME[m[2].toLowerCase()] ?? m[2].toLowerCase();
    if (!KEEP.has(name)) { if (/^(div|section)$/.test(name)) out += "\n"; continue; }
    if (m[1]) { if (name !== "a" || anchors.pop()) out += `</${name}>`; continue; }
    if (name === "a") { const h = link(attr(part, "href"), slugs); anchors.push(!!h); if (h) out += `<a href="${esc(h)}">`; continue; }
    if (name === "img") {
      const u = imageUrl(part), im = u && images.get(full(u));
      if (im) out += `<img src="/journal/${im.file}" alt="${esc(attr(part, "alt") ?? "")}" width="${im.width}" height="${im.height}" loading="lazy" decoding="async">`;
      continue;
    }
    out += `<${name}>`;
  }
  let prev;
  do {
    prev = out;
    out = out.replace(/<(p|strong|em|a|li|ul|ol|h[234]|figure|blockquote|figcaption)(?: [^>]*)?>(\s|&nbsp;|<br>)*<\/\1>/g, "").replace(/<figure>\s*((?:<figure>[\s\S]*?<\/figure>\s*)+)<\/figure>/g, "$1").replace(/<(h[234])>((?:(?!<\/h[234]>)[\s\S])*?)<\/?strong>/g, "<$1>$2");
  } while (out !== prev);
  return out.replace(/<table>/g, '<div class="post__table"><table>').replace(/<\/table>/g, "</table></div>").replace(/<\/?figure>(?=\s*<div class="post__table">)/g, "").replace(/(<\/table><\/div>)\s*<\/figure>/g, "$1").replace(/\s*\n\s*/g, "\n").trim();
}

const first = await fetch(`${ORIGIN}/wp-json/wp/v2/posts?per_page=30`, { headers: { "user-agent": "Mozilla/5.0" } });
const pages = +first.headers.get("x-wp-totalpages");
const posts = [];
await pool(Array.from({ length: pages }, (_, i) => i + 1), 2, async (p) => posts.push(...(await get(`${ORIGIN}/wp-json/wp/v2/posts?per_page=30&page=${p}&_embed=wp:featuredmedia`, "json"))));
posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const slugs = new Set(posts.map((p) => p.slug));

const heads = {};
await pool(posts, 6, async (p) => {
  const h = await get(p.link);
  const g = (re) => { const m = h.match(re); return m ? decode(m[1]).trim() : null; };
  heads[p.slug] = { title: g(/<title>([^<]*)/), description: g(/<meta name="description" content="([^"]*)"/) };
});

const featured = (p) => p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;
const wanted = new Set();
for (const p of posts) {
  if (featured(p)) wanted.add(full(featured(p)));
  for (const t of p.content.rendered.match(/<img\b[^>]*>/gi) ?? []) { const u = imageUrl(t); if (u) wanted.add(full(u)); }
}
fs.mkdirSync(IMG, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
const lost = [];
await pool(wanted, 6, async (u) => {
  const file = fileFor(u), to = `${IMG}/${file}`;
  try {
    if (!fs.existsSync(to)) await sharp(await get(u, "buffer")).rotate().resize({ width: 900, height: 1200, fit: "inside", withoutEnlargement: true }).webp({ quality: 72 }).toFile(to);
    const m = await sharp(to).metadata();
    images.set(u, { file, width: m.width, height: m.height });
  } catch (e) { lost.push(`${u}: ${e.message}`); }
});

const index = [];
for (const p of posts) {
  let html = clean(p.content.rendered, slugs);
  const title = plain(p.title.rendered);
  // the page shows the title as its h1, so a first heading that repeats it goes
  html = html.replace(/^((?:<figure>[\s\S]*?<\/figure>\s*)*)<h2>([\s\S]*?)<\/h2>\s*/, (m, before, h) => (plain(h).toLowerCase() === title.toLowerCase() ? before : m));
  const lead = featured(p) ? images.get(full(featured(p))) : null;
  const inside = html.match(/<img src="([^"]+)" alt="[^"]*" width="(\d+)" height="(\d+)"/);
  const image = lead ? { src: `/journal/${lead.file}`, width: lead.width, height: lead.height } : inside ? { src: inside[1], width: +inside[2], height: +inside[3] } : null;
  const text = plain(html);
  index.push({ slug: p.slug, title, seoTitle: heads[p.slug].title ?? title, description: heads[p.slug].description ?? text.slice(0, 155), date: p.date, modified: p.modified, image, minutes: Math.max(1, Math.round(text.split(" ").length / 220)) });
  fs.writeFileSync(`${OUT}/${p.slug}.html`, `${html}\n`);
}
fs.writeFileSync(`${OUT}/index.json`, `${JSON.stringify(index, null, 1)}\n`);
console.log(`${posts.length} articles, ${images.size} images, ${lost.length} images lost`);
if (lost.length) console.log(lost.join("\n"));
if (odd.size) console.log("links to pages that do not exist here (unlinked):", [...odd].join(" "));

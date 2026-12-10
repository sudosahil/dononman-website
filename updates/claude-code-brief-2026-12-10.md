# PROMPT: Build the Dononman website (luxury tailoring, foreign-client trust)

You are Claude Code working in `D:\dononman2`. This file is your complete brief. Read all of it before you change anything, then do the work in section 12. Everything you need is here or in a file this prompt names. If something is missing, section 11 says what to do instead of guessing.

The person you work for is **Sahil Undale**, a freelance software and website designer (never call him a "studio"). The client is **Dononman**. Delivery deadline: **before 10 January 2027**. Today is 10 December 2026.

---

## 0. Order of authority (when two things disagree)

1. Sahil's latest instruction in chat.
2. **This brief.**
3. The SEO checklist and rate card facts in section 9 and 10 (client facts).
4. The installed skills (section 3). Their defaults lose to this brief. Where a skill rule conflicts with this brief, follow the brief, and record why (for the taste-skill gate that means a reasoned entry in `.taste-skill/waivers.json`, never a hack around the checker).
5. The team documents in `updates/sources/` (`Dononman_Website_Direction.pdf`, `Dononman_Website_Review_Prachi_Adhav.docx`). **Reference only.** Sahil decided to go with his own direction. Do not take design, tone, navigation or page-order suggestions from them. The only things you may take from them are facts (rate card, visit charge, contact details, service areas) already copied into this brief.

---

## 1. The job in plain words

Dononman is a doorstep bespoke tailoring service in Sewri, Mumbai. A tailor visits a client's home, hotel or office with fabric samples and measures them. The garment is made in Dononman's workshop and delivered back. There is no shop. The owner is Abhishek Jain. Day-to-day feedback comes from **Harshal Rathod** in the WhatsApp group "Dononman Website".

The client asked for a website that feels **luxurious and glamorous**, and said **most of their clients are foreigners**, so the site must build trust and look and feel right for international and NRI visitors. Sahil's own instruction: it should be **stellar**, specific to this brand, and must not look like a template or like generic AI design.

Scope (signed agreement): one website, no page cap, extra pages as SEO needs. No online payments, user accounts or admin panel. Photography, copywriting and logo design are the client's job. Do not build or mention the client's other sites.

---

## 2. Hard rules (never break these)

1. **Do not invent content.** No made-up testimonials, ratings, client logos, client counts, press mentions, awards, founding year, hours, prices or "as seen in". If a fact is missing, leave a visible gap marked `TODO(client): <what>` in the source, add it to the report, and move on. This overrides any skill that suggests "plausible assumed" content.
2. **Real photos beat stand-ins.** Replace Pexels stand-ins in `public/stock/` with Dononman's own photographs wherever one fits (section 8). Keep a stand-in only where no real photo exists, and list it in the manifest. Remove the footer line "Photography: Pexels (stand-in images)" only when the last stand-in is gone.
3. **Do not claim what is not confirmed.** A dash in the rate card is unconfirmed (section 7). Do not add `AggregateRating` schema for the 4.8 Google rating unless Sahil confirms.
4. **No superlative filler.** Never "Best No. 1 Bespoke Suit Tailor in Mumbai" or similar. The words "luxurious", "glamorous", "world-class" never appear on the page: the design carries that and the copy stays factual and short.
5. **Real contact details are required here.** The site must show the client's real phone, WhatsApp, address (Sewri, Mumbai 400015) and email. The taste-skill house rule 9 (no real phone, `.example` contacts) is written for demo pages and **does not apply**. Use the real values in `src/lib/site.ts` and waive that check with the reason "client's own real contact details supplied in the brief".
6. **Do not edit generated or working folders.** `out/`, `.next/`, `shots/`, `stock-cand/`, `.taste-skill/` (except `waivers.json` and gate state as the skill itself writes it), `.agents/`, `.claude/skills/`. Do not commit them. Check `git status` before the first commit.
7. Next.js here is not the one you know. Read `AGENTS.md` and the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.

---

## 3. Tooling: the skills already installed in this folder

The folder contains about 70 skills. Only these matter. I read their `SKILL.md` files, **not** their `references/` and `scripts/` folders, so read those yourself when you use a skill.

Source of the design-style skills: `skills-lock.json` shows the many one-word style skills (`refined`, `editorial`, `premium`, `neon`, `brutalism`, …) come from `bergside/awesome-design-skills`. `.claude/skills/` mostly holds symlinks to `.agents/skills/`.

### 3.1 `design-taste-frontend` (tasteskill 2.5.1): the main builder and checker. **Use it.**
What it is: a build-and-check workflow for professional company websites, with a gate that runs real-browser checks (layout at several widths, copy lint, accessibility, performance) and also runs when you stop in Claude Code. It needs **Node 22+** and Chrome, Edge or Chromium. The kit is already in `public/assets`, and `.taste-skill/` holds state from an earlier run (history, gate state, waivers). Treat that state as stale and re-arm.

How to run it for this site:
- **Kind:** `service` (people are hired for a trade). Page type `service`, site-kind `other`. Declare `data-type`, `<meta name="page-type">`, `<meta name="site-kind">` as the skill says.
- Arm the gate before any page work (rebuild before every gate run; this is a Next.js static export):
  `node .agents/skills/design-taste-frontend/scripts/gate.mjs --start out/index.html --root out --kind service --category "custom suits and tailoring made at the client's door" --primary "Request a home fitting"`
- Deal the hero: `node .agents/skills/design-taste-frontend/assets/layout/deal.mjs --type service --has photo --history .taste-skill/layout-history.json`
- **Do not take the dealt palette.** Use the client's own colours through the skill's `brand` route (section 4.2 gives the values):
  `node .agents/skills/design-taste-frontend/scripts/start.mjs brand --page service --bg "#f3efe6" --ink "#121010" --accent "#0d2a22" --surface "#e7dfce" --muted "#5b5a57" --type <id> --radius sharp`
  Run `start.mjs deal` once to list the type pairings, take the pairing closest to section 4.3, and say why in your plan.
- Write the page plan (one line per section), then copy (use `copy-voice.md`, `copy.md`), then build, then run `copy-lint.mjs`, `consistency.mjs`, `check.mjs`, `shoot.mjs`, `perf.mjs`, then `gate.mjs`, until the last line is `GATE: PASS` or `GATE: OPEN` (three rounds at most). Details are in the skill's section 4 and `references/gate.md`.
- Run the skill's scripts one at a time in the foreground, not in a browser tool.

Where the skill and this brief conflict:
| Skill says | Do this instead |
|---|---|
| Rule 9: contacts on `.example`, no real phone, no postcode | Use the real contacts (rule 5 above). Waive with reason. |
| "Dark pages and dark heroes are tech only"; non-tech pages get flat grounds and **one brand band** | Honour it. Pages sit on bone. The hero is a photograph. Deep green is that **one brand band** (and a dark footer, which the skill's service list allows). Do not make the whole page dark. |
| Place/service pages may assume plausible hours and prices marked `data-assumed` | **Do not assume.** Leave `TODO(client)` and list it. |
| Stand-in photographs from `photos.mjs search` | Only for slots with no real Dononman photo. Prefer real photos. List every stand-in. |
| Every page carries one dealt moment (two on a long page); hero enters once; hover motion layer must stay | Keep this. It matches the "one signature moment, everything else still" direction in section 4.6. |
| No caption under any image; credits in one footer line | Keep this. |
| One section per screen; equal left and right edges | Keep this. |
| Existing `Splash`, `SmoothScroll`, `HeroExpand` components may trigger gate findings (scroll-linked, hidden content) | Fix them (shorter splash, honour reduced motion) before asking for a waiver. Only waive with an honest reason. |

### 3.2 `impeccable` (v4.13.1): design direction and critique. **Use it for direction and for the final review.**
- Setup (once per session): `.agents/skills/impeccable/scripts/impeccable context` (on Windows without `sh`, `impeccable.cmd`). Keep the working directory at the project root. If the launcher fails, say so once in a message, then read the context files directly and continue.
- Treat this as a **redesign with a committed visual world** (section 4). Read `reference/new-work.md` and `reference/new-work-world.md`, then run `init` to capture durable product context in `PRODUCT.md` and `document` to write `DESIGN.md` from section 4. Its rule "the brief wins" matches section 0.
- Before any UI edit read `reference/craft-floor.md`.
- At the end run, in this order: `critique`, `audit`, `polish`, and fix what they find. Use `impeccable shot` for screenshots in that phase only. Do not run two browsers at once with the taste-skill scripts.
- Do not use `overdrive`, `bolder` or `delight`. The direction is restrained.

### 3.3 `ui-ux-pro-max`: second opinion on type and palette. **Use briefly.**
Needs Python 3. From the project root:
- `python .claude/skills/ui-ux-pro-max/scripts/search.py "luxury bespoke tailoring menswear" --design-system -p "Dononman"`
- `python .claude/skills/ui-ux-pro-max/scripts/search.py "elegant luxury serif" --domain typography`
- `python .claude/skills/ui-ux-pro-max/scripts/search.py "luxury trust accessibility" --domain ux`
- `python .claude/skills/ui-ux-pro-max/scripts/search.py "nextjs performance" --stack nextjs`
Use its output to **check** the section 4 choices (font pairing, contrast, UX guidelines). It does **not** override the palette or the structure. Do not run it with `--persist`.

### 3.4 `playwright-cli`: optional visual testing. **Use after the taste gate.**
For screenshots at 390, 820, 1440 and 1920 widths and a form test. Not instead of the taste-skill checks.

### 3.5 The one-word style skills (`refined`, `editorial`, `premium`, `minimal`, `sleek`, `spacious`, `storytelling`, `professional`, `dramatic`, `vintage`, `corporate`, `stitch`, and the rest). **Do not load their tokens.**
They are generic guideline templates with default colours (the ones I opened use blue `#3B82F6` and **violet** `#8B5CF6`, and fixed fonts). Violet is banned by the taste skill. At most you may read `refined` and `editorial` for principles (serif typography, restrained palette). Ignore the rest. `shadcn`, `neon`, `brutalism`, `pacman`, `tetris` and similar are irrelevant.

---

## 4. Design direction

### 4.1 What premium foreign tailoring brands do (measured on 10 Dec 2026)
I opened the live homepages of seven houses in Chrome and read computed colours and fonts (area-weighted backgrounds, text-weighted fonts). Thom Sweeney and Anderson & Sheppard did not load. A snapshot of seven homepages, not a rigorous study.

| Brand | Dominant backgrounds | Text | Accent seen | Type |
|---|---|---|---|---|
| Zegna | white, light grey `#e0e0e0`, black | black | none | custom grotesque |
| Brioni | white, black, charcoal `#262626` | black / white | none | serif headline + grotesque |
| Suitsupply | black, grey `#efefef`, white | `#2d2e2c`, white | none | one grotesque |
| Huntsman (Savile Row) | white, black, `#121212`, `#f6f6f6` | `#121212` | none | Garamond + Gill Sans Light |
| Loro Piana | warm ivory `#f7f5f1`, `#eeeae5` | near-black `#121010` | muted terracotta `#9d5248` | Optima |
| Kiton | warm ivory `#f4efe7`, sand `#e9e0cf`, charcoal `#282828` | charcoal | none | Jost |
| Henry Poole (Savile Row) | bone `#f5f4f0`, `#ede9df`, **deep green `#023124`** | `#1f1f1f`, white | muted gold `#a49160` | serif |

Findings: (1) the interface is neutral; four of seven use no accent colour and the photography carries colour; (2) the only rich "house colour" in the sample is Henry Poole's deep green; (3) metallics are tiny and muted; (4) typography does the luxury: light serifs or one refined grotesque, big type, lots of space; (5) photography is the product; (6) very few elements per screen.

### 4.2 The palette: "Bottle green house, bone paper"
This follows the dark bottle-green direction Sahil liked in the first demo, and it matches Henry Poole while differing from the black-and-white of Zegna and Suitsupply.

| Token | Value | Use |
|---|---|---|
| `--green` | `#0d2a22` (tune by eye against the photos; Henry Poole's is `#023124`) | **The one brand band**, buttons, dark footer. Flat only, never a gradient |
| `--green-2` | `#143a2f` | Surfaces inside the green band |
| `--bone` | `#f3efe6` | Page ground |
| `--sand` | `#e7dfce` | Alternate light band, table rows |
| `--ink` | `#121010` | Text on light |
| `--muted` | `#5b5a57` | Secondary text |
| `--brass` | `#a89562` | Hairlines and tiny details only. Never a fill, never text, never body. If the gate objects, drop it instead of waiving |

At most three colours on any screen. No bright gold, no terracotta, no violet. Check every pairing's contrast (bone text on green; ink on bone; never brass on bone for text).

**Fallback** if green looks wrong against the real photos, after Sahil has seen a screenshot and rejected it: "Warm ivory, charcoal, one terracotta line" (Loro Piana / Kiton). Same structure, different tokens.

### 4.3 Typography
Two families. A refined serif for display with presence at large sizes (Instrument Serif is already in use; Cormorant Garamond or Marcellus are acceptable if they look better against the photos) and one clean grotesque for text (Inter, or Schibsted Grotesk). Light display weights, regular text. Short, widely tracked small labels. No all-caps paragraphs. No single highlighted word in each headline. Self-host the fonts (the Google Fonts `<link>` in `layout.tsx` goes), `font-display: swap`.

### 4.4 Photography and video: the main lever
- Real photos from `images/` first (section 8). One large photograph per section beats several small ones.
- Hero: a strong still of a finished garment or a fitting, or a short muted looping video with a poster. Honour `prefers-reduced-motion` (poster only).
- Same crop ratio per slot; a shared subtle warm tone so mixed WhatsApp-quality photos look intentional.
- Never stretch or upscale. If a photo is too small for full-bleed, use a smaller frame.

### 4.5 Layout language
Square corners, hairline rules, big flat bands, no shadows, no gradient washes, no icon-card grids. Full-bleed hero with one headline and one button. A sticky header that always shows **Request a home fitting**. One section per screen (taste-skill rule), equal left and right edges. A quiet closing band.

### 4.6 Motion
One signature moment (the hero reveal). Everything else still, with the hover layer the taste skill requires. Slow, soft easing. The logo splash: about 2 seconds or less, skippable, once per session, never delaying the hero image. No scroll-reveal fade-ins on blocks.

---

## 5. Trust for foreign clients (confirmed facts only)

1. A clear "visitors and expats" section on `/how-it-works/` and a short version on the home page: the tailor comes to your hotel, home or office; timeline; fittings; free alterations. Write only what Dononman confirmed (section 11 lists open items, e.g. hotels, shipping abroad, express).
2. Honest pricing in INR, tiers explained, the ₹700 master-visit charge beside every booking button.
3. Real proof only: the three real Google reviews in `site.ts` with names; a link to read more on Google; real photos of real garments, fittings and tailors; client photos only with permission.
4. International contact format: `+91 88791 21121`, WhatsApp, Sewri, Mumbai 400015, `info@dononman.com`. Same name, address and phone on every page and in the schema.
5. Plain English (en-IN). Short sentences, no idioms, for non-native readers.
6. An About page with the founder story and team once Dononman supplies them.
7. Privacy, returns and terms pages migrated.
8. No pop-ups, no chat widget over the booking controls, no fake urgency.

---

## 6. Pages (Sahil's structure)

Keep the six inner pages; add what SEO needs. URLs lowercase with a trailing slash.

| Page | Content |
|---|---|
| `/` | Photographic hero (headline names what Dononman sells and where, one hard fact, one button), short facts strip, one-paragraph intro, garment categories with real photos, the four steps, one craft image band, reviews, a closing band in green |
| `/tailoring/` | Suits, tuxedos, blazers, shirts, trousers, waistcoats and Nehru jackets, Jodhpuri and Prince suits. Landing pages per garment when SEO calls for it |
| `/how-it-works/` | Four steps plus the visitors-and-expats section |
| `/fabrics-craft/` | Fabric selection, the four construction tiers, finishing; real craft photos |
| `/pricing/` | Section 7 |
| `/client-stories/` | The three real reviews; real client photos only with permission |
| `/about-dononman/` | **Create.** This is a live URL on the old site. Founder, team, story (`TODO(client)` until supplied) |
| `/book/` | Short form, WhatsApp, phone (section 7) |

Keep or 301 these live URLs from the old site: `/about-dononman/`, `/sustainability/`, `/client-transformations/`, `/custom-tailoring/`, `/get-in-touch/`, `/blog/`, `/3-day-express-custom-tailoring-service/`, `/privacy-return-policy/`, `/terms-and-conditions/`.

---

## 7. Pricing and booking

### 7.1 Rate card (Dononman's facts; all prices include GST)
Stitching charges (this is `RATES` in `src/lib/site.ts`):

| Garment | Classic | High-end |
|---|---|---|
| Shirt | ₹1,250 | ₹1,850 |
| Trousers | ₹1,500 | ₹2,500 |
| Waistcoat / Nehru jacket | ₹4,000 | ₹6,000 |
| Blazer | ₹6,500 | ₹9,500 |
| Two-piece suit | ₹8,000 | ₹12,000 |
| Three-piece suit | ₹9,999 | ₹14,000 |
| Jodhpuri / Prince suit | ₹9,000 | ₹15,000 |
| Two-piece tuxedo | — | ₹9,999 |
| Three-piece tuxedo | — | ₹18,000 |

Also: semi-bespoke half-canvas blazer ₹16,000; full bespoke handmade blazer ₹35,000. Fabric per metre: shirting ₹1,100 to ₹4,500; suiting (trousers, blazers, waistcoats) ₹1,200 to ₹13,000. Master-visit charge: ₹700, adjusted against the final invoice.

### 7.2 How to present it
- Readable HTML tables, with the rate-card image as an optional download.
- Stitching charge and fabric price are separate. Never show a stitching-only rate as the price of a finished garment, and never show an automatic total.
- Explain Classic, High-end, semi-bespoke and full bespoke before the tables.
- A dash currently means "not offered". Confirm with Harshal before launch. Do not show it as free.
- State the ₹700 visit charge beside the booking action.
- Optional indicative conversion for foreign visitors: only if Dononman agrees; label "approximate"; never hardcode a stale exchange rate. Otherwise skip.

### 7.3 Booking
- Fields: name, mobile number, area or PIN code, what you need, optional occasion date; optionally city or country (ask Dononman).
- Next to submit: "A ₹700 master-visit charge is adjusted against your final invoice." (`VISIT_CHARGE` in `site.ts`).
- **It must really send.** Static export has no server, and the form currently posts to the placeholder `mailto:hello@dononman.example`. Choose and document one: (a) a WhatsApp deep link prefilled from the form fields (no backend; do this first), (b) Formspree or Web3Forms posting to `info@dononman.com`, (c) a Vercel function. Add a thank-you state and track it.
- Phone and WhatsApp one tap away on every page. Say when a visitor can expect a reply once Dononman gives that time.

---

## 8. Photos and videos

`images/` holds the files from the WhatsApp album ("DONONMAN - BESPOKE TAILOR ON DOOR", forwarded by Dononman International, 9 Dec 2026, 91 items): about 100 files named `WhatsApp Image 2026-12-09 at 4.10.xx PM.jpeg`, plus two `WhatsApp Video …mp4` (about 8.1 MB and 2.7 MB).
- About a dozen are exact duplicates (names ending `(1)`, `(2)`, `(3)`). Dedupe by file hash first.
- The album may be incomplete: about 77 distinct files were found against 91 items.
- A Google Drive folder "Dononman Images" was also shared: https://drive.google.com/drive/folders/1RDiFIDN5Tn-08L9Ofa7P_tkmY1KzwgYO?usp=sharing . **Not downloaded. Contents unknown.** Do not assume what is in it.
- **Nobody has looked at these photos.** Open every image, judge it, and write `images/manifest.md`: kept filename, what it shows, the slot (hero, category, craft, fitting, client), its alt text, and a note if it is too small for its slot. Photos are the first thing you do (section 12, step 2). They decide the design.

Processing: rename to descriptive kebab-case; WebP with JPEG fallback if needed; correct sizes; width and height attributes; lazy-load below the fold; high fetch priority on the hero; unique descriptive alt text per image. Video: short, muted, looping, with a poster, loaded only when connection and motion preferences allow. No recognisable person shown as a "client" unless Dononman confirms permission. Slots still using stand-ins are marked "stand-in" in the manifest.

---

## 9. Copy rules

- Plain, specific, short. Order: who it is for, what you get, how it works, what it costs, how to book.
- The taste skill's `copy.md` and `copy-voice.md` apply (headings name things, buttons are a verb and an object, no slop words). Read them before writing.
- Consistent terms: "home fitting", "master visit", "Classic / High-end / Semi-bespoke / Full bespoke".
- Fix the known mismatches: the home page says delivery in 7 to 10 days and express in 3 days; the old site also showed other timelines. Service areas: Mumbai, Thane, Navi Mumbai (the old hero also said Pune). Keep what `site.ts` says and list the conflict in the report until section 11 is answered.

---

## 10. SEO and technical requirements (from the client's migration checklist)

The old dononman.com is WordPress with Elementor. Do not lose its ranking.
- Keep or 301 the live URLs in section 6 one to one, in `vercel.json`. No chains or loops.
- Canonical `https://dononman.com/` (https, no www); redirect other variants. Self-referencing canonical on every page.
- Unique, editable title and meta description per page. The old homepage title said "Dononman - Best no.1 Bespoke suit Tailor in Mumbai"; keep the meaning, drop the "Best no.1".
- One H1 per page, logical H2/H3. Content, links and metadata in raw HTML. Real `<a href>` links only.
- `lang="en-IN"` (currently `en`); Open Graph locale `en_IN`.
- JSON-LD: `LocalBusiness` (Tailor or ClothingStore) with address, phone `+91 8879121121`, opening hours (`TODO(client)`), service areas; also `Organization`, `WebSite`, `BreadcrumbList`, `FAQPage`. No `AggregateRating`.
- XML sitemap, `robots.txt` that references it, a custom 404 with a real 404 status.
- FAQ text stays in the HTML.
- Never carry over the old placeholders: Lorem Ipsum, `+1 (859) 254-6589`, `info@example.com`.
- Footer links to dononmaninternational.com, alterdry.com and uniformweavers.com keep working (links only).
- GA4 events for WhatsApp clicks, `tel:` clicks and form submit. Search Console and Bing verification. A cookie banner only if needed, with the most private default.
- Mobile performance: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- Accessibility: semantic HTML, labels, visible focus, contrast on every pairing, 44 px tap targets, reduced motion honoured.
- Staging is `noindex` until launch. Crawl staging for broken links and missing titles. The old site's full URL crawl is still to be done (only its homepage was reviewed).
- Blog: migrate every `/blog/` post with URL, title, description and date once the crawl exists (markdown in the repo is fine).

---

## 11. Open questions (Sahil asks Harshal). Until answered: `TODO(client)` markers, never guesses

1. Does Dononman ship or deliver beyond Mumbai, Thane and Navi Mumbai? Measure in hotels? Is Pune a service area?
2. Express service: how many days, which garments, what extra charge? Standard is 7 to 10 days. When does each apply?
3. What does a dash in the rate card mean?
4. Does the ₹700 master-visit charge apply to every booking? Refundable if no order?
5. Payment methods for foreign clients (card, bank transfer, international UPI, cash)?
6. Reply-time promise after an enquiry.
7. Opening hours and Google Business Profile details.
8. Founder story, team names and photos, start year, client count (only if truthful).
9. Permission to show client photos; real testimonials beyond the three Google reviews.
10. Vector logo files and any brand colours or fonts.
11. Contents of the Drive folder "Dononman Images"; which photos are best.
12. WhatsApp business number to use; domain and DNS access date for go-live.
13. Consent for a small "Website by Sahil Undale" footer credit (the team wrote "Create by your team" in the group).

---

## 12. Do the work in this order

Use the task list. Stop at the marked checkpoint and show Sahil before continuing.

1. **Orient.** Read this brief, `AGENTS.md`, `package.json`, `next.config.ts`, `src/lib/site.ts`, `src/app/luxury.css`, the components, and the `.taste-skill/` state. Run `git status`. Confirm Node 22+ with `node -v`. Run `impeccable context`.
2. **Photos.** Dedupe, open every image, write `images/manifest.md` (section 8). Process the chosen ones.
3. **Plan.** Run `ui-ux-pro-max` (3.3), `impeccable init` and `document` (3.2). Arm the taste gate and deal the hero (3.1). Write the one-page plan: the kind, the palette and type choice with reasons, one line per section, which section holds the dealt moment, and the list of photos per slot. Save it as `updates/plan.md`.
4. **Home page.** Build the palette tokens, type, hero, and the home page with real photos. **CHECKPOINT: take screenshots at 390, 1440 and 1920 widths, save them in `updates/screens/`, and show Sahil. Wait for his approval before step 5.** If the green looks wrong with the real photos, try the fallback in 4.2 and show both.
5. **Inner pages** in the same language. Create `/about-dononman/`.
6. **Pricing and booking** (section 7). Test that the form really delivers.
7. **SEO layer** (section 10): redirects, canonical, schema, sitemap, robots, 404, alt text, `lang`.
8. **Checks:** `copy-lint`, `consistency`, `check`, `perf`, then the gate to `GATE: PASS` or `GATE: OPEN`. Then `impeccable` `critique`, `audit`, `polish`. Then `playwright-cli` for final screenshots and a form test. Fix what each shows.
9. **Staging:** deploy a `noindex` preview to Vercel and give Sahil the link to share with Harshal for daily feedback.

### Final report (end of every session)
Write it in `updates/report-<date>.md` and say it in chat:
- The `GATE:` line first; every waiver with its reason; every open failure.
- What you built and what you did not.
- Every `TODO(client)` and stand-in photo, grouped by section 11 question.
- Every skill command that failed or that you skipped, and why.
- What you could not check.

### Definition of done
- Real Dononman photos wherever they exist; remaining stand-ins listed.
- No placeholder text, number or email left (search for `example`, `Lorem`, `+1 (859)`).
- The booking form really delivers an enquiry; phone and WhatsApp work.
- Pricing matches the rate card exactly and states what is not included.
- Redirects, canonical, sitemap, robots and schema in place. Lighthouse mobile performance 90+ and accessibility 95+ on home and pricing, or the gaps written down.
- No claim on the site that is not backed by Dononman material or the three real reviews.
- Sahil approved the home page screenshots before the other pages were built.

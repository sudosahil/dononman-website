# Plan: Dononman website (10 Dec 2026)

**Kind:** service (people are hired for a trade). Page type `service`, site-kind `other`. Primary action: Request a home fitting.

**Palette (brief 4.2, not the dealt one):** bone `#f3efe6`, sand `#e7dfce`, ink `#121010`, muted `#5b5a57`, bottle green `#0d2a22` as the one brand band (closing band + footer) and the buttons, brass `#a89562` for hairlines only. Taken through the skill's `brand` route with `--radius sharp`. Why: the premium houses sampled in the brief keep the interface neutral and let one house colour and the photographs carry the look; the green also matches the real green pinstripe blazer photograph.

**Type:** `newsreader` pairing (kept on purpose; brief 3.1 says to take the closest dealt pairing, and Instrument Serif/Cormorant are only named as acceptable in 4.3) (Newsreader display 400 / Hanken Grotesk text), the closest of the three dealt service pairings to the brief's "refined serif + one clean grotesque". Self-hosted through `next/font`. The old Google Fonts link goes. ui-ux-pro-max suggested Cormorant/Montserrat (a check, not an override); Newsreader reads better at small sizes in print-like paragraphs.

**Hero:** the dealt hero was `film`, which needs a real film. The videos are unreviewed and none is a strong poster, so I take `split` (also in the layout history): a left text field on bone and a framed portrait photograph on the right. Reason: the real photographs are portrait (max 1200x1600), so a full-bleed landscape hero would upscale them.

**Moments:** the hero photograph enters once (clip from the foot, 1.1 s, `data-enter`), and the dealt moment from `moments.mjs pick --page service --photo` is `word-highlight` on the intro statement (run from the kit copy in `public/kit/moments`, mounted after hydration). Everything else is still, with the hover layer. No splash (removed), no smooth-scroll library.

## Home page, one line per section (as built)
1. Hero (split): H1 "Custom suit tailoring at your door in Mumbai", one line, one button, the ₹700 visit fact. Photo: green pinstripe blazer, front.
2. Tailoring without a store: the lit-up statement (dealt moment) and the four facts. Photo: navy tweed jacket, lining open.
3. Garments made to your measurements: five tiles (blazers real; suits, tuxedos, shirts, occasionwear stand-ins).
4. The home fitting in four steps. Photo: stand-in, tailor at a fitting.
5. The Dononman workshop (sand). Photo: lining with the Dononman label.
6. Fittings for visitors to Mumbai. Photo: green blazer, side.
7. Client reviews on Google: the three real reviews (sand). Photo: navy tweed jacket with label.
8. Closing band and footer (green).

## Photos per slot (see `images/manifest.md`)
| Slot | Photo |
|---|---|
| Home hero | blazer-green-pinstripe-front |
| Blazers tile | blazer-beige-front |
| Craft band | lining-label-closeup, blazer-navy-tweed-lining-open |
| Fabrics and craft page | blazer-navy-tweed-lining-label, blazer-green-pinstripe-angle |
| Tailoring page head | blazer-green-pinstripe-side |
| All other category, step and head slots | Pexels stand-ins (listed in the report) |
Not used: all fittings with recognisable clients (consent unconfirmed), screenshots, posters, and the swatch-table photo (cluttered, people in frame).

## Booking
WhatsApp deep link prefilled from the form (brief 7.3 option a), thank-you state, `generate_lead`-style GA4 event when an ID is supplied (`TODO(client)`: GA4 ID, Search Console and Bing codes).

## Checkpoint note
Sahil said "don't get my approval on things" (10 Dec 2026), so the checkpoint became: screenshots saved in `updates/screens/`, no pause.

## Structure changes made for the taste gate
Every section after the hero is one screen tall on a desktop (at least one on tablet and phone), built as `section > .wrap`; every split puts the text in columns 1-6 and the photograph in 7-12, top-aligned; one primary button style (green) and one inverse (bone, on the green band only); body text at 7:1. The home page passes the gate with one waiver (phone number, brief rule 5).

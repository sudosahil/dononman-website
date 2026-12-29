# Nano Banana prompts: restyling Dononman's photos (13 Dec 2026)

Why: the client's photos are phone snapshots from hotel rooms and a tiled workroom. Sahil's three references
(Black Lapel for the hero, Boggi for the catalogue tiles, Canali for the type and colour) all show garments the
same way: one calm, evenly lit photograph per slot, a warm neutral ground (stone, bone, warm grey), soft daylight
from one side, no clutter, the cloth sharp enough to read, and a muted, slightly warm grade.

Rules every prompt keeps:
- The garment stays Dononman's garment: same cloth, colour, pattern, lapel, buttons, pockets and lining. Only
  the setting, light and (where a person is shown) the person change.
- No real client's face. Where a person wears the garment, the face is cropped out or turned away.
- No text or invented logos; the only label is Dononman's own lining label where the source shows it.

Shared style line (appended to every prompt):

> Editorial menswear campaign photograph in the style of an Italian tailoring house. Shot on a medium-format
> camera, soft natural window light from the left, warm neutral palette of stone, bone and warm grey, muted low
> contrast grade, fine film grain, shallow depth of field. Quiet, expensive, uncluttered. No text, no watermark.

| Output | Source (public/photos) | Ratio | Slot | Prompt |
|---|---|---|---|---|
| hero-blue-suit | suit-blue | 16:9 | Home hero, Black Lapel style | Using the royal blue two-piece suit in this photo exactly as it is (same blue cloth, notch lapels, two buttons, trouser line), show a tall man wearing it, standing three-quarter turned by a tall window in a calm apartment with pale limestone walls and a warm oak floor. Frame from the top of the shoulders down to the shoes so the face is out of frame, placed in the right third, the left two thirds left as quiet wall for a headline. White shirt, no tie, dark brown leather shoes. |
| tile-grey-suit | suit-grey-light | 4:5 | Suits tile, Boggi style | Using the light grey two-piece suit in this photo exactly as it is, show a man wearing it against a plain warm grey seamless studio backdrop, full length, hands relaxed, head turned away and cropped at the chin. Light blue shirt open at the collar, brown suede loafers. Even soft studio light like a menswear catalogue. |
| tile-green-blazer | blazer-green-pinstripe-front | 4:5 | Blazers tile | Using the bottle-green chalk-stripe blazer in this photo exactly as it is (same stripe spacing, notch lapel, flap pockets, ticket pocket), show it worn by a man against a plain bone-coloured studio backdrop, framed from the chin to mid-thigh, cream knit polo underneath, grey flannel trousers. Soft catalogue light. |
| craft-lining | blazer-navy-tweed-lining-label | 16:9 | Workshop band, Canali style | Using the navy herringbone tweed jacket in this photo exactly as it is, lay it open on a tailor's oak cutting table so its navy lining, the triangular inside pocket and the DONONMAN label show clearly. Around it: a roll of cloth, tailor's shears, a yellow measuring tape and a piece of white chalk. Seen from above at a slight angle, soft daylight. |
| fitting-navy | suit-navy-fit | 4:5 | Home fitting tile | Using the navy suit jacket at its trial fitting in this photo exactly as it is (white basting thread still visible), show a close crop of a tailor's hands pinning the sleeve of the client wearing it, in a calm living room with linen curtains. No faces; frame from the chest to the waist. A measuring tape hangs around the tailor's neck. |
| tile-red-jacket | jacket-red | 4:5 | Sport jackets / Prices tile | Using the rust red wool jacket in this photo exactly as it is, show it worn by a man with a white shirt and charcoal trousers against a plain warm stone backdrop, framed from the chin to the knees, one hand in a trouser pocket. Soft catalogue light. |

## Round 2 (13 Dec 2026): faces in
The client wanted the models' faces shown. Each of the five photographs with a person was edited in its own Gemini
chat ("Edit the image you just generated"), keeping the garment, pose, set, light, grade and ratio and only
reframing to include a full head and face. The faces are of generic generated models, never a real client:
- hero: early thirties, dark hair, trimmed beard, olive skin, looking towards the window;
- grey suit: early thirties, brown hair, clean-shaven, slight smile;
- green blazer: early thirties, dark hair swept back, short beard, light brown skin;
- rust jacket: mid thirties, dark side-parted hair, stubble, tanned;
- fitting: the client (early thirties, light brown skin) looking at his sleeve, with a grey-haired tailor in glasses.

## Round 3 (15 Dec 2026): the real head tailor
The client wants their head tailor's face wherever a man measures or stitches. He is the man on the right in
`WhatsApp Image 2026-12-09 at 4.11.02 PM.jpeg` and `4.11.00 PM (2).jpeg`, the only two album photographs of him.
Only crops of him were uploaded to Gemini, never the clients beside him.
- `fitting-navy`: the round 2 picture, with the grey-haired tailor replaced by him in his own white short-sleeved
  shirt, pinning the sleeve. A second edit corrected his hairline and turned his face to three-quarter view.
- `workshop-stitching` (new, 16:9): he hand-stitches the lapel of the navy tweed jacket from `craft-lining` at the oak table.
Every prompt said: keep his identity exactly (face shape, skin tone, hairline, salt-and-pepper stubble, about 50),
do not beautify, lighten or make him younger.

Later the same day both round 3 pictures were removed for real photographs: see images/manifest.md.

## Round 4 (19 Dec 2026): the team's feedback, sections 5 and 6
Generated from scratch (not from Dononman's garments) at gemini.google.com/image, Sahil's account. Originals:
`images/generated/`; web copies in `public/photos/` with the Gemini sparkle patched out.
- `hero-campaign` (16:9): three realistic Indian men in their thirties in a limestone hall with an arched doorway and
  oak herringbone floor, window light from the left; black shawl-lapel tuxedo, navy two-piece suit, ivory Jodhpuri
  bandhgala; the group in the right half, the left half quiet wall for the headline. Medium-format, warm neutral
  grade, natural skin, no text.
- `hero-campaign-tall` (4:5): the same scene recomposed for phones, the men full length in the lower two thirds.
- Garment tiles (3:4, one chat, "same catalogue series"): one man on a warm beige-grey seamless backdrop, full length,
  even studio light. Charcoal three-piece suit (jacket open over the waistcoat); black peak-lapel tuxedo; grey
  flannel trousers with a light blue shirt; navy five-button waistcoat; bottle-green Nehru jacket over an ivory
  kurta; midnight navy Jodhpuri bandhgala. Gemini first kept one model for all six; at Sahil's request five were
  redone in separate chats with different men (older man with glasses, East African, European, Sikh, East Asian);
  the three-piece suit keeps the first model.

## Round 5 (25 Dec 2026): the client's demo, one matching series
Generated from scratch (not Dononman's garments, not real people) at gemini.google.com/image, one chat a picture.
Originals: `images/generated/` (not in git); web copies in `public/photos/`, the corner mark patched, every man brought to the
same height and place in the frame. Shared direction (3:4): full length, body and face turned to the left,
warm beige-grey seamless backdrop, soft window-like light, natural skin, no text.
- Second pass the same day, at Sahil's request: every man in his own natural pose (buttoning the jacket, straightening the bow
  tie, walking, fastening a cuff, hands in pockets, hands behind the back, arms folded), all still turned to the left.
- Home panels `home-*`: mid-blue suit, black shawl-collar tuxedo, camel blazer, white shirt, olive-brown pleated trousers
  with a cream sweater, navy waistcoat, maroon Jodhpuri suit, dusty blue Nehru jacket.
- Collection page `coll-*`: light grey suit, charcoal three-piece, midnight-blue tuxedo, green chalk-stripe blazer, rust sport
  jacket, light blue shirt, grey flannel trousers, burgundy waistcoat, black Jodhpuri suit, bottle-green Nehru jacket.
- Occasions (16:9, the man on the right turned to the left, a calm darker left side for the words): `occasion-office`,
  `occasion-courtyard`, `occasion-hall`, `occasion-terrace`.

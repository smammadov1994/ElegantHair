# Hair Studio — image brief and handoff

This document is the complete brief for every image the site needs, plus the short list of
non-image details still to fill in. Hand the whole file to Codex (or a photographer).

> **Hero (IMG-01)** is now a packed crowd of laughing women with different hairstyles, inspired by a crowded character-banner reference; source `assets/raw/01-hero-crowd.png`, the earlier single portrait is kept in `assets/raw-v2-work/`.
>
> **Pills (IMG-02/03)** are now glossy chocolate-brown hair, and scissors trimming a brown lock, both on sunlit green foliage; the earlier versions are in `assets/raw-v2-work/`.
>
> **IMG-16 is a real photo of Marta**, upscaled with Topaz and background-removed with 851-labs/background-remover on Replicate (`assets/real/marta-cutout.png`), shown as a cut-out over a terracotta arch. **IMG-22–25 are now a four-step before/cut/color/finish series** of one woman seen from behind on sage, terracotta, teal and yellow backdrops (Codex). The 'Not sure what to book?' band (IMG-26) was removed. Old versions are in `assets/raw-v2-stylist/` and `assets/raw-v3-visit/`.
>
> **Status:** slots 17–21 (the space) are real photos of Phenix Salon Suites, originals in `assets/real/`. The other 22 slots are Codex-generated stand-ins (originals in `assets/raw/`, cropped JPEGs in `assets/img/` via `tools/process-images.sh`). Slots 09–16 and 22–25 should be replaced with real photos of her and her clients before launch.

## How images plug in (no code changes needed)

- Every image slot on the page is a `<div class="ph" data-slot="NN" data-src="assets/img/<file>">`.
- On load, `script.js` tries to fetch each `data-src`. **If the file exists it is shown and the
  placeholder label disappears; if not, the labelled placeholder stays.** So the only job is to
  save each finished image to `assets/img/` with the exact file name below.
- All images are cropped with `object-fit: cover`, so keep the subject inside the stated safe zone.
- Format: JPEG (quality ~80) or WebP renamed to the listed name is fine; sRGB; no text, logos,
  watermarks or borders baked in. Target under 350 KB each (hero and band under 600 KB).
- The browser console shows a 404 for each image that is still missing. That is expected.

## Global art direction (applies to every image; where a slot brief below disagrees, THIS section wins)

**The look.** Sun-drenched fashion editorial shot on 35mm film, in the spirit of a magazine beauty
story photographed outdoors on a hot afternoon. Not a clean studio, not a soft catalogue. Think
Kodak Portra 400 / Ektar 100 scans: real grain, slightly crushed warm shadows, a little halation
on highlights, colours that are rich but not polished.

**Light.** Hard, direct, low afternoon sun. Crisp-edged shadows falling across faces, necks and
walls; shadow shapes of leaves, window bars or a raised hand are welcome. Slightly underexposed so
skin glows against a darker ground. Never flat, soft, even "beauty" light. Never a softbox look.

**Backdrops (pick one per image, never a plain beige wall).**
1. A deep, dusty teal-blue sky filling the frame behind the subject (the signature backdrop).
2. Raw, sun-bleached concrete or rough limewashed wall with a hard diagonal shadow across it.
3. Deep warm brown shadow, with only a rim of sunlight on skin and hair.

**Palette.** Dusty teal-blue `#768786` to near-black teal `#111718`; sunlit skin and terracotta
`#B76442` / `#DF9266`; warm sand `#B08F6F` / `#B5A48F`; umber shadow `#534438`; off-white
`#FDFDFC`. No pink, no purple, no neon, no cream-beige-on-beige scenes.

**People.** They must look like real, specific people caught in a moment, not models posed for an
advert: freckles, visible pores, uneven skin tone, a little shine, flyaway and baby hairs, damp or
wind-moved hair, no visible make-up. Varied ages, skin tones and hair types across the set. Eyes
closed, looking down or far off-frame; never smiling at the camera. Plain clothing or bare
shoulders, no logos.

**Framing.** Tight, bold and imperfect, like a photographer moving in close with a 35mm or 50mm
lens: low angles looking up, faces cut by the frame edge, subjects pushed off-centre, a hand or
strand of hair crossing the lens, slight motion blur in moving hair. Never a centred, symmetrical,
evenly lit subject. Hair is always the subject, the sharpest and best-lit thing in the frame.

**Interiors.** The salon is shown the same way: a real room photographed on film in hard window
sun, with long shadow bars across the floor and walls, deep shadows, small honest imperfections
(a folded towel, a cable, a scuffed floor). Darker and moodier than an interior-design render,
never symmetrical or spotless.

**Consistency.** The stylist (slots 16, 22, 24, 25 and any hands) should read as **the same
woman** throughout: ideally real photographs of her. Generated versions are stand-ins.

**Never.** Smooth plastic skin, perfect symmetry, glossy catalogue hair, evenly lit beige rooms,
stock smiles, readable brand names, text, before/after frames, warped fingers, scissors or combs.

**Prompt suffix to append to every generation prompt.**
`shot on 35mm film, Kodak Portra 400, hard direct low afternoon sunlight, crisp deep shadows,
slightly underexposed, visible film grain, subtle halation, natural unretouched skin with freckles
and pores, flyaway hairs, candid off-centre editorial framing, palette of dusty teal-blue,
terracotta, sand and umber, no text, no logos, no watermark`

---

## Slot list

Sizes are the pixel size to export. "Safe zone" is the part that stays visible at every screen size.

### IMG-01 · Hero portrait
- **File:** `assets/img/01-hero.jpg` · **Size:** 2400×1600 (3:2, landscape)
- **Where:** Full-screen first view, behind the white wordmark, nav and the huge "HAIR STUDIO" title.
- **Subject:** Tight close-up of a woman in her late 20s to 40s, three-quarter face turned up and
  away from camera towards the light, with freshly cut, glossy, softly moving hair (shoulder-length
  waves, natural brunette to chestnut). Hair is the hero: individual strands catching light.
- **Composition:** Face and hair fill the **right 60%** of the frame; the **left 40% is soft,
  empty background** (out-of-focus warm plaster wall or sky-toned backdrop) because the small
  intro text sits bottom-left. Eyes roughly on the upper third line.
- **Safe zone:** Keep the face within the central 50% horizontally; on phones the frame is
  cropped to a tall 9:19 slice from the centre-right, so nothing essential near the left/right edges.
- **Tone:** Mid to mid-dark overall so white text reads. The **bottom 35% must be darker and
  simple** (shoulder, hair in shadow, dark top): the giant white title sits there. The top 12%
  should be calm for the nav.
- **Avoid:** Direct eye contact, teeth-showing smile, busy salon background, bright white areas
  behind text.
- **Alt:** "Close portrait of a woman with freshly cut, glossy hair in warm daylight"
- **Prompt:** `extreme close-up editorial portrait of a woman with freshly cut glossy chestnut
  shoulder-length waves, face turned up toward window light, eyes looking away, soft out-of-focus
  warm plaster background on the left third, darker shoulder and hair in the lower third, calm,
  premium hair studio campaign`

### IMG-02 · Inline pill A (hair texture)
- **File:** `assets/img/02-pill-hair.jpg` · **Size:** 800×360 (shown as a small rounded pill inside the headline)
- **Subject:** Abstract macro of glossy brown hair strands flowing diagonally. Pure texture, no face.
- **Composition:** Edge-to-edge texture; the pill is tiny (about 170×75 px) so it must read as
  "hair" at a glance. Strong diagonal direction, one highlight band.
- **Tone:** Warm deep brown with a soft clay/copper highlight.
- **Alt:** empty (decorative)
- **Prompt:** `macro photograph of glossy chestnut hair strands flowing diagonally, single soft
  highlight band, abstract texture, no face`

### IMG-03 · Inline pill B (tools)
- **File:** `assets/img/03-pill-tools.jpg` · **Size:** 800×360
- **Subject:** Macro of steel hairdressing scissors lying across a black cutting comb on a slate
  or dark linen surface.
- **Composition:** Scissors blades run left to right through the centre; nothing important in the
  outer 15% (the pill's rounded ends crop it).
- **Tone:** Cool-dark slate background, clean steel highlights. This is the one image allowed to lean cool.
- **Alt:** empty (decorative)
- **Prompt:** `macro of professional steel hairdressing scissors resting on a black comb, dark
  slate linen surface, soft side light, minimal`

### IMG-04 · Services tile (hands at work)
- **File:** `assets/img/04-services.jpg` · **Size:** 1400×1400 (square; displayed roughly 2:1.35 landscape on desktop, so centre-weighted)
- **Where:** Large photo tile inside the "All services" price grid.
- **Subject:** The stylist's hands mid-cut: comb lifting a clean section of damp hair, scissors
  closing on the line. Client seen from behind/side, face not visible.
- **Composition:** Hands and scissors dead centre; the top and bottom 20% may be cropped on
  desktop, the sides on phones. Background mirror blur.
- **Tone:** Mid-dark, warm. A black cutting cape gives contrast against the pale price cards around it.
- **Alt:** "Hands cutting hair with scissors and comb"
- **Prompt:** `close-up of a hairdresser's hands holding a comb and scissors cutting a precise
  line through damp brown hair, client from behind wearing a black cape, blurred mirror background`

### IMG-05 · Category: Cuts
- **File:** `assets/img/05-cat-cuts.jpg` · **Size:** 1400×1400 (square; shown as the Cuts grid tile and at 4:3 in the service detail drawer, so keep subject central)
- **Subject:** A finished blunt cut seen from behind at shoulder height: a perfectly even hemline
  of straight dark hair against a pale wall, a few just-cut hairs on the cape.
- **Composition:** Hemline horizontal across the centre. Calm, graphic.
- **Alt:** "Back view of a freshly cut, even hemline"
- **Prompt:** `back view of a woman's straight dark hair with a perfectly even freshly cut blunt
  hemline, black cape, pale warm plaster wall, graphic and minimal`

### IMG-06 · Category: Colour
- **File:** `assets/img/06-cat-colour.jpg` · **Size:** 1400×1400
- **Subject:** Colour being applied: a tint brush painting a balayage section laid on a board or
  foil, or a small ceramic bowl of mixed colour with brush beside sectioned hair. Gloved hands.
- **Composition:** Brush and painted section in the centre; diagonal direction.
- **Tone:** Warm; the colour mix should be a neutral cream or soft caramel, never purple/blue.
- **Alt:** "Colour being painted onto a section of hair with a brush"
- **Prompt:** `close-up of gloved hands painting cream lightener onto a section of brown hair with
  a tint brush, balayage technique, warm daylight, clean salon background blur`

### IMG-07 · Category: Styling
- **File:** `assets/img/07-cat-styling.jpg` · **Size:** 1400×1400
- **Subject:** A blow-dry in progress: round brush lifting a smooth ribbon of hair, dryer just
  entering the frame edge; or soft finished waves being arranged by hand.
- **Composition:** The curve of hair around the brush in the centre; face cropped out or in soft profile.
- **Alt:** "Blow-dry with a round brush"
- **Prompt:** `close-up of a round brush lifting a smooth glossy ribbon of light brown hair during
  a blow-dry, hairdryer at frame edge, soft motion, warm light`

### IMG-08 · Category: Care
- **File:** `assets/img/08-cat-care.jpg` · **Size:** 1400×1400
- **Subject:** At the wash basin: hands massaging conditioner through wet hair, head resting back,
  eyes closed (face mostly out of frame), water beading.
- **Composition:** Hands and wet hair centre; white basin gives a bright lower area.
- **Tone:** The lightest image of the four categories, still warm.
- **Alt:** "Hands massaging a treatment through wet hair at the basin"
- **Prompt:** `hands massaging a conditioning treatment into wet dark hair at a white salon wash
  basin, client's head resting back with eyes closed, calm, soft daylight`

### IMG-09 to IMG-15 · Recent work (horizontal scrolling gallery)

Seven portfolio shots that slide sideways as the visitor scrolls. They sit on an off-white
background, alternating tall and wide, raised and lowered. **These should be real client photos
as soon as she has them.** Shoot against the same plain wall, same window, so the set matches.
Each shows the **hair**, with the face in profile, three-quarter back, or cropped. Captions under
each already name the style, so no text in the image.

| Slot | File | Size | Subject | Framing notes |
|---|---|---|---|---|
| 09 | `09-work-layers.jpg` | 1200×1600 portrait | Long, soft layers on dark brown hair, seen from behind, slight turn of the head | Hair from crown to mid-back fills the frame; warm pale wall |
| 10 | `10-work-balayage.jpg` | 1600×1200 landscape | Soft caramel balayage on wavy mid-length hair, three-quarter back view by a window | Subject right of centre, daylight streak on the left |
| 11 | `11-work-bob.jpg` | 1200×1600 portrait | Sharp chin-length blunt bob, straight dark hair, clean profile | Profile facing left, jawline and hemline crisp, cool-slate backdrop allowed |
| 12 | `12-work-curls.jpg` | 1400×1400 square | Defined natural curls (type 3–4) after a curl cut, shaped silhouette | Head and shoulders centred, curls fully inside the frame with air around them |
| 13 | `13-work-mens.jpg` | 1200×1600 portrait | Men's scissor cut, textured top, tidy tapered sides, side view | Profile facing right, neckline visible, plain dark top |
| 14 | `14-work-updo.jpg` | 1600×1200 landscape | Low pinned occasion updo with soft face-framing pieces, seen from behind/side | Nape and updo centre-left; bare shoulders or neutral dress strap |
| 15 | `15-work-copper.jpg` | 1200×1600 portrait | Glossy copper/auburn colour, mid-length, light movement | The clay-coloured accent image of the set: copper hair against a pale wall |

- **Alt texts:** already set per slot in `index.html` (`data-alt`).
- **Prompt pattern:** `editorial hair portfolio photo, <subject>, <framing>, plain warm plaster
  wall, real salon client, natural unretouched look`

### IMG-16 · Portrait of the stylist
- **File:** `assets/img/16-portrait.jpg` · **Size:** 1400×1750 (4:5 portrait; the frame shows about 85% of the height at once and drifts slowly, so leave 8% spare top and bottom)
- **Where:** Left half of the dark slate "Story" section.
- **Subject:** **Her, for real.** Standing or leaning beside her styling chair, black apron or
  simple dark top, scissors pouch or comb in hand, relaxed and confident, looking at camera or
  just past it. This is the one image where eye contact is welcome.
- **Composition:** Three-quarter length, subject centred, chair and mirror edge visible for context.
- **Tone:** Warm mid-tones with a darker surround so it sits on the slate background; avoid a
  bright white backdrop.
- **Alt:** "Portrait of the stylist beside her chair" (replace with her name)
- **Prompt (stand-in only):** `three-quarter portrait of a confident woman hairdresser in her 40s
  to 50s wearing a black apron, standing beside a leather styling chair and round mirror, holding a
  comb, gentle smile, warm dim salon interior`

### IMG-17 to IMG-21 · The space (no longer on the homepage)

> The Space section was removed from the homepage. The real salon photos now live on `location.html` as a gallery (`assets/img/loc-*.jpg`, full size from `assets/real/`). The table below is kept for reference.


Five photos scattered around the giant "THE SPACE" title, drifting at different speeds. **These
are now real phone photos of Phenix Salon Suites (unit B-3)**, cropped by hand from the originals
in `assets/real/`. They show the building and lobby, so visitors recognise where to go.

| Slot | File | Size | Subject | Source in `assets/real/` |
|---|---|---|---|---|
| 17 | `17-space-front.jpg` | 1200×1500 (4:5) | Storefront at night, lit sign above the B-3 doors | `storefront.jpg` |
| 18 | `18-space-waterwall.jpg` | 1200×1500 (4:5) | Stone-framed water wall with the etched name | `water-wall.jpg` |
| 19 | `19-space-sign.jpg` | 1600×1200 (4:3) | The backlit sign, cropped wide | `storefront-steps.jpg` |
| 20 | `20-space-desk.jpg` | 1600×1200 (4:3) | Front desk beside the water wall | `front-desk-water-wall.jpg` |
| 21 | `21-space-lobby.jpg` | 1200×1500 (4:5) | Lobby just inside the door, doormat and desk | `lobby-door.jpg` |

- **Still needed:** photos of her own suite (chair and mirror, basin, tools). When they exist,
  swap them in for 18 and 20 so the section shows both the way in and the room itself.
- Not used: `directory.jpg` (lists other tenants), `water-wall-reflection.jpg` (photographer
  visible in the glass), `front-desk-blurry.jpg`, `water-wall-purple-desk.jpg`.
- Do not generate these with AI; invented rooms would misrepresent the place.

### IMG-22 to IMG-25 · First-visit chapters
All four are **1400×1750 (4:5 portrait)** and appear one at a time in the same tall frame, wiping
upward as the visitor scrolls through the four steps. They must match in light and colour so the
change feels like one continuous visit. On phones the frame is a wide 16:10 strip cropped from
the **vertical centre**, so keep the action in the middle third.

| Slot | File | Step | Subject |
|---|---|---|---|
| 22 | `22-visit-consult.jpg` | 01 Consultation | Stylist standing behind a seated client, both looking into the mirror, her hands lightly lifting the client's hair to show length. Seen from behind or in reflection. Warm and unhurried. |
| 23 | `23-visit-wash.jpg` | 02 Wash | Client reclined at the basin, stylist's hands rinsing hair, steam and water detail. Cooler, quieter frame; slate tones welcome. |
| 24 | `24-visit-cut.jpg` | 03 Cut or colour | Close on scissors and comb taking a clean line at the nape or fringe; tiny cut hairs falling. The most precise, detailed frame. |
| 25 | `25-visit-finish.jpg` | 04 Finish | The blow-dry finish: round brush, moving hair, client smiling slightly in soft focus. The brightest, warmest frame: the payoff. |

- **Alt texts:** set per slot in `index.html`.
- **Prompt pattern:** `documentary photo inside a small hair studio, <subject>, same woman
  hairdresser in a black apron, same room, natural window light`

### IMG-26 · Consultation band
- **File:** `assets/img/26-band.jpg` · **Size:** 2400×1200 (2:1 landscape; drifts vertically, leave 12% spare top and bottom)
- **Where:** Full-width dark band behind the white headline "Not sure what to book?"
- **Subject:** Intimate, low-key close-up: back of a neck and shoulder with hair gathered to one
  side, or a hand running through long hair, in deep warm shadow.
- **Composition:** Subject on the **right half**. The **left half must be dark and empty**: the
  headline, paragraph and link sit there in white.
- **Tone:** The darkest image on the site. Deep brown/slate shadows, one warm rim of light.
- **Alt:** empty (decorative)
- **Prompt:** `low-key close-up of a woman's shoulder and neck from behind with long dark hair
  swept to one side, warm rim light from the right, deep brown shadows, large dark empty area on
  the left`

### IMG-27 · Share image (link previews, not shown on the page)
- **File:** `assets/img/27-share.jpg` · **Size:** 1200×630
- **Subject:** A crop of IMG-01 with the wordmark "HAIR STUDIO" (or her name once chosen) set in
  white Archivo, weight 600, expanded width, uppercase, tight tracking, bottom-left. This is the
  only image that contains text.

### Favicon / mark (optional)
- `favicon.svg`, 64×64: a clay (`#B4603D`) circle with white parentheses "( )" in Instrument Serif,
  or her initial between them. Add `<link rel="icon" href="favicon.svg">` to `index.html`.

---

## Not images: details still to fill in

1. **Her details.** Open `script.js`, fill the `SITE` object at the top (name, salon, street, city,
   phone, Instagram, email). Every dotted-underlined placeholder on the page updates automatically.
   The nav wordmark becomes "(Name) Hair".
2. **Services and prices are hers** (in `SERVICES`, script.js). She gave no appointment times, so
   none are shown. The hours block in `index.html` (marked `data-assumed`) is still a stand-in.
3. **Booking form.** With `SITE.email` set it opens the visitor's email app with the request
   filled in. For real submissions, wire the `submit` handler in section 4 of `script.js` to a form
   service or her booking system (Square, Fresha, Booksy, etc.) and link the "Book" buttons there.
4. **Reviews.** Deliberately left out: no invented testimonials. When she has real ones, add a
   section between "First visit" and "The space".
5. **Page title and description** in `<head>` should gain her name and city for search.

## What moves on the page (for reference when judging images)

- Hero: photo settles from a slight zoom, title letters rise, photo drifts slower than the scroll.
- About: headline words light up as you scroll; the two pills sit inside the sentence.
- Services strip: a ticker that leans in the scroll direction.
- Services: tabs and cards fill with ink on hover; cards re-deal on tab change; details slide in from the right.
- Work: the page pins and the gallery travels sideways (a swipe rail on phones).
- Story, Space: photos wipe open from the top and drift at different speeds.
- First visit: one pinned frame, four photos wiping over each other as the steps pass.
- All motion is disabled for visitors who prefer reduced motion.

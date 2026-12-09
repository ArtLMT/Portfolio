# Design notes

Current as of PORT-010. This file describes what `index.html` and `style.css` actually do.

## Direction
Dark, warm, photo-led. The maker's portrait (`assets/LMT2.jpg`, low-key light on black) sets the mood: the page background matches the photo's black so the portrait fades into the page. Product screens are the visual evidence of the work and are shown large without any click.

## Tokens
- Background `#0a0908`, ink `#f2ede6`, muted `#a1988d`, hairline `rgb(242 237 230 / .14)`
- Accent `#f0a45c` (warm lamp tone): eyebrow labels, list ticks, the glowing dot before the "Open to" line, focus ring, link and email underlines
- One typeface: Be Vietnam Pro 400/600/700, self-hosted (full Vietnamese coverage for the name). Display sizes 700 with tight negative tracking. No serif, no italic-word headline device.

## Structure
1. Sticky bar: name and nav.
2. Hero: name as the headline, the maker's own one-paragraph intro, an "Open to" line, primary button + text link; portrait on the right (top on phones) with a masked fade.
3. Selected work: one block per real project. Number, title, Type / Built with / Status, a large screenshot, and a side column with pitch, three facts, and a second screenshot (project links will be added by the maker). The second project mirrors the layout.
4. How I work: the maker's real loop, taken from their own sessions and notes: research first, write it down (decision, reason, what done looks like), build (AI agents do the first pass), test against the note.
5. Contact: large prompt, one honest line, and email.

Only real projects are listed. No sample entries.

## Responsive
At 1000px or narrower, projects stack and the side column splits into text and image. At 720px or narrower, the portrait sits above the name, which overlaps the faded edge, and everything is one column. Below 1180px the project info row sits under the title; it wraps rather than overflowing. Process steps are 4 columns, 2 at 1000px or narrower, 1 on phones. Checked at 1440, 1024, 375 and 320 CSS px with no horizontal overflow.

## Motion
- Short fade/rise on hero load, disabled under `prefers-reduced-motion`.
- Signature detail (the only one): the Room of Memories main image starts as the real capture with the tree lights and fire off, and the lights come on once (1.6s crossfade to the lit capture) when it is 60% in view. Under reduced motion it switches without a fade; without JavaScript only the lit image shows.

## Project images (PORT-009)
- Room of Memories (finished): finished room, dark then lit (see Motion), shown whole; the letter close-up beside it. Links to the live room at https://room.artlmt.com ("Walk into the room"). No source link: the repository is private.
- FlowerPlus (in development, not public): the full bouquet builder page with the app header as the main image; beside it the shop's proposal cropped to the price change.
- `.shot.main.whole` shows a main image at its own aspect ratio.

## Raster provenance
- LMT2.jpg: supplied by the maker.
- og-card.png: link-preview card (1200×630), rendered from tools/og-card.html with headless Chrome. Uses LMT2.jpg and the page's own type and colours.
- rom-room.jpg, rom-letter.jpg: copied from room-of-memories-landing/assets/screenshots/room-overview.jpg and letter.jpg, captured from the finished Room of Memories app at commit 2528888 (see that folder's capture.json).
- rom-room-dark.jpg, rom-room.jpg: captured for this page from Room of Memories at commit 2528888 (clean tree) with a copy of room-of-memories-landing/tests/capture-room.mjs: 1500×950 headless Edge, clip 1500×860, before and after the real tree and fireplace controls. The source project was not changed.
- fp-builder.webp: FlowerPlus report capture screenshots-2026-11-26-v2/02-custom-builder.png (2880×1800) resized to 1600×1000.
- fp-proposal.webp: from screenshots-2026-11-26-v2/04-customer-proposal.png; only the proposal title and the two change rows are kept (the account email and order number are cut out).
- flowerplus.webp is kept for the design studies.
- room.png, album.png, shop.webp, florist.webp, flowerplus.webp are no longer used on the homepage (kept for the design studies).

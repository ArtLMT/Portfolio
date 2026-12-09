# Design notes

Current as of PORT-007. This file describes what `index.html` and `style.css` actually do.

## Direction
Dark, warm, photo-led. The maker's portrait (`assets/LMT2.jpg`, low-key light on black) sets the mood: the page background matches the photo's black so the portrait fades into the page. Product screens are the visual evidence of the work and are shown large without any click.

## Tokens
- Background `#0a0908`, ink `#f2ede6`, muted `#a1988d`, hairline `rgb(242 237 230 / .14)`
- Accent `#f0a45c` (warm lamp tone): eyebrow labels, list ticks, focus ring, email underline
- One typeface: Be Vietnam Pro 400/600/700, self-hosted (full Vietnamese coverage for the name). Display sizes 700 with tight negative tracking. No serif, no italic-word headline device.

## Structure
1. Sticky bar: name and nav.
2. Hero: name as the headline, one-paragraph intro, primary button + text link; portrait on the right (top on phones) with a masked fade.
3. Selected work: one block per real project. Number, title, Type / Built with / Status, a large screenshot, and a side column with pitch, three facts and a second screenshot. The second project mirrors the layout.
4. How we'd work: three steps.
5. Contact: large prompt and email.

Only real projects are listed. No sample entries.

## Responsive
At 1000px or narrower, projects stack and the side column splits into text and image. At 720px or narrower, the portrait sits above the name, which overlaps the faded edge, and everything is one column. Checked at 1440, 375 and 320 CSS px with no horizontal overflow.

## Motion
Short fade/rise on hero load only, disabled under `prefers-reduced-motion`.

## Project images (PORT-008)
- Room of Memories (finished): the finished lit room as the main image, shown whole; the letter close-up beside it. "Source on GitHub" link.
- FlowerPlus (in development, not public): the bouquet builder as the main image, shown whole so the running total is visible; a phone product page cropped to the price beside it. A plain note says it runs locally and a demo can be shown on a call.
- `.shot.main.whole` shows a main image at its own aspect ratio; `.shot.phone` crops a tall phone capture from the top.
- Below 1180px the Type/Built with/Status row sits under the project title (it overflowed at 1024px before).

## Raster provenance
- LMT2.jpg: supplied by the maker.
- rom-room.jpg, rom-letter.jpg: copied from room-of-memories-landing/assets/screenshots/room-overview.jpg and letter.jpg, captured from the finished Room of Memories app at commit 2528888 (see that folder's capture.json).
- flowerplus.webp (builder), fp-mobile.webp: FlowerPlus/landing-page/assets/screens/builder.webp and mobile.webp.
- room.png, album.png, shop.webp, florist.webp are no longer used on the homepage (kept for the design studies).

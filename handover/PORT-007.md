# PORT-007 — Homepage rebuild with real identity

Status: Waiting for review.
Scope: personal-portfolio homepage (`index.html`, `style.css`). Room of Memories and FlowerPlus were only read as sources of project facts.

## Why
The earlier versions (PORT-001 to PORT-006) changed direction each round and were mostly made of placeholders. DESIGN.md also no longer matched the CSS. The maker has now supplied their name (Lê Minh Thành) and a portrait (assets/LMT2.jpg).

## Done
- Rebuilt the homepage in a dark, photo-led style using one typeface (Be Vietnam Pro). DESIGN.md now matches the code.
- Hero uses the real name and portrait.
- Only the two real projects are listed. Product screenshots show without a click; the florist stock image and the disclosure toggles are gone. Each project lists its type, its stack and that it is in development.
- Removed `site.js`, which nothing uses any more.

## Verified
In the in-app browser at 1440, 375 and 320 CSS px: no horizontal overflow, all images load, and Vietnamese glyphs render in Be Vietnam Pro.

## Open items
- Contact email is still a placeholder.
- There are no live or demo links for either project.
- The maker's exact role on FlowerPlus is not stated; the page only says what was built and with what stack.
- Copy is a draft written in the maker's voice and needs their approval.
- The design studies in design/ are untouched and now superseded.

Review follow-up: removed the generic process section and its navigation link. Verified all remaining homepage fragment links resolve.

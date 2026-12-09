# PORT-009 — FlowerPlus images and the "more me" pass

Status: Waiting for review.
Scope: `index.html`, `style.css`, new images in `assets/`, `DESIGN.md`. Room of Memories, its landing and FlowerPlus (including the report captures in the FlowerPlus vault) were read only.

## Why
The user said the FlowerPlus image was still not good. They also approved changes based on a subagent's research into what makes the page feel like the maker: warm light coming on in the dark, small specific details, honest wording, and working through tickets, AI agents, browser checks and handover notes.

## Done
- FlowerPlus: the main image is the full bouquet builder page from the report captures (high resolution, with the app header). Beside it is the shop's proposal, cropped to "add 3 stems of silver leaf, 91.000đ → 115.000đ". The phone product page with its stock-looking basket photo is gone. The stack now includes PostgreSQL and Redis. The role reads "designed and built by me". The facts now cover stock tracked by batch and expiry date, and the staff AI assistant.
- Signature detail: the Room of Memories image is captured fresh with the tree lights and fire off, and the lights come on once when it scrolls into view.
- Process: "How we'd work" (Listen, Prototype, Build & test) became "How I work", with the real loop in four steps. The claim about testing on "real phones" was removed.
- Hero: added "Open to freelance websites for individuals and small brands." The maker's own paragraph is unchanged.
- Contact: added "I'll tell you what I can build, and what I can't yet."
- Fixed an overflow at 1440px: the FlowerPlus info row now wraps.

## Verified
In the in-app browser at 1440, 1024, 375 and 320 CSS px: no horizontal overflow, all images load, and the lights switch from the dark to the lit state after scrolling to the room.

## Open items
- The maker should approve the new wording: Process steps, contact line, FlowerPlus pitch, and "demo on a call".
- The difference between the dark and lit captures is the fire and the tree bulbs. The string lights are on in both, so the change is subtle.
- Still open: the real email, whether the GitHub repository is public and any live URL, the internship question, and the use of "Art".

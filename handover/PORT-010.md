# PORT-010 — Remove source link and demo note, real process

Status: Waiting for review.
Scope: `index.html`, `DESIGN.md`.

## Why
The user said the Room of Memories source is private, so the page should not link to it. They will add project links themselves, so the "demo on a call" note goes too. They also said the Process was wrong: they research first, then write notes, then implement and test.

## Done
- Removed the "Source on GitHub" link from Room of Memories.
- Removed the FlowerPlus note "Not public yet. It runs locally; I can show you a live demo on a call."
- Rewrote "How I work" as Research first → Write it down → Build → Test. Evidence from the user's other sessions and files:
  - They told agents "research first, not by feeling" (FlowerPlus UI/UX session, 2026-11-22).
  - They researched before deciding: GHN shipping alternatives, the Cloudflare deployment risk assessment.
  - They keep decision records and day plans in the FlowerPlus vault (`Notes/Plans/`), and handover tickets in Room of Memories and this project.
  - They run test and verification sessions: payment verification and testing, unit tests, demo scripts.

## Verified
In the in-app browser at 1440, 1024 and 375 CSS px: no horizontal overflow, and no `.links` elements remain.

## Open items
- Room of Memories now links to its live site, https://room.artlmt.com (checked: it loads). FlowerPlus has no public link yet.
- The maker approves the Process wording.

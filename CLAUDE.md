# Romain Faure portfolio

Portfolio site for a photographer and videographer in Amsterdam. Plain HTML, CSS and JS, no build step.
Read `DESIGN.md` before any visual change and `PRODUCT.md` before writing or restructuring content.

## Branches
- Work directly on `full-site`. Do not create new branches.
- `main` is the live site (GitHub Pages). Never push or merge to it unless Romain asks to publish.
- The content from before the redesign (texts, photo walls, Instagram links) is in commit `7dc8072`.

## Structure
- `index.html`: home. Romain comes first, then the work.
- `concerts/`, `comedy/`, `reels/`, `events/`: one shared layout. Apply layout changes to all four.
- The logo, menu, footer and opening script are repeated in all five pages. Change them everywhere.
- `internship/`: separate recruiter page with its own design and `DESIGN.md`. Leave it unchanged unless asked.
- `assets/site.css`, `assets/site.js`: shared by every page except `internship/`.
- `assets/data.js`: projects in the sliding boxes on the home page.
- Paths start with `/`. Preview with `python3 -m http.server`, then open http://localhost:8000.

## Keep these
- Sliding boxes: horizontal (3:2) in the centre, vertical (4:5) on each side, all three from the same project. One slide moves two boxes and brings in the next project. They start low, so visitors scroll to see them in full.
- The "Write a message" field opens the visitor's own email app with the text filled in. The site has no server.
- Logo: one colour only, navy or white, never red. The opening animation plays only when someone arrives from outside the site. Details are in `DESIGN.md`.
- Red is only for the main contact buttons. No cream backgrounds, use the off-white.

## Rules
- Romain also works on this site in other chats. Fetch `full-site` before starting and never overwrite newer commits.
- Never invent clients, numbers, quotes or results. Mark missing content as a placeholder.
- Check desktop (1440px) and phone (390px and 320px) after each change: no sideways scrolling, no script errors.
- Keep keyboard use, visible focus and reduced motion working.
- This repo is public. Do not commit private information.

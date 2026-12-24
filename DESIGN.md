# Design system (full site)

Based on the Ramp style analysis by getdesign.md (https://getdesign.md/design-md/ramp), adapted to a portfolio. `/internship/` keeps its own older system, described in `internship/DESIGN.md`.

## Colour
| Role | Value | Use |
|---|---|---|
| Lime | `#e4f222` | Main action only: "Email me", "Book a shoot" |
| Ink | `#0c0a08` | Headlines, text |
| Muted | `#62615f` | Second half of headlines, supporting text (a little darker than the source, for contrast on stone) |
| White | `#ffffff` | Page background |
| Stone | `#f4f2f0` | Home hero, cards, contact band |
| Lines | `#d2cecb`, `#dfdddb` | Hairlines and card outlines |
| Charcoal | `#1a1919` | Second action, footer |

Never use lime for text, icons or large areas. The tan, sage, clay and blue-grey fills only mark empty image slots.

## Type
Inter, regular weight only, hosted in `fonts/`. Emphasis comes from size and from the two-tone headline: first clause in ink, the rest in muted.
Sizes: 64 display, 48 section, 28 subsection, 20 card title, 18 lead, 16 body, 14 to 15 small. Large sizes shrink on phones.

## Shape and space
Radii: 6 buttons, 8 large button, 12 cards and media. The sliding boxes have square corners and touch each other. No shadows. 128px between sections, 64px side margins, 1440px maximum width.

## Sliding boxes (home)
- The row alternates horizontal (3:2) and vertical (4:5) boxes. Centre and both sides show one project; the outer edges show the previous and next projects.
- One step moves two boxes and brings the next project to the centre.
- They move every 5 seconds, pause on hover, and stop once the visitor uses them. Arrows, arrow keys, swipe and clicking a side box all work. No automatic movement with reduced motion on.
- The boxes start low, so the visitor scrolls to see them in full.
- Projects are listed in `assets/data.js`.

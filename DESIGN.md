# Design system (full site)

Based on the Ramp style analysis by getdesign.md (https://getdesign.md/design-md/ramp), adapted to a portfolio. `/internship/` keeps its own older system, described in `internship/DESIGN.md`.

## Colour
Palette: https://coolors.co/palette/780000-c1121f-fdf0d5-003049-669bbc (its cream is replaced by an off-white)

| Colour | Value | Job |
|---|---|---|
| Red | `#c1121f` | The main action only ("Send email", "Book a shoot"), with white text |
| Deep red | `#780000` | The main button when hovered. Nothing else in the interface |
| Navy | `#003049` | All main text, second buttons, footer |
| Off-white | `#f5f4f0` | Cards, contact band, small labels |
| Blue | `#669bbc` | Small support: text selection, empty image slots. Never text on white or off-white (contrast 3:1 or less) |
| White | `#ffffff` | Page background, home hero included, so photos keep their own colours |

Neutrals mixed from the palette: muted text `#4a6678`, lines `#dad8d1`, off-white hover `#e9e7e1`, navy hover `#0e4463`, muted text on navy `#a9c6d8`.

Rules:
- Balance: mostly white and off-white, then navy, with red as the smallest part.
- Red means "contact me". No red headlines, icons or backgrounds.
- Never put red on navy (contrast 2.2:1) or red next to blue.
- One red button per section; the one beside it is navy or plain.
- Photos bring the other colours. The coloured fills in empty image slots disappear once real images are in.

## Logo
"One line, square bar": the F lies on its back as a square ground, the R is one round line that rises, drops, turns just above the F's short bar and climbs in a straight line. It stands for learning through trial and error.
- One colour only: navy on white or off-white, white on navy. Never red, because red means "contact me".
- 30px beside the name (26px on phones up to 420px wide), 11px gap. It is inline in each page's header, so change it in all five.
- `icon.svg` (browser tab) is the same logo without the F's bottom bar, white on a navy tile, because the full logo gets crowded at 16px.

### Opening
The logo draws in the middle of the screen, then moves to its place in the bar (1.9 seconds, in `assets/site.js`). It plays when someone arrives from outside the site, on any page except `/internship/`. It doesn't play on reloads, links between pages, `#` links or with reduced motion on. Any click, key or scroll skips it. Nothing is stored in the visitor's browser.

## Type
Inter, regular weight only, hosted in `fonts/`. Emphasis comes from size and from the two-tone headline: first clause in navy, the rest in muted.
Sizes: 64 display, 48 section, 28 subsection, 20 card title, 18 lead, 16 body, 14 to 15 small. Large sizes shrink on phones.

## Shape and space
Radii: 6 buttons, 8 large button, 12 cards and media. The sliding boxes have square corners and touch each other. No shadows. 128px between sections, 64px side margins, 1440px maximum width.

## Sliding boxes (home)
- The row alternates horizontal (3:2) and vertical (4:5) boxes. Centre and both sides show one project; the outer edges show the previous and next projects.
- One step moves two boxes and brings the next project to the centre.
- They move every 5 seconds, pause on hover, and stop once the visitor uses them. Arrows, arrow keys, swipe and clicking a side box all work. No automatic movement with reduced motion on.
- The boxes start low, so the visitor scrolls to see them in full.
- Projects are listed in `assets/data.js`.

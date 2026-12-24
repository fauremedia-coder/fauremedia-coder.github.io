# Romain Faure, Photo and Video Work

Portfolio of Romain Faure, photographer and videographer in Amsterdam.

## Pages
| URL | For |
|---|---|
| `/` | Home: one door to each kind of work |
| `/concerts/` | Venues and artists booking a concert photographer |
| `/comedy/` | Comedy nights: poster shoots and full-show films (The JR Scheme) |
| `/reels/` | Brands: short videos for OnTap and Rostra |
| `/events/` | Event organisers: Rostra launches and chess tournament |
| `/internship/` | Recruiters: the original one-page internship version, kept as it was |

Each page ends with its own contact block, and the email link opens with a matching subject line.

## Files
- `assets/site.css`, `assets/site.js`: shared by every page except `/internship/`, which keeps its own inline copy.
- `icon.svg`: browser tab icon. `/internship/` keeps the older `favicon.svg`.
- `assets/data.js`: the projects shown in the sliding boxes on the home page.
- `img/`, `fonts/`, `files/`: media, Inter (site) and Archivo (`/internship/`) fonts, CV.

All paths start with `/`, so the site must be served from the root of a domain (GitHub Pages user site or a custom domain). There is no build step. To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

# benchbook.ca

The marketing site for [Bench Book](https://app.benchbook.ca), the hockey coaching app.

Plain HTML and CSS with no build step, so it's fast and cheap to host. It uses the app's crest, colours (rink navy, electric blue to ice cyan, goal-light red) and the Plus Jakarta Sans typeface, and follows the visitor's light or dark preference with a toggle.

| Path | What it is |
|---|---|
| `index.html` | Home page: hero, features (board, practices, reports, schedule, game stats, budget, equipment, seasons, polls), staff roles, integrations, AI add-on, pricing, security, FAQ |
| `hockey-practice-planner.html` | Landing page: practice planner, drill board, starter library, CoachThem/IHS import, a 60-minute practice guide, FAQ |
| `hockey-lineup-builder.html` | Landing page: game rosters and lines, schedule link, game day, a line-building guide, FAQ |
| `associations.html` | Landing page for minor hockey associations: how it works, dashboard, season pricing, FAQ |
| `privacy.html` | Privacy summary. Have it reviewed before launch. |
| `404.html` | Not-found page |
| `assets/styles.css` | All styles, with light and dark colour tokens at the top |
| `assets/site.js` | Theme toggle, mobile menu and scroll reveal |
| `assets/img/` | Product screenshots (WebP), taken from the app with a fictional demo team, each also at 800 and 1200 px wide (`-800`, `-1200`) for phones |
| `assets/fonts/` | Plus Jakarta Sans, self-hosted (one variable font file, SIL Open Font License) so the page doesn't wait on Google Fonts |
| `assets/og.png` | 1200×630 image shown when the site is shared on social media or in messages |

## Preview locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deploy on Render (free static site)

1. In Render, choose **New → Blueprint** and pick this repository. `render.yaml` creates a static site called `benchbook-site` with security headers.
2. Under the site's **Settings → Custom Domains**, add `benchbook.ca` and `www.benchbook.ca`, then create the DNS records Render shows at your registrar.
3. The app itself stays at `app.benchbook.ca` (its own Render service).

Every push to `main` redeploys the site.

## Editing

- **Copy:** edit the HTML directly. Prices appear on the home page (AI section, pricing cards, FAQ and the JSON-LD block in `<head>`) and on the three landing pages (FAQ, and the association tiers on `associations.html`). Each landing page's FAQ is repeated in its JSON-LD (`FAQPage`) block: change both.
- **Screenshots:** replace the files in `assets/img/` with images of the same name, 1600px wide, and regenerate the `-800` and `-1200` copies (the page picks the right size per screen).
- **SEO:** the title, description and JSON-LD block in `index.html`'s `<head>` are what search engines show. Update `<lastmod>` in `sitemap.xml` when a page changes.
- **Contact email:** `hello@benchbook.ca` is used in the footer and on the privacy page.

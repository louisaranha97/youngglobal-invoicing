# YoungGlobal eInvoicing landing page

Test site: https://test.dubaimediatechnology.com

Plain HTML, CSS and JavaScript. There is no build step: edit a file on `main` and GitHub Pages publishes it.

| File | What it holds |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The landing page |
| `signin.html`, `portal.html` and their `.js` files | The sample client portal |
| `demo.js` | Preview prices, and the browser-only store behind the portal |
| `assets/` | Images and the Manrope font (SIL Open Font License) |
| `CNAME` | The web address. GitHub Pages reads this file |

## Run it locally

    python3 -m http.server 4173

Then open http://localhost:4173.

## Before this goes live

- **Enquiry form:** it saves to the visitor's browser tab only. Connect it to a real inbox or CRM.
- **Prices:** set in `demo.js` and repeated in the text of `index.html`. Both are preview figures.
- **Search engines:** each page has a `noindex` tag. Remove it from `index.html` at launch.
- **Deadlines:** set in the last part of `app.js`, from Ministerial Decision 244 of 2025 as amended by Decision 66 of 2026. Recheck them, and the penalties in the questions section, against the Ministry of Finance site.

# Pole Position IT — Netlify-ready static site

## Deploy (Netlify)
1) Drag-and-drop this folder into Netlify (or connect a Git repo).
2) Publish directory: `.`
3) No build command needed (pure static).

## Netlify Forms
- The Contact form uses Netlify Forms automatically.
- After first deploy, submissions appear in Netlify → Forms.

## Where to edit
- Home page: `index.html`
- Other pages: `solutions.html`, `learn.html`, `about.html`, `contact.html`
- Styles: `assets/css/styles.css`
- Header animation + chips: `assets/js/header-animation.js`
- Pricing estimator + mobile menu: `assets/js/main.js`

## Replace the F1 outline
- Swap the SVG path `id="carPath"` (and the matching base path) with your exported SVG outline.
- Keep it as a single continuous path for the cleanest "draw-on" effect.


## Architecture + copy map
- See `content-map.md` for the page-by-page structure and copy map.

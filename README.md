# diorame-landing

Static site for [Diorame](https://diorame.com), a free, browser-based 2D illustration app with automatic 3D depth, cinematic cameras and Risograph-style printing. Bilingual (Spanish of Spain and English), plain HTML, CSS and JS: no framework, no build step.

## Pages

| Page | EN | ES |
|------|----|----|
| Landing | `/en/` | `/es/` |
| Risograph app (SEO discovery page, live) | `/en/risograph-app/` | `/es/app-risografia/` |
| Parallax illustration (SEO discovery page, live) | `/en/parallax-illustration/` | `/es/ilustracion-parallax/` |
| Install as an app (PWA guide, live) | `/en/install-app/` | `/es/instalar-app/` |
| View a drawing in 3D on your phone (Diorama mode, SEO discovery page, live) | `/en/view-drawing-in-3d-on-phone/` | `/es/ver-dibujo-3d-movil/` |

Home sections, in order: Draw (`#dibuja` / `#draw`), Import (`#importa` / `#import`: images and PSD as layers, up to 10), Animate, Cinema (with DoF Sweep and video export / Record take), Diorama (`#diorama`: the viewer, send to phone by QR or link, fixed `?ver=` links; mode pill screenshot and iPad test video), Super Riso, Print, FAQ (the "Diorama mode" group, `#faq-diorama`). A new section goes in the nav, the phone menu and the JSON-LD FAQ in both languages. The home's JSON-LD also carries a `featureList` for the app: keep it in step with the sections.

Every page has its twin in the other language, linked with `hreflang` and listed in `sitemap.xml`. When you add or rename a page, update both languages, the footer links, the language switcher, `sitemap.xml` and this table in the same commit.

## Structure

```
landing/
├── index.html          # noindex redirect to /en/ or /es/ by browser language
├── en/, es/            # landing and its sub-pages, one folder per language
├── assets/
│   ├── site.css        # the one stylesheet, shared (bump ?v=N in every page when it changes)
│   ├── site.js         # shared behaviour (menu, reveal, FAQ, plates)
│   ├── analytics.js    # GoatCounter, anonymous, no cookies
│   ├── fonts/          # self-hosted Manrope, Sora and Chewy
│   ├── paper/          # paper textures
│   ├── diorama/        # hero layers
│   ├── img/, video/    # optimised images (webp) and clips (`pill-modos-*` is the Draw / Cinema / Diorama pill, `diorama-visor.*` the iPad test, trimmed, no audio, `diorama-movil.*` the viewer in a phone-sized window with simulated tilt: the real viewer, `?ver=diorama-3d`, driven frame by frame with Chromium's device-orientation override and a virtual clock; say "simulated" in the caption)
├── sitemap.xml, robots.txt
└── .github/workflows/deploy.yml
```

## Deployment

Pushing to `main` runs `deploy.yml`, which publishes the repository root to the `gh-pages` branch (GitHub Pages, custom domain `diorame.com`). The app itself lives at `diorame.dumaker.com` and the print studio at `super-riso.dumaker.com`; links to the app carry `?ref=landing`.

## Copy and design rules

- Spanish of Spain; no long dash; Diorame is free forever (say "úsalo", never "pruébalo"); no version numbers.
- Accent `#9a0ff8`, pill buttons, paper and ink look, hand-made feel. Tokens are in the first lines of `assets/site.css`.
- Phones cannot draw (say so), but they can view: the Diorama section and its FAQ say that a phone is the place to look at a drawing as a diorama. Privacy wording for the transfer ("Send to phone"): encrypted, direct from device to device, no Diorame server holds the drawing; the two devices find each other through public third-party servers. Copy it from the app's `viewer.send.*` strings, never stronger.
- Every visible text exists in both languages. Descriptions of app behaviour are checked against the app's code before they are written.
- Animations respect `prefers-reduced-motion`.
- Phones (viewport < 768px, the same cut as the app's mobile lock screen) never get "open the app". Every hero (home and sub-pages) swaps it for the `.share-wrap` block in `site.css`: a "send yourself the link" button (`#share-btn`, handled in `site.js`) with the tablet and desktop icons and a two-line note glued right under it, so the reason is visible. The nav, maker and footer open buttons are hidden on phones (`.no-mobile`). A new page with an open-app hero button must copy that block.
- Touch devices (phones and tablets; `navigator.maxTouchPoints > 0`, the app's `isTouchDevice()`, never user-agent) also get `.viewer-row` / `.viewer-cta` in every hero: the app welcome's two-line button «Asómate a un diorama» / «Step inside a diorama» (copy from `viewer.cta.*` in the app dictionaries, icon `view-mode`), linking to `https://diorame.dumaker.com/?ver=1&ref=landing` (opens the diorama viewer directly). `site.js` adds `.touch` to `<html>`; without it the block stays hidden. Event: `lp_open_viewer/hero`. A new page with a hero must copy the block.

## Local preview

```
python -m http.server 8743
```

then open `http://localhost:8743/es/` or `/en/`.

## License

[CC BY-NC-SA 4.0](LICENSE), (c) 2026 Moisés (Dumaker)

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

`/mesa/` is not a page: it was the augmented reality test (22 Dec 2026), now part of the app ("Put it on your table", Diorama mode), and only forwards to the diorama viewer for whoever kept the link. `noindex`, out of `sitemap.xml`.

Home sections, in order: Draw (`#dibuja` / `#draw`), Cinema (`#cine` / `#cinema`, with Living ink and Space side by side, DoF Sweep and video export / Record take), Super Riso (`#super-riso`), Print (`#imprime` / `#print`, the Lab), «Y puedes hacer mucho más» / "And you can do much more" (`#mas` / `#more`), author, Chip in, FAQ (the "Diorama mode" group, `#faq-diorama`, goes after the Super Riso one).

The order is the product's hierarchy and is a decision, not an accident: drawing easily first, then Cinema and its depth, then Super Riso and the Lab. Everything else is a card in the `#mas` / `#more` block (`.xgrid` / `.xcard`): Import (`#importa` / `#import`), Diorama (`#diorama`), Animate (`#anima` / `#animate`) and Perfect shapes (`#formas-perfectas` / `#perfect-shapes`). A card shows its picture, heading and lead; its steps and facts live in a `<details>` below, always in the HTML so search engines and AI crawlers read them. A new feature goes in as a card there unless it changes the hierarchy. Those ids are linked from outside the home: never rename them.

The nav and the phone menu carry only the main sections plus the block and the FAQ, the same list in every page. The JSON-LD FAQ is kept in both languages, and the home's JSON-LD also carries a `featureList` for the app, in the same order as the sections.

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
│   ├── img/, video/    # optimised images (webp) and clips (`pill-modos-*` is the Draw / Cinema / Diorama pill, `diorama-visor.*` the iPad test, trimmed, no audio, `diorama-movil.*` the viewer in a phone-sized window with simulated tilt: the real viewer, `?ver=diorama-3d`, driven frame by frame with Chromium's device-orientation override and a virtual clock; say "simulated" in the caption; `diorama-mesa.mp4` is "Put it on your table" filmed at home by Moisés on 22 Dec 2026, seven cuts, 640 x 960, no audio or metadata, cropped so the shelves and the framed art stay out; `tinta-viva.*` is Living ink on Moisés's ghosts drawing, sent by him for this: few, thick strokes, because on a phone a dense drawing does not show the ink moving; his own settings (strength 3.1, mark 1.05, continuous), four framings, painted frame by frame by the app's export render, 30 fps; `espacio-es.*` / `espacio-en.*` is the Space window used in the real app with the example scene, one per language because its texts show, with the cursor drawn on top)
├── mesa/               # redirect to the diorama viewer (see Pages)
├── sitemap.xml, robots.txt
└── .github/workflows/deploy.yml
```

## Deployment

Pushing to `main` runs `deploy.yml`, which publishes the repository root to the `gh-pages` branch (GitHub Pages, custom domain `diorame.com`). The app itself lives at `diorame.dumaker.com` and the print studio at `super-riso.dumaker.com`; links to the app carry `?ref=landing`.

## Copy and design rules

- Spanish of Spain; no long dash; Diorame is free forever (say "úsalo", never "pruébalo"); no version numbers. The licence (CC BY-NC-SA) bars commercial use: say "código público" / "source-available", never "código abierto" / "open source".
- Accent `#9a0ff8`, pill buttons, paper and ink look, hand-made feel. Tokens are in the first lines of `assets/site.css`.
- Phones cannot draw (say so), but they can view: the Diorama section and its FAQ say that a phone is the place to look at a drawing as a diorama. Privacy wording for the transfer ("Send to phone"): encrypted, direct from device to device, no Diorame server holds the drawing; the two devices find each other through public third-party servers. Copy it from the app's `viewer.send.*` strings, never stronger.
- Augmented reality ("Ponerlo en la mesa" / "Put it on your table") is part of Diorama: a sentence, a step and half of the picture in its card (`.duo`: the viewer "in your hand" on the left, the table on the right, in the same 4:3 space as the other cards), a FAQ, and the phone page with the same clip. It completes the phone viewer, it does not replace it or go before it. Never a section of its own. Where it works (iPhone and iPad in Safari or Chrome; Android in Chrome with ARCore) and what it says about the camera come from the app's `viewer.table.*` strings.
- Living ink and Space (`.cine-shot`) are a pair inside Cinema, never sections of their own. The number of effects appears three times per language (heading and list, FAQ, JSON-LD): change them together. Space also has its clip on the parallax page and a line on the phone page; the parallax page must not say that layers cannot be placed by hand.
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

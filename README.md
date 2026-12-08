# diorame-landing

Static site for [Diorame](https://diorame.com), a free, browser-based 2D illustration app with automatic 3D depth, cinematic cameras and Risograph-style printing. Bilingual (Spanish of Spain and English), plain HTML, CSS and JS: no framework, no build step.

## Pages

| Page | EN | ES |
|------|----|----|
| Landing | `/en/` | `/es/` |
| Risograph app (SEO discovery page, live) | `/en/risograph-app/` | `/es/app-risografia/` |
| Parallax illustration (SEO discovery page, live) | `/en/parallax-illustration/` | `/es/ilustracion-parallax/` |
| Install as an app (PWA guide, live) | `/en/install-app/` | `/es/instalar-app/` |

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
│   ├── img/, video/    # optimised images (webp) and clips
├── sitemap.xml, robots.txt
└── .github/workflows/deploy.yml
```

## Deployment

Pushing to `main` runs `deploy.yml`, which publishes the repository root to the `gh-pages` branch (GitHub Pages, custom domain `diorame.com`). The app itself lives at `diorame.dumaker.com` and the print studio at `super-riso.dumaker.com`; links to the app carry `?ref=landing`.

## Copy and design rules

- Spanish of Spain; no long dash; Diorame is free forever (say "úsalo", never "pruébalo"); no version numbers.
- Accent `#9a0ff8`, pill buttons, paper and ink look, hand-made feel. Tokens are in the first lines of `assets/site.css`.
- Every visible text exists in both languages. Descriptions of app behaviour are checked against the app's code before they are written.
- Animations respect `prefers-reduced-motion`.

## Local preview

```
python -m http.server 8743
```

then open `http://localhost:8743/es/` or `/en/`.

## License

[CC BY-NC-SA 4.0](LICENSE), (c) 2026 Moisés (Dumaker)

# CLAUDE.md (landing)

Static bilingual site (ES/EN) for Diorame. Read `README.md` first: it lists the pages, the structure, the deploy and the copy rules.

## Documentation rule

A change is not done without its docs in the same commit. When a commit adds, renames or removes a page, an asset folder, a deploy step or a copy rule, `README.md` (and this file, if the rule changes) is updated in that same commit, together with `sitemap.xml`, the footer links and the language switcher.

The closing message of every task states which docs were touched, or says explicitly that none needed to be.

## Working rules

- Describe app behaviour only after checking it in the app's code (`../app`, and its `REFERENCE.md` / `CLAUDE.md`).
- Both languages ship together, ES first. Bump `?v=N` of `assets/site.css` in every page when the stylesheet changes.
- Phone behaviour: below 768px the hero "open app" button becomes the `.share-wrap` send-link block (button + tablet/desktop icons + note). Touch devices (any width) also see the `.viewer-row` button (app's `viewer.cta.*` copy, `?ver=1`), shown by `.touch` set in `site.js`; keep it in every hero. Keep the 768px cut equal to the app (`useIsMobile`) and the wording close to its lock screen (`modal.mobile.*`).
- Home hierarchy: Draw, Cinema, Super Riso, Print; everything else is a card in the `#mas` / `#more` block (see `README.md`). Do not give a new feature its own section without Moisés asking for it.
- Copy: Spanish of Spain, no long dash, Diorame is free forever, no version numbers, "código público" / "source-available" (never "código abierto" / "open source").
- The Diorama SEO page is generated from the parallax page's header and footer; when the footer link list changes, change it in every page (the new page included). Its FAQ, HowTo and breadcrumb JSON-LD must match the visible text. The home Diorama section links to it.
- Diorama mode copy (section `#diorama`, FAQ group `faq-diorama`, JSON-LD) is checked against `../app/docs/contexto-visor-*.md` and the code (`viewer.*` strings, `constants/viewerScenes.ts`). The FAQ text and its JSON-LD entry must be the same words. The phone-support answer (device FAQ, risograph page) says phones view but do not draw.
- Commit style: `feat:`, `fix:`, `docs:`, `chore:`. Push to `main` deploys.

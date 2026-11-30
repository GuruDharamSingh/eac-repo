# EAC design kit (2026-11-29)

Source material for building a design system for the Elkdonis Arts Collective network: the surface system, the offer surface, the theme and token layers in use, the design docs from the development app, the design handoff bundles, the Network page canvas (2026-11-28), the brand fonts, and a set of design canvases from claude.ai. Files are copies of the repo as of 2026-11-29 (`work/2026-11-27`, uncommitted tree included). Nothing here is a finished system; it is the inventory to build one from.

## Contents

| Folder | What | Source |
|---|---|---|
| `01-surface-system/` | The surface system: faces, frames (popup / sheet), stage, kinds, URL routing. `surface.css` (170 KB) holds all of it. | `packages/cms-ui/src/surface/` |
| `02-offer-surface/` | Single-offer page UI kit: `look.css` tokens (`--os-*`), `offer.css`, layers, page templates (announcement, artwork, document, essay, event, feature, gazette, note, profile, series, service). Read its `README.md` first. | `packages/cms-ui/src/offer-surface/` |
| `03-tokens-and-themes/` | `primitives/primitives.css` (`--eac-*`); `site-style-editor/` (the Site style schema and editor used by six apps); `innergathering-elemental/` (the elkdonis-arts.org scales and roles); `studio-forms/` (Ledger, Broadsheet, forms.css, site-look.css); `elemental-surfaces.css` (the Network page mash, written for this kit). | various, below |
| `04-docs/` | `development-app/` (design-system.md/.json, theme-language.md, theme-roles.json, extracted themes.json and blocks.json, catalogue, template blocks); `offer-surfaces/` (README, DECISIONS, BOARD, lookaheads); `survey/survey.html` (design system survey, 2026-11-26); `frontend-ui.md`, `authoring.md` (reference docs). | `docs/open/…`, `docs/reference/` |
| `05-design-handoffs/` | Four delivered bundles: publication surfaces, elktours surface, innergathering radix, art-auction phone. Each has its own README; `.dc.html` files run with `support.js` (needs network for React/Babel from unpkg). | `apps/development/designs/` |
| `06-network-page-canvas/` | The Network page canvas, rounds 1-4, as `.dc.html` artboards plus `canvas.json`. Font URLs rewritten to `../07-fonts/`. `Portal.dc.html` is an unpublished take. | https://claude.ai/artifact/13RKNQnCdS7yD27buUtzYV |
| `07-fonts/` | Brothers, Venture, Basteleur Moonlight and Bold. | `apps/development/src/theme/fonts/` |
| `08-artifacts/` | Project files of other design canvases and pages (see `08-artifacts/INDEX.md`). | claude.ai artifacts |
| `09-development-app-src/` | The development app's theme test sheet, theme schemas, and offer-template catalogue/gallery. | `apps/development/src/{theme,themes,offer-templates}` |

Repo paths for `03-tokens-and-themes/`: `packages/primitives/src/primitives.css`; `packages/direct-edit/src/site/`; `apps/innergathering/src/app/{elemental.css,globals.css}` and `src/lib/site-style-*.ts`; `packages/studio-forms/src/forms/theme/`; `packages/site-forms/src/site-look.css`.

## The layer model

Smallest to largest, as agreed for the Network page (developer, 2026-11-28):

1. **Row**: one line in a list. Dotted rule under it, mono label at left.
2. **Face** (card): a thing at a glance. Kind wash from the top-left at 5 %, 2 px kind edge, 32 px medallion with the kind glyph. `.eac-face` in `surface.css`.
3. **Surface** (frame): a thing opened. Masthead (breadcrumb, close), body, foot with actions. Popup on desktop, bottom sheet on a phone. Widths compact 440 / standard 640 / wide 940 / full 1180 (`--sf-w-*`); each kind has a default width (`kinds.ts`).
4. **Stage**: a docked surface with no scrim and no ×; a strip of faces with ‹ › between them. `SurfaceStage.tsx`.
5. **Page**: the ground everything sits on.

## Token layers in use

- `--eac-*` (primitives): the app-level contract. Apps set these; shared packages read them.
- `--sf-*` (surface system): each falls back to an `--eac-surface-*` or `--eac-kind-*` value, then a default (`surface.css:39-97`). Kinds: post, event, meeting, series, workshop, service, product, questionnaire, poll, calendar, gallery, board, forum, compose, document, idea, define, place, neutral.
- `--os-*` (offer surface): a dark layer set (page, canvas, surface, foot, card, input), five line weights, six ink steps, bronze primary, ten kind tints, striped placeholder, three shadows; `data-ft` picks a type template (`look.css`).
- Site style (`direct-edit/site/style.ts`): the per-site editable theme (fonts, colours, header/footer looks), stored in `site_themes` and `site_config site-style:chrome`.
- `--el-*` (this kit only): the Network page mash in `elemental-surfaces.css`.

## Network page decisions so far (2026-11-28/29)

- Dark ground stays (near-black read as too dark in round 1, but preferred over Dusk, Paper, Bands, Warm dim).
- Masthead: ELKDONIS ARTS over COLLECTIVE, Brothers, capitals, the whole name in a gradient fill. A manual L-K kern was tried and dropped on 2026-11-29: Brothers has no native L-K join in capitals.
- Venture for small titles, headers, nav and buttons; not for thread titles. Thread titles and running text: four pairings drawn (A Fraunces + Spectral, B Libre Caslon, C Newsreader, D Cormorant + EB Garamond); none chosen yet.
- Layout keeps the live newsroom's parts: ticker, three-part masthead, side columns of boxes, centre feed, lower animation rails around a centre video stage, a page-wide support banner breaking the rails, sky band, footer.
- Modules wanted (2000s-portal feel): weather, news (Metis feed as on ArtDirect `/classifieds/news`), video gallery, quote of the day, question of the week, associated business links. Data sources not decided.

## Open

- Font pairing for thread titles and text.
- Whether the `--el-*` set becomes a Site style preset for arts-collective or a template in the offer-surface `data-ft` set.
- arts-collective has no Site style editor yet; the Newsroom is not yet made of editor modules.

# Design-system bundle build (2026-11-30)

Builds `project/components/bundle.js` and `bundle.css` of the EAC Surface UI design system
(https://claude.ai/artifact/BPVmcbo1ntGxgCxt36ncgo, version 18). The bundle is design-system reference only; no app loads it.

## What it contains

- `src/legacy.js`: the hand-written composition kit of 2026-11-29 (OfferFrame, SurfaceStack, Face, TemplateShell, parts, the Bon experiments), unchanged apart from returning its object.
- `src/entry.tsx`: real components compiled from the repo, each wrapped to render with sample data: the eleven offer templates (`EventPage` … `ProfilePage`, `OfferPage`) on `OfferSurfaceRoot` + `sampleData`; `SurfacePopup` (SurfaceFrame drawn in place), `SurfaceCard`, `SurfaceStage`, `SurfaceKinds`; `SurfaceFan` from `apps/development/src/ideas/forum-surface-fan`.
- `shims/`: `react`, `react-dom` and `react/jsx-runtime` read `window.React` / `window.ReactDOM` (React 18 in the design system's previews); `router.tsx` replaces `SurfaceRouter` with one that renders only `custom` descriptors (the real router imports every app surface); `turnstile.tsx` draws no captcha.
- `css/`: `bridge-sf.css` (surface.css inputs `--eac-surface-*`, `--eac-kind-*` from `su-*`), `bridge-os.css` (`--os-*` from `su-*`), `additions.css` (static popup, kinds specimen, fan stage, static-panel height).
- `assemble.py`: bundle.css in production order (surface.css, bridge, look.css, bridge, offer.css and layers, template sheets, the design system's 2026-11-29 layer, fan CSS, additions) and bundle.js with the `@ds-bundle` header.
- `metas.mjs` + `gen_templates.py`: README and preview for each template page from its `<id>.meta.tsx`.

## Run

Paths assume a scratch folder `$S` holding these files (`src/`, `shims/`, `css/`, `out/`, `project/components/`) and the previous bundle.css at `$OLD/bundle.css` (layer 3).

```bash
sg docker -c "docker run --rm -u 3003:3003 --network none -v /mnt/pool1/home/guru/eac:/app:ro -v $S:/w -w /w --entrypoint node eac-dev /w/build.mjs"
```

```bash
python3 -I $S/assemble.py $S /mnt/pool1/home/guru/eac $OLD
```

Render check: `harness-gen.py` writes one page per preview × theme with tokens.css, bundle.css, React 18 UMD and bundle.js preloaded, as the design-system frame does; `harness-drive.mjs` drives `zenika/alpine-chrome` over CDP and records errors and screenshots.

## Verified 2026-11-30

- 104 renders (16 new cards in offer and bon; 24 existing cards in offer and bon, plus offer with the old bundle): no script errors, none blank.
- Existing cards old vs new bundle, offer theme: 23 of 24 pixel-identical; TemplateShell changed (3.55%): the real `event.css` now sets the event template's 700px base width on `data-template="event"`.
- EventPage: "I'm coming" opens the real offer layer in the real `<dialog>`.
- Published bundle.js and bundle.css match the local build (sha256).

## Open

- The page generates `manifest.json`, the `api/` cards and the README's Consuming section only when someone saves on the design-system page; until then they list the 16 components of 2026-11-29.
- Fonts were not loaded in the headless check (no network); the previews load Google Fonts in the design system.
- Themes other than offer and bon were not rendered.

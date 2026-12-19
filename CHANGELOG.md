# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Migrated the interface to DNDL 4.0 (Arknights interface language, dreamnight-design
  revision `44ae52b`). The fixed layer is vendored byte-for-byte in
  `public/vendor/dndl4/`; the old vendor directory and the runtime theme switch are removed.
- Rebuilt the shell and every route on DNDL 4.0 compositions: ink top bar with mobile
  drawer, ink footer, paper surfaces, catalog filter rail, archive comparison table,
  lookup form panel, timeline list with a native detail dialog, and dossier grid.
- Replaced `lucide-react` icons with the fixed-layer sprite, dropped category colour
  tones, rewrote page CSS on `--dndl-*` tokens, and updated the four READMEs,
  `docs/DNDL-DECISIONS.md`, `docs/dndl-object-map.md` and the screenshots.

- Updated the vendored DNDL implementation from 2.0.0 to 2.0.1 (`e5327c9`):
  focus rings now use `--sys-focus-ring`, and the type floor is 10 px/11 px.

## [0.3.0] - 2026-12-07

### Added

- Adopted the DreamNight Design Language (DNDL 2.0, implementation 2.0.0, upstream
  revision 72b8eb4). `css/dndl.css`, `js/dndl.js`, `tokens.json`, the font assets
  and `LICENSE` are vendored byte-for-byte in `public/vendor/dndl/` with a `VERSION`
  provenance file, and linked from the root layout ahead of the product stylesheet.
- `src/lib/theme.ts` (brand colour per track category, grade ordering, resource
  type/cost labels), `src/lib/trackView.ts` (merges a track's resource list with
  the resource library by URL) and `src/components/layout/SiteNav.tsx`.
- Level 3 detail drawer for timeline nodes: Escape to close, focus moved in and
  returned to the row that opened it, content underneath left mounted.
- `src/app/not-found.tsx`.

### Changed

- Migrated the interface from DNDL 1.1.0 to 2.0 (implementation 2.0.0,
  upstream revision 72b8eb4). The vendored set is now css/dndl.css, js/dndl.js,
  tokens.json and the font assets; routes, data flow and URLs are unchanged.
- Replaced 9 px tone-coloured meta text with muted text (#696373) plus a 7 px
  tone marker. The measured contrast is 4.81:1 on the page field and 5.46:1 on
  cards. Added a 32 px icon.svg so the favicon request no longer returns 404.
- Full layout and information architecture rework around solid brand colour
  fields, hairline segmentation and typographic hierarchy. Every route keeps its
  URL, data flow and behaviour; all figures are still derived from the bundled
  JSON in `src/data`.
- Navigation moved into the root layout and now uses real links with
  `aria-current` on every route, including track detail pages.
- The timeline now shows which tracks each node belongs to, and track pages show
  their slice of the shared timeline.
- Overview text renders its inline `**emphasis**` markers instead of leaking them.

### Removed

- The DNDL 1.1.0 `tokens.css`, `materials.css` and `motion.css` stylesheets,
  superseded by `css/dndl.css`. No route referenced them after the migration.
- `src/components/layout/BottomNav.tsx`, replaced by `SiteNav.tsx`. The bottom
  tab bar is preserved as the mobile presentation of the same navigation.
- The decorative animated background on `body` (an infinite 16s loop) and the
  global `border-radius: 0 !important` override.

## [0.1.0] - 2026-07-31

### Added

- Initial project scaffold with Next.js 14, worldline landing page concept

[0.1.0]: https://github.com/dreamnight16/edutrack/releases/tag/v0.1.0

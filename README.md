**Language / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# Worldline (世界线) — Three recorded paths into university

Worldline shows three routes Chinese high-school students actually take: informatics olympiad, the Strong Foundation Plan, and comprehensive-evaluation admissions. Each route lists its timeline, resources and fit conditions. Every number on the site is calculated from the five JSON files in this repository; nothing is fetched at runtime.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-4.0-0098DC)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-17764D)](https://vitest.dev/)

![Worldline home page at 1440×900](docs/screenshots/dndl4/home-1440.png)

*Home page from the production build, 1440×900, captured from this repository on 2026-12-19.*

## What is implemented

- Three tracks: informatics olympiad (competition), Strong Foundation Plan (admissions), comprehensive-evaluation admissions (admissions).
- Eight resources with type, cost, link and the tracks they serve.
- Eleven timeline nodes across six grade periods, filterable by grade.
- A comparison page that puts the three tracks on the same set of fields. It reports 0 structured institution records and 0 major fields because the data contains neither.
- A lookup page that matches a sentence against the bundled track and resource text in the browser. No model, API key or network request.
- A 404 page, plus empty states for filters and searches with no results.

## The data is deliberately small

| Track | Category | Key nodes | Resources | Coverage |
|---|---|---|---|---|
| Informatics olympiad | competition | 6 | 3 | CSP-J/S through NOI, with training and provincial differences |
| Strong Foundation Plan | admissions | 6 | 2 | Policy overview and application timeline |
| Comprehensive-evaluation admissions | admissions | 4 | 2 | Example universities and application timeline |

The resource library has 6 free entries, 2 partly free and 0 paid; by type there are 3 official, 2 tools, 1 article, 1 community and 1 course.

The Resources column counts entries listed inside each track file. The comparison page also merges the library by URL, so informatics olympiad shows 4 there — the extra entry is AcWing.

The Strong Foundation Plan overview says 39 Double First-Class universities recruit through the plan. That sentence is source text in the JSON; the repository has no list of the 39 universities and no per-university data. The comparison page shows the gap as 0 and does not invent institution or major fields.

## Screens and states

![Comparison page at 1440×900](docs/screenshots/dndl4/compare-1440.png)

*Comparison page: the three tracks share one set of fields covering start, end, node count and resource cost.*

![Strong Foundation Plan detail page at 1440×900](docs/screenshots/dndl4/track-strong-base-1440.png)

*Track detail: overview, six key nodes, fit and non-fit lists, two resources and four shared timeline nodes.*

| Mobile: no matching resources | Mobile: 404 |
| --- | --- |
| ![Empty resource state at 390×844](docs/screenshots/dndl4/resources-empty-390.png) | ![404 page at 390×844](docs/screenshots/dndl4/not-found-390.png) |

More captures: [mobile home](docs/screenshots/dndl4/home-390.png), [resource library](docs/screenshots/dndl4/resources-1440.png), [mobile resource library](docs/screenshots/dndl4/resources-390.png), [timeline](docs/screenshots/dndl4/timeline-1440.png), [timeline detail dialog](docs/screenshots/dndl4/timeline-dialog-1440.png), [mobile timeline](docs/screenshots/dndl4/timeline-390.png), [lookup](docs/screenshots/dndl4/ask-1440.png), [mobile lookup](docs/screenshots/dndl4/ask-390.png), [mobile comparison](docs/screenshots/dndl4/compare-390.png), [mobile navigation drawer](docs/screenshots/dndl4/nav-drawer-390.png).

## Design

The interface uses DNDL 4.0 (Arknights interface language). The fixed layer is vendored byte-for-byte under `public/vendor/dndl4/` (`tokens.css`, `dndl.css`, `js/dndl.js`, `assets/icons.svg`, `assets/mark.svg`, `assets/favicon.svg` and `assets/fonts/`) from dreamnight-design revision `44ae52b`. Product CSS consumes only `var(--dndl-*)` semantic tokens and never edits fixed-layer values. Migration decisions and deviations are recorded in [docs/DNDL-DECISIONS.md](docs/DNDL-DECISIONS.md).

The shell is an ink top bar with navigation and a mobile drawer, a paper page column, and an ink footer. The home page opens with an ink hero above a catalog of the three routes. Typography uses three roles: Noto Sans SC for Chinese text, Saira for Latin display and numerals, IBM Plex Mono for times, dates and metadata. Corners are square, shadows are removed, yellow is reserved for fills and status, and red only for errors. Icons come from the fixed-layer sprite.

Pages keep their own compositions: a catalog with a filter rail for the resource library, an archive-style table for the comparison, a form panel for lookup, a timeline list with a native detail dialog, and a dossier grid for track pages. The timeline dialog and the mobile navigation drawer are native dialogs: Enter opens them, focus moves inside, Escape closes them and focus returns to the trigger.

The object model is recorded in [docs/dndl-object-map.md](docs/dndl-object-map.md): Track, ResourceEntry, GlobalTimelineNode, Query and Comparison, with their attributes, relations, actions and spatial rules.

## Tech stack

| Layer | Implementation |
|---|---|
| Framework | Next.js 14.2.35 (App Router) |
| UI | React 18, TypeScript 5.5, Tailwind CSS 3.4 |
| Tests | Vitest 1.6 |
| Data | Static JSON under `src/data`; no database, API or runtime fetching |
| Design | Vendored DNDL 4.0 fixed layer (tokens, CSS, JS, icons, fonts) |

## Run locally

Requires Node.js 18.17 or newer and npm.

    git clone https://github.com/dreamnight16/edutrack.git
    cd edutrack
    npm install
    npm run dev

Open http://localhost:3000 in a browser.

Production build:

    npm run build
    npm run start

Checks:

    npm test
    npm run typecheck

## Verification

Executed on 2026-12-19 on a local Windows working copy. Because npm install on the F: drive (exFAT) stalls, the commands and captures ran in a C: mirror at `C:\dev\edutrack-deps` whose source is synced with this repository; the F: working copy has no `node_modules`. These are local results, not CI or deployment results.

| Check | Command | Result |
|---|---|---|
| Unit tests | `npm test` (Vitest 1.6.1) | 4 files, 32 tests passed, exit 0 |
| Type check | `npm run typecheck` (`tsc --noEmit`) | exit 0 |
| Production build | `npm run build` (`next build`) | exit 0; 8 routes plus /icon.svg generated (9/9); shared First Load JS 87.3 kB |
| DNDL 4.0 audit | `node F:/dev/tools/audit-dndl4.mjs F:/dev/repos/edutrack` | exit 0; 0 errors; 1 warning (historical old-DNDL entry under 0.3.0 in `CHANGELOG.md`, left unchanged) |
| Runtime captures | `node F:/dev/tools/shot.mjs` against `next start` | 15 PNGs in `docs/screenshots/dndl4/`; fonts loaded, `failed=[]`, no horizontal page overflow at 1440 or 390; all from the final build |
| Interactions | CDP script in headless Edge | 33 checks passed, 0 failed; 0 external requests; the only console errors are the intentional `/tracks/nope` 404 responses |

## Limits

- The data is static. Adding a track or a resource means editing JSON and rebuilding; there is no backend or ingestion pipeline.
- Only three tracks exist. Art, sport, study-abroad and vocational categories have no data and show an empty state when filtered.
- The 39 Double First-Class universities are not a structured list; there are no institution records or major fields to query.
- The interface is Simplified Chinese only. The other README languages describe the same software and do not change the interface language.
- Screenshots use headless Chromium (Edge) at 1440×900 and 390×844; Safari, Firefox and real devices were not tested.
- No deployment, analytics, user testing or load testing has been done.
- There is no runtime theme switch: pages use the paper surface with fixed ink surfaces for the top bar, footer and home hero.

## Project layout

    src/app/                 routes: /, /compare, /resources, /timeline, /tracks/[id], /ask, not-found
    src/components/          layout, home, resources, timeline, track, ask, shared
    src/data/                three track files, resource index, timeline index
    src/lib/                 data loading, track view merge, lookup, labels
    public/vendor/dndl4/     pinned DNDL 4.0 tokens, CSS, JS, icons, fonts
    docs/                    object map, migration decisions, screenshots
    docs/screenshots/dndl4/  production-build captures used in this README

## Related projects

- [Divergence (歧点)](https://github.com/dreamnight16/career-compass) — career planning for university students

## License

[MIT](./LICENSE)

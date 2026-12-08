**Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# Worldline (世界线) — Three recorded paths into university

Worldline shows three admission routes used by Chinese high-school students: the informatics olympiad, the Strong Foundation Plan and comprehensive evaluation. Each route is presented as a timeline, a resource list and a set of fit conditions. Every number on the site is computed from the five JSON files in this repository; nothing is fetched at runtime.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-2.0-4238FF)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18)](https://vitest.dev/)

![Worldline home page at 1440×900](docs/screenshots/home-1440.png)

*Production build of the home page at 1440×900, captured from this repository on 2026-12-07. The site interface is in Simplified Chinese.*

## What is implemented

- Three tracks: informatics olympiad (competition), Strong Foundation Plan (admissions) and comprehensive evaluation (admissions).
- Eight curated resources with type, cost, URL and the track they belong to.
- Eleven timeline nodes across six grade periods, filterable by grade.
- A comparison page that places the three tracks on the same fields; it reports 0 structured institution records and 0 major records because the dataset contains none.
- A local lookup page. It matches typed keywords against the bundled track and resource text in the browser. No model, API key or network request is involved.
- A 404 page and an empty state for a search with no matches.

## The data is deliberately small

| Track | Type | Key nodes | Resources | What the data covers |
|---|---|---|---|---|
| Informatics olympiad (信息学竞赛) | Competition | 6 | 3 | CSP-J/S through NOI, with training and province notes |
| Strong Foundation Plan (强基计划) | Admissions | 6 | 2 | Policy overview and application timeline |
| Comprehensive evaluation (综合评价招生) | Admissions | 4 | 2 | School examples and application timeline |

Across the resource library: six resources are free, two are partly free, none are paid. By type there are three official sites, two tools, one article, one community and one course.

The Strong Foundation overview says the plan is offered by 39 Double First-Class universities. That sentence is text from the source JSON; the repository has no list of those universities and no per-school data. The comparison page shows that absence as 0 rather than filling it in.

## Screens and states

![Comparison page at 1440×900](docs/screenshots/compare-1440.png)

*Comparison page. Start, end, node count and resource cost are shown for the same fields on all three tracks.*

![Strong Foundation Plan detail page at 1440×900](docs/screenshots/track-strong-base-1440.png)

*Track detail: context, six key nodes, fit and not-fit conditions, two resources and four shared timeline nodes.*

| Mobile: no matching resources | Mobile: 404 |
| --- | --- |
| ![Empty resource state at 390×844](docs/screenshots/resources-empty-390.png) | ![404 page at 390×844](docs/screenshots/not-found-390.png) |

More captures: [mobile home](docs/screenshots/home-390.png), [resource library](docs/screenshots/resources-1440.png), [timeline](docs/screenshots/timeline-1440.png), [timeline drawer](docs/screenshots/drawer-1440.png), [mobile comparison](docs/screenshots/compare-390.png).

## Design

The interface uses DNDL 2.0 (DreamNight Design Language). Upstream files are vendored byte-for-byte under public/vendor/dndl with a VERSION file pinning implementation 2.0.1 at upstream revision e5327c9. Product CSS consumes the tokens; it does not edit token values.

The object model for the pages is recorded in [docs/dndl-object-map.md](docs/dndl-object-map.md): Track, ResourceEntry, GlobalTimelineNode, Query and Comparison, with their attributes, relations, actions and spatial rules.

Muted text (#696373) measures 4.81:1 on the page field and 5.46:1 on cards, using the sRGB contrast formula. Category colour is carried by a marker or card edge, not by 9 px coloured text. The timeline drawer is keyboard operable: Enter opens it, Escape closes it and returns focus to the row.

## Tech stack

| Layer | Implementation |
|---|---|
| Framework | Next.js 14.2.35 (App Router) |
| UI | React 18, TypeScript 5.5, Tailwind CSS 3.4, lucide-react 0.400 |
| Tests | Vitest 1.6 |
| Data | Static JSON under src/data; no database, API or runtime scraping |
| Design | Vendored DNDL 2.0 CSS/JS and tokens |

## Run locally

Requirements: Node.js 18.17 or later and npm.

    git clone https://github.com/dreamnight16/edutrack.git
    cd edutrack
    npm install
    npm run dev

Open http://localhost:3000.

Production build:

    npm run build
    npm run start

Checks:

    npm test
    npm run typecheck

## Verification

Run on 2026-12-07 in a local Windows checkout. These are local results, not CI or deployment results.

| Check | Command | Result |
|---|---|---|
| Unit tests | npm test | 4 files, 32 tests passed, exit 0 |
| Types | npm run typecheck | exit 0 |
| Production build | npm run build | 9 pages generated, exit 0 |
| Layout at 1440 and 390 | Playwright with Edge, production server | 7 routes × 2 widths, document width equals viewport width on all 14; no horizontal overflow |
| Console | Playwright | No console errors or failed responses on the audited routes |
| Keyboard drawer | Playwright | Enter opens the dialog, focus moves to its title; Escape closes it and returns focus to the timeline row |

## Limits

- The dataset is static. Adding a track or resource means editing JSON and rebuilding; there is no admin UI or ingestion pipeline.
- Only three tracks are present. Art, sports, study abroad and vocational routes have no data, so those filters show empty states.
- The 39-university sentence is not a structured school list. There are no institution or major records to query.
- The interface is Simplified Chinese only. The other README languages describe the same software but do not change the UI.
- Screenshots were taken with headless Chromium (Edge) at 1440×900 and 390×844. Safari, Firefox and physical mobile devices were not tested.
- No deployment, analytics, user testing or load testing was performed.

## Project layout

    src/app/                 routes: /, /compare, /resources, /timeline, /tracks/[id], /ask, not-found
    src/components/          layout, home, resources, timeline, track, ask, shared
    src/data/                three track files, resource index, timeline index
    src/lib/                 data loading, track view merging, lookup, theme
    public/vendor/dndl/      pinned DNDL 2.0 CSS, JS, tokens, fonts, VERSION
    docs/                    object map and captured screenshots
    docs/screenshots/        production-build captures used in this README

## Related projects

- [Divergence (歧点)](https://github.com/dreamnight16/career-compass) — career planning for university students

## License

[MIT](./LICENSE)

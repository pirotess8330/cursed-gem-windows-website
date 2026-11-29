# Website project handoff

Status: 0.1.0 implementation/review candidate, November 28, 2026 Pacific. Owner acceptance and public launch are pending. Use Git history for exact source commit; this document travels with that source. No production deployment exists.

## Technical stack

| Area                               | Implemented / planned / not applicable                                                                                  | Source of truth                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Platform                           | Implemented static responsive web; intended GitHub Pages                                                                | Astro config, pages and workflows            |
| Languages/toolchain                | TypeScript 5.9.3, JavaScript ES modules, Astro templates, CSS, JSON; Node 24/npm lockfile                               | package.json/package-lock.json/tsconfig.json |
| Framework                          | Astro 7.4.5 static output                                                                                               | astro.config.mjs                             |
| UI                                 | Native HTML, CSS tokens, vanilla TypeScript progressive enhancement                                                     | components/styles/scripts                    |
| Fonts                              | Self-hosted Cormorant Garamond, DM Sans, Great Vibes and Silkscreen WOFF2; OFL licenses                                 | public/assets/fonts, public/licenses         |
| Content/media                      | Typed chapel and news records, structured JSON manifest/aliases; approved WebP/PNG and proportional responsive variants | src/data, public/assets                      |
| APIs/backend/database/storage/auth | Not applicable; no user data collection code or browser storage                                                         | Static source and browser script             |
| Billing/payments                   | Not applicable to website; optional game purchases described factually                                                  | content page; no billing dependency          |
| Analytics/crash reporting          | Not implemented; no tracking scripts                                                                                    | shared layout and browser source             |
| External services                  | GitHub source/Actions; Pages planned; external YouTube watch link and studio privacy/support links                      | workflows, shared components                 |
| CI/CD                              | Validation implemented; manual owner-gated deployment prepared, not run                                                 | .github/workflows                            |
| Tests                              | @astrojs/check 0.9.12, static assertions, Playwright 1.62.1, @axe-core/playwright 4.14.0                                | package.json, scripts                        |
| Shared VP libraries                | None; shared media ID contract implemented                                                                              | media manifest                               |
| Demo                               | Planned only; reserved noindex route, no production game code                                                           | demo page                                    |

## Verified implementation and limitations

See architecture, design, content, media and testing documents for the complete route map and evidence. The parent site and private game were not edited. The production game roadmap was read-only factual evidence, not an asset extraction assignment. Existing public studio artwork is reused selectively. New handoff assets remain unapproved until reviewed; no private masters are imported.

The gallery and navigation work now. Comparison and layered customization logic are present but authentic full experiences await aligned pairs and approved transparent components. Hero composition, closing art, gemstone showcase, social image and key art await owner creative delivery. Final gameplay gesture details, ritual rules, purchase recovery, compatibility, current-build trailer and final game privacy remain UNVERIFIED for publication. No final production performance/CWV claim is made before the final media arrives.

## Portfolio-ready summary

Designed and implemented a standalone editorial fantasy game website for Velvet & Pixel using Astro, reusable chapel templates and a centralized media approval contract. The site combines semantic static content, responsive themed galleries, accessible progressive interactions and a gated low-cost deployment workflow. It separates public promotional derivatives from private game assets and makes missing creative dependencies explicit. Current result is a tested review scaffold; owner approval, final authentic media integration and public launch remain pending. No client metrics, testimonials or commercial results are claimed.

## Handoff sequence

Review screenshots → approve creative directions → game Codex delivers manifest/approved derivatives → integrate without overwriting existing approved galleries → finish real-media QA and release facts → owner approves website launch → owner-gated Pages deployment → verify live URL before reporting publication.

Keep this record and the release roadmap current at each milestone. Website-specific Drive records are separate from the game's development roadmap. Private source links and provenance belong only in the private tracker, never public data.

# Website project handoff

Status: 0.2.0 owner media review candidate, November 29, 2026 UTC. Owner acceptance and public launch are pending. Use Git history for exact source commit; this document travels with that source. No production deployment exists.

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

The gallery and navigation work now. Authentic comparison pairs and limited customization components are now integrated in the local review build; public redistribution selection remains pending. Hero composition, closing art, gemstone showcase, social image and key art await owner creative delivery. Final gameplay gesture details, ritual rules, purchase recovery, compatibility, current-build trailer and final game privacy remain UNVERIFIED for publication. No final production performance/CWV claim is made before the final media arrives.

## Portfolio-ready summary

Designed and implemented a standalone editorial fantasy game website for Velvet & Pixel using Astro, reusable chapel templates and a centralized media approval contract. The site combines semantic static content, responsive themed galleries, accessible progressive interactions and a gated low-cost deployment workflow. It separates public promotional derivatives from private game assets and makes missing creative dependencies explicit. Current result is an authentic-media review build; owner public selection, six creative compositions and public launch remain pending. No client metrics, testimonials or commercial results are claimed.

## Handoff sequence

Review screenshots → approve creative directions → game Codex delivers manifest/approved derivatives → integrate without overwriting existing approved galleries → finish real-media QA and release facts → owner approves website launch → owner-gated Pages deployment → verify live URL before reporting publication.

Keep this record and the release roadmap current at each milestone. Website-specific Drive records are separate from the game's development roadmap. Private source links and provenance belong only in the private tracker, never public data.

## Current handoff — 0.2.0, November 29, 2026

Current phase is owner media review, not public launch. The foundation status above is historical; authentic current media delivery is now integrated locally. New build-time loader/static endpoint files support ignored review assets and exclude them entirely in production. Node type definitions 24.19.4 were added as a development-only dependency; other framework/runtime versions are unchanged. The site still has no deployed backend, account system or tracking.

125 delivered files were SHA-256 verified; 136 sanitized review override records merge with the existing public records into 157 review records. The public manifest retains 115 records / 128 stable IDs and aliases, with 86 slots now marked delivered-for-review. The new artwork remains pending owner public selection and is neither committed nor deployed. Authentic restoration controls and all 16 limited gem/frame combinations are browser verified. Shared initial/client geometry follows the real original-cell crop offsets, with the mislabeled bounds order corrected through alpha inspection. Details and source-of-truth boundaries are in MEDIA.md.

Portfolio summary update: the standalone Astro site now includes current game captures, authentic transparent restoration comparisons, an aligned limited jewelry-style customization preview and captioned gameplay clips in its local owner review build. It demonstrates static content architecture, responsive media integration and accessible progressive interaction. No public release, client results or audience metrics are claimed. The six owner compositions, public media selection, final release-policy facts and production approval remain outstanding.

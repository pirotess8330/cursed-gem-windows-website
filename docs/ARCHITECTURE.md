# Architecture and routes

## Decision

Astro 7.4.5 generates static HTML, with TypeScript 5.9.3 and @astrojs/check 0.9.12 for build-time validation. Node 24/npm build the site. Browser code is vanilla TypeScript: range inputs, gallery filtering, a native dialog and a limited layered look preview. No runtime framework, backend, database, telemetry, analytics, account system or cookies are introduced. Font files are self-hosted WOFF2 with OFL licenses in `public/licenses/`.

Astro was chosen for static HTML, low client JavaScript, reusable layouts, project-path deployment and inexpensive hosting. No sitemap dependency is needed; the sitemap is a static endpoint generated from known routes. A future custom domain requires configuration changes, not a rewrite.

## Source map

- `src/layouts/Layout.astro`: metadata, navigation, footer, review mode.
- `src/data/chapels.ts`: nine chapel records and themes.
- `src/data/media-manifest.json`: assets, approvals, aliases and responsive variants.
- `src/data/customization.json`: limited approved component selections.
- `src/data/news.ts`: owner-approved static news records; initially empty.
- `src/data/site.ts`: base-path helper, review mode, parent studio and contact.
- `src/components/`: media, comparisons, chapel grids, intro, trailer and look preview.
- `src/scripts/interactions.ts`: progressive browser enhancement.
- `src/pages/chapels/[slug].astro`: reusable chapel template, breadcrumbs and adjacent navigation.
- `public/assets/`: approved distributable derivatives; never private source masters.
- `scripts/`: built-page/link/media checks and production approval guard.

## Route map

Primary: `/`, `/gameplay/`, `/chapels/`, `/grand-restorations/`, `/customization/`, `/gallery/`.

Chapel pages: `/chapels/candlelit-abbey/`, `/chapels/moonlit-cathedral/`, `/chapels/overgrown-chapel/`, `/chapels/blooming-cloister/`, `/chapels/crimson-vespers/`, `/chapels/obsidian-organum/`, `/chapels/emerald-abyss/`, `/chapels/astral-basilica/`, `/chapels/cathedral-of-cascades/`.

Secondary: `/content/`, `/news/`, `/faq/`, `/support/`, `/press/`, `/privacy/`.

Reserved `/demo/`: no playable code; hidden from all navigation, noindex, omitted from sitemap. `/media-status/`: review-only content, noindex, omitted from sitemap; production contains only an unavailable notice. `/404.html`: custom error document. `/robots.txt` and `/sitemap.xml`: generated endpoints.

## Modes

Default review mode: noindex/nofollow on every page, crawl disallowed, clearly labeled media slots, review banner. Production mode: labels and review notes suppressed, safe missing-media fallbacks, crawl allowed except internal/reserved routes. The production deployment workflow remains gated independently. Never treat robots directives as access control: the public source repository is public.

## Private review overlay (0.2.0)

The media loader optionally merges ignored local review metadata at build time. The `/review-media/[...path]` static endpoint emits only the staged derivative files during review. It returns no paths in production; the build remains entirely static, with no runtime filesystem/server requirement. The same public source therefore supports a full owner review locally and a safe public/CI build without unapproved files. A shared pure preview-geometry function keeps server-rendered initial layers and progressive client selections aligned.

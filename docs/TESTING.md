# Validation and findings

Verified November 28, 2026 Pacific on Linux, Node 24.22.1 / npm 11.9.0. These are local review/build results, not a public deployment or final production certification.

## Build and static checks

- Astro/TypeScript: zero errors, warnings or hints across 35 source files.
- Review and production builds pass: 24 HTML pages, including all 22 specified routes, custom 404 and review inventory.
- Static assertions check unique titles/descriptions, one H1, canonical presence, internal references/assets, base-path safety, media aliases and privacy/security patterns.
- Production check: 729 local references passed. 115 manifest records resolve 128 stable IDs/aliases; 21 approved image files integrated. The public trailer link is separately approved.
- Review noindex/crawl block, production hidden media labels, demo/internal sitemap exclusion and absent premature Play download links pass.
- Launch guard fails intentionally while owner approval is false. No deployment was attempted.

## Browser and accessibility

`npm run test:browser` uses Playwright 1.62.1 and axe-core Playwright 4.14.0. It checks eight representative routes at 320, 390, 768 and 1440px: 32 page/viewport combinations. Latest completed scan has no horizontal overflow, broken image requests, browser exceptions or automated WCAG 2 A/AA and 2.1 AA violations. Native mobile menu navigation, gallery category selection, empty results, modal open, Escape close and focus return pass. All nine chapel entries remain available with JavaScript disabled.

The actual shipped comparison/customization controllers are exercised against explicitly synthetic DOM fixtures, including touch and keyboard range input and selection changes. No fake game artwork is used. Authentic aligned restoration pairs and approved layered customization components are unavailable, so final artwork alignment, touch behavior with those real images and final visual acceptance remain UNVERIFIED. Automated axe cannot certify all accessibility; manual assistive-technology/real-device review remains a launch task.

## Simulated performance

Production HTML served locally; fresh contexts at 390px and 1440px, 100ms network latency, 200KB/s download and 4× CPU slowdown. These are short controlled laboratory observations, not Lighthouse scores or real-user Core Web Vitals. Hero compositions are still absent, so final LCP/bandwidth must be measured again after integration.

| Page             | Width | Observed LCP |    CLS | Requested resource bytes |
| ---------------- | ----: | -----------: | -----: | -----------------------: |
| Home             |   390 |        660ms | 0.0123 |                  287,611 |
| Obsidian Organum |   390 |      1,712ms | 0.0003 |                  303,055 |
| Gallery          |   390 |        596ms | 0.0006 |                  337,741 |
| Home             |  1440 |        620ms | 0.0023 |                  624,689 |
| Obsidian Organum |  1440 |      5,712ms | 0.0005 |                1,054,679 |
| Gallery          |  1440 |        728ms | 0.0016 |                  608,359 |

A mobile font-loading/centering shift was reduced from approximately 0.217 to 0.012 by anchoring the mobile hero. Gallery responsive sizes reduced the measured desktop requested bytes from roughly 1.63MB to 0.61MB. The full-width Obsidian showcase now requests a correctly sized high-resolution image and is the slowest measured large element under the artificial throttle (5.7s at 200KB/s). This is an open performance limitation: obtain a visually reviewed intermediate-width/modern-format derivative and remeasure before launch. Do not reduce displayed artwork quality merely to improve a synthetic score. No performance claim is made for the future complete gallery/video collection. Browser interaction JavaScript is approximately 2KB uncompressed / 0.8KB gzip, inlined; no client framework or third-party player is loaded.

## Reproduce

```sh
ASTRO_TELEMETRY_DISABLED=1 npm run check
ASTRO_TELEMETRY_DISABLED=1 npm run build
npm test
# Serve the build with its project prefix, or run Astro preview:
ASTRO_TELEMETRY_DISABLED=1 npm run preview -- --port 4321
# In a second terminal, after installing a Playwright Chromium if needed:
npx playwright install chromium
QA_ORIGIN=http://localhost:4321 npm run test:browser
# Build production, restart preview if necessary, then measure:
SITE_MODE=production ASTRO_TELEMETRY_DISABLED=1 npm run build
SITE_MODE=production npm test
QA_ORIGIN=http://localhost:4321 npm run test:performance
```

Set `CHROMIUM_PATH` to an existing executable when appropriate. `QA_OUTPUT` selects screenshot/JSON output (default ignored `artifacts/browser`). `BASE_PATH` and build configuration must agree. Keep the build stable during browser runs; development reloads or a different project's occupied port invalidate results. Screenshots include desktop/mobile home, chapel overview and Obsidian page, with genuine review placeholders.

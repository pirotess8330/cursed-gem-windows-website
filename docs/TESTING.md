# Validation and findings

Current 0.2.0 media-review evidence is recorded at the end of this document. The original foundation measurements below are retained as history.

Foundation measurements verified November 28, 2026 Pacific on Linux, Node 24.22.1 / npm 11.9.0. These are local review/build results, not a public deployment or final production certification.

## Build and static checks

- Astro/TypeScript: zero errors, warnings or hints across 36 source files.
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

## 0.2.0 current-media review — November 29, 2026

39 source files type-check with zero errors/warnings/hints. The local review build passes 24 HTML pages and 1,142 local references; the production build passes 729 references and has **no `dist/review-media/` directory**, even while all private review files are present in the workspace. Public source still contains only the previously approved originals and responsive derivatives. A fresh clone without the private overlay retains valid fallbacks.

125 delivery files matched their manifest SHA-256 hashes. Review data contains 136 normalized overrides, merging into 157 records. The public manifest has 115 records / 128 IDs and aliases, with 86 delivered-for-review slots, six owner compositions, one withheld historical reference, 21 approved images and one existing trailer link.

Browser QA passes 32 representative route/viewport combinations at 320, 390, 768 and 1440px, with zero overflow, broken image requests, browser exceptions or automated WCAG A/AA violations. Tests also operate an authentic restoration slider with keyboard input and all 16 delivered gem/frame combinations. The synthetic touch/keyboard fixtures and no-JavaScript chapel checks continue to pass. Native delivered-video playback also passes. ffprobe confirms all eight clips are silent H.264/yuv420p: seven 360×720 captures and one 360×640 teaser, with the supplied 6–18 second durations. A preview overflow revealed a mislabeled delivery geometry order; alpha inspection confirmed the correction documented in MEDIA.md, and all combinations now fit.

New review screenshots cover home, chapel overview, Obsidian, Grand Restorations and customization at mobile/desktop sizes, plus the selected Moonlit look preview. Review images/MP4s are not production assets merely because these tests pass.

### Representative review performance

Same 100ms / 200KB/s / 4× CPU laboratory method as the foundation test, with the integrated review data and responsive derivatives. These are milestone observations, not field metrics or final launch certification. Below-the-fold media may continue loading after each short sample; do not interpret requested bytes as the complete page payload. Final owner hero compositions remain absent.

| Page                      | Width | Observed LCP |    CLS | Completed resource bytes |
| ------------------------- | ----: | -----------: | -----: | -----------------------: |
| Home                      |   390 |        976ms | 0.0135 |                  301,088 |
| chapels/obsidian-organum/ |   390 |       1796ms | 0.0003 |                  396,620 |
| gallery/                  |   390 |       1140ms | 0.0006 |                  911,570 |
| grand-restorations/       |   390 |        912ms | 0.0002 |                  785,434 |
| customization/            |   390 |       1112ms | 0.0011 |                  625,699 |
| Home                      |  1440 |        956ms | 0.0050 |                  591,872 |
| chapels/obsidian-organum/ |  1440 |       4120ms | 0.0001 |                  766,088 |
| gallery/                  |  1440 |        992ms | 0.0016 |                1,781,128 |
| grand-restorations/       |  1440 |        992ms | 0.0009 |                  786,194 |
| customization/            |  1440 |        904ms | 0.0023 |                  710,887 |

Review mobile LCP samples are approximately 0.9–1.8 seconds. The large desktop Obsidian showcase remains the slowest image at approximately 4.1 seconds under the artificial slow network, improved from the earlier 5.7s foundation measurement; additional responsive artwork delivery/launch measurement remains a tracked limitation. The expanded desktop gallery also loads more artwork than the foundation sample. Native clips defer video bytes until play, provide supplied posters/captions and are not upscaled into cinematic hero assets.

## December 2 integrated creative review

Version 0.3.0: Astro check passes for 40 files with zero diagnostics. Review build and static validation pass: 24 HTML pages and 1,153 local references. Browser checks cover 32 page/viewport combinations at 320/390/768/1440px with no overflow, broken loaded images or axe violations. All 16 gem/frame combinations, restoration keyboard/touch fixtures, real restoration keyboard control, gallery filtering/dialog focus return, native delivered video playback, mobile navigation and nine chapel pages without JavaScript pass. Automated checks do not certify WCAG conformance. Manual viewport review additionally covers the homepage at 1024 and 1920px, portrait hero and closing CTA.

Production build/validation also pass: 24 pages, 729 local references, zero private `review-media` output. Throttled local performance sample (100 ms latency, 200 KB/s): mobile LCP 1.03–2.50s and desktop 0.94–4.17s across five routes; CLS at most 0.014. Desktop chapel LCP remains a performance improvement opportunity. These are local lab samples, not field Core Web Vitals or a performance certification.

## 0.3.1 mobile polish (December 2)

Focused browser QA: six viewports from 320 to 1440px; mobile hero is 542–612px high depending on line wrapping. Trailer anchor unchanged. Return-to-top verified for keyboard Enter, focus transfer, 52px target, safe-edge offsets, scroll threshold, reduced-motion immediate return and normal smooth return. Hidden during gallery dialogs and mobile navigation. Manual screenshots confirm portrait composition and next-section visibility. Existing media is unchanged.

Final 0.3.1 checks: 40-file Astro check with zero diagnostics; existing 32 responsive browser checks pass without overflow, broken loaded images, axe violations or browser errors. Interactive regression suite passes. Production build/test passes: 24 HTML pages, 729 local references, no private media output.

## Final pre-launch audit (December 2)

Review/production and extended SEO audits pass (2,098/1,061 references including srcsets/fragments, 21 sitemap URLs). 404 canonical corrected. Existing 32 responsive/a11y checks and interactive suite pass. Full real-media QA: 201 decoded image instances, eight unique native videos played, no errors; empty closed lightbox image is intentionally not decoded. Production excludes review files/placeholders/private references; launch guard denies unauthorized launch. Mobile LCP 1.13–2.54s and CLS ≤0.075; desktop LCP 1.00–4.21s, CLS ≤0.003 in local throttled sample. Final promoted-media hosted performance remains pending. Detailed scope/limitations: LAUNCH_READINESS.md.

## Authorized real-media production candidate

December 2: 40-file Astro check, 24-page production build, 976 standard / 1,579 extended local references, 21 sitemap URLs and approved social metadata pass. All 32 production responsive/a11y checks and interactive checks pass. Full production media: 201 image decodes and eight native video playback checks, no errors. Review-only files and private provenance remain excluded. Launch guard still denies deployment while policy/Pages gates remain false. No live deployment or post-launch HTTP test is claimed.

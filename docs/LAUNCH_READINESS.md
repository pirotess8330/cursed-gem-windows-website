# Final pre-launch validation — December 2, 2026

**Visual design accepted. Public launch is NOT authorized. Launch is blocked by media promotion/redistribution and current game policy/release confirmation.** Website 0.3.1 remains an owner-private review candidate. This audit changes no design, artwork, game code or parent-studio files. The sole website presentation-independent correction is the custom 404 canonical (`404.html`, rather than a nonexistent `/404/` route).

## Verified website behavior

- Astro check: 40 files; zero errors, warnings or hints.
- Review and production static builds/tests pass: 24 HTML documents (21 indexable content routes, reserved demo, review-status fallback, custom 404).
- Review: 1,153 local references in the standard check; extended audit checks 2,098 references including srcsets, posters and anchor fragments. Production: 729 standard references; 1,061 extended references. No missing targets.
- All 32 representative route/viewport checks at 320, 390, 768 and 1440px pass with no overflow, broken loaded images, axe violations or browser errors. Existing six-size hero/return-to-top checks additionally cover 430 and 1024px. These are automated and manual lab checks, not a WCAG certification or physical-device acceptance claim.
- Mobile navigation, gallery filtering/dialog keyboard navigation and focus return, comparison keyboard/touch controls, all 16 limited gemstone/frame combinations, reduced-motion behavior and return-to-top passed. Nine chapel pages expose their content without JavaScript.
- Full-media audit decoded 201 image instances across the homepage, key media pages and all nine chapels. All eight unique native clips played successfully. Supplied captions are included for seven clips; silent vertical teaser has none. The external historical YouTube trailer could not be independently reached from this environment (network proxy denied the request).

## SEO and performance

Unique titles/descriptions, one h1 per page, canonical and Open Graph URL consistency, valid schema.org JSON-LD, local image/srcset/poster targets, and internal anchor targets pass. The sitemap contains 21 unique content URLs under `https://pirotess8330.github.io/cursed-gem-windows-website/`; demo, review-status and 404 are excluded. Production content is indexable; reserved/error routes are noindex. No invented rating, review count, price, release date or download offer is present.

Review social metadata uses the delivered 1200×630 image. **Production social art is absent until approved assets are promoted**; the production build must be rechecked after promotion. Production robots permits crawling and references the correct sitemap. GitHub project-level robots.txt is not authoritative for the domain root: the domain-root robots returned 404, which does not itself prohibit crawling. Submit this project's sitemap directly in Search Console after launch; no parent repository changes were made.

Throttled local sample (100ms latency, 200KB/s) across five routes: mobile LCP 1.13–2.54s, CLS at most 0.075; desktop LCP 1.00–4.21s, CLS at most 0.003. Mobile homepage is borderline and desktop hero/chapel LCP remains an improvement opportunity. These results came from the private real-media build, not the intentionally incomplete production-media build; they are not field Core Web Vitals. Repeat on the final hosted candidate after media promotion. No unrequested design changes were made.

## Current game facts and status

Read-only production-branch inspection confirms package `com.velvetandpixel.cursedgemwindows`, version 2.52/code 93, four free chapels and five premium chapels with a free first six-level chapter, Peaceful/Challenge content, three gate rituals, local progress, optional one-time products, and Abbey included/Moonlit premium Grand Restorations. Current implementation and catalog support the website's broad feature/access claims. No price was added to the website. Source Android minimum SDK is 24 (Android 7.0), but actual eligible devices/territories and compatibility must come from the final Play release.

Release documentation is inconsistent: older first-launch records cite code 85, delivered media code 91, later signing notes code 92, while current production source is code 93. Source inspection is not proof of the actual signed/installed/submitted release. The game owner must identify the final target artifact and confirm live billing/purchase recovery and final policy against that artifact. Existing source catalog parity does not establish Play Console offer activation or purchase acceptance.

Expected listing URL: `https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedgemwindows`. The unauthenticated en-US/US request returned **404** on December 2. Publication is not verified; no download CTA is appropriate. Console review/internal-track/country availability cannot be inferred from that response. A pre-launch website may launch independently if explicitly approved; public game availability is not a prerequisite for an honestly labeled pre-launch site.

Studio homepage and linked game privacy policy both returned 200. Contact remains `velvetandpixel@gmail.com`; mailto paths are correct. The linked game policy requires current-release review: current production source includes optional account/access services not covered by its no-developer-account wording. The website's own static-site privacy description is consistent with website source. Game-policy correction belongs to the game/parent-policy owners; neither was modified here.

## Media and security

Public repository manifest has 22 public-approved records and 93 pending records. The ignored integration manifest has 142 pending-public-selection overrides; 141 have actual files and one is an internal configuration reference. The private manifest includes the six owner compositions. **Visual acceptance is recorded; it does not silently change the explicit redistribution approvals.** No pending files were copied to public/ or committed.

Delivered files are selected promotional/capture derivatives, not a synchronized game library. Font licenses accompany the fonts; inspected SVGs contain no scripts/event handlers/external fetch URLs. Originals and responsive derivative checksums are retained privately. Public redistribution still requires owner confirmation of the selected set, notably completed premium restoration derivatives, representative collectible windows, and individually downloadable press/key art. Do not publish full premium masters, historical withheld GRAND-08, raw authoring geometry, unused source files, or the private provenance manifest. The owner must accept the older-interface trailer with accurate labeling or provide a current replacement; some 376px-wide background derivatives remain soft at large sizes.

Tracked-file scan (151 existing files before audit additions) found no credential/private-key patterns or private Drive references. Production output has no review-media directory, placeholders, Drive/document URLs, APK/AAB/signing files or source maps. Private audit source is ignored and never enters public output. This is a scoped scan, not a claim of a comprehensive external security assessment.

## Deployment readiness and decisions

Repository: `pirotess8330/cursed-gem-windows-website`, default branch main, public repository. GitHub reports `has_pages=false`; Pages is not configured/enabled. Reading Actions permissions returned integration HTTP 403, so those permissions are **UNVERIFIED**. Workflow inspection confirms read-only routine validation and a separate manually invoked production workflow with least-privilege deployment permissions, main-branch and owner gates, timeouts/cache/concurrency. No workflow was dispatched, settings changed, push performed or public deployment attempted.

Before public deployment:

1. Approve the exact public media selection/rights, including premium derivatives and press downloads; promote only that selection with retained licenses and sanitized metadata into public asset paths. Copy the limited public customization configuration separately; never copy the whole private delivery or provenance.
2. Confirm the actual target signed game release; reconcile its policy, purchase recovery, compatibility and availability. Owner decides pre-launch website versus waiting for the game listing. Keep the Play CTA absent until public listing availability is verified.
3. Decide how to handle the older trailer and low-resolution backgrounds. Trailer reachability/currentness remains UNVERIFIED; lower background resolution is a quality limitation, not a broken image.
4. Rebuild/retest the final real-media production artifact, including social previews and responsive/performance checks. The current production build passes safety checks but intentionally omits unapproved media and is **not the approved visual experience**.
5. After explicit launch authorization, configure Pages source GitHub Actions and the github-pages environment/permissions, then deliberately complete both launch approval records and dispatch the existing workflow. Verify live routes/assets/metadata before claiming publication.

`launch-readiness.json` records visual acceptance separately from pending gates. `launch-approval.json` remains false. The launch script now checks both records to prevent a visually incomplete or unverified candidate from being published merely by toggling the old single flag. No new dependency was added. Private snapshot/deployment provenance remains in ignored preview records; public release provenance will be recorded only after an authorized successful launch.

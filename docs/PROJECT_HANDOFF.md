# Website project handoff

## Trailer update published — December 2, 2026

Current official whole-game trailer: https://www.youtube.com/watch?v=mCbLhHf5xJU . Successful game Pages run46839590002 deployed source b5757656074df861fe93946a5e29650f55b21d03; artifact15582719641,61885077bytes,SHA25663f6f8bfe6b9edc82b1aae3f571429ce64da3aa0c512218a90cc0234909f8d95. Studio product update source31372f99b44d8b7093aa931df72d521fe14b3a28/run46839609255 also succeeded. Live scan of22 public pages confirms new watch/embed metadata and no old video ID. Four live desktop/mobile trailer-link/a11y checks pass. Sites remain watch-link based; no iframe/tracking/autoplay added.

YouTube anonymous embedded player reports correct owner/title,70-second duration,statusOK and playableInEmbed=true. Actual stream advancement remains UNVERIFIED because this execution environment rejects Google video/thumbnail CDN tunnels; no claim of full streaming playback is made. Earlier unrelated standalone-frame Error153 was resolved by testing with the correct site referrer. Upload date is not supplied/verified and is not invented in metadata. Game release status remains Play review. Earlier trailer records below are historical.


## Official whole-game trailer update — December 2, 2026

Owner selected https://www.youtube.com/watch?v=mCbLhHf5xJU and explicitly authorized publication. Replaced the previous whole-game link throughout homepage/manifest/press output and VideoGame trailer structured data; removed the obsolete older-interface review note. Provider player identifies Velvet & Pixel and title “Cursed Gem Windows: Color Sort | Official Game Trailer – Find Your Light”, duration70seconds. VideoObject uses that verified title/duration, current watch/privacy-enhanced embed URLs and the existing approved site poster. Upload date is not invented.

The site retains click-through watch links and existing local feature clips; no third-party iframe/tracking/autoplay was introduced. YouTube player response is OK with playableInEmbed=true when tested with the site's actual referrer. End-to-end stream advancement is UNVERIFIED in this environment because googlevideo.com and thumbnail CDN requests fail with ERR_TUNNEL_CONNECTION_FAILED. This is a verification limit, not a reported video restriction. 40-file Astro check, review/production builds and static tests pass (24 authored pages;976 production references). Regression checks require the new watch/embed URLs and exclude the old ID from all generated content. Game availability remains in Play review. Earlier trailer entries are historical.


## Search Console verification file — December 2, 2026

Added the owner-supplied google7f2cd9ba668ab396.html unchanged at the project root. Search Console URL-prefix property must be https://pirotess8330.github.io/cursed-gem-windows-website/ (not sitemap.xml/). Submit sitemap.xml separately after verification. Static checker validates Google token files separately from authored HTML pages; stack/design/game status unchanged. Owner clicking Verify and Google acceptance remain separate from hosting the file.


## Verified public website release — December 2, 2026

Live: https://pirotess8330.github.io/cursed-gem-windows-website/ . Production workflow 46816472884 succeeded from source 5253b4fc1ba77b1c77b487df9435eb74b4310242 (website 0.3.1). GitHub Pages artifact 15573354607, 61,884,242 bytes, SHA-256 e5f19f23737f7d49ce1f621cff0d8669a06c2652b3806a9e167cfff367457d91. Owner approval, selected-media redistribution, policy verification and Pages configuration gates are resolved.

Live verification: HTTP200 for all 21 sitemap content routes and 298 media/script references; production sitemap/robots/social metadata correct; 32 public-browser route/viewport checks and interactive regression suite pass with no overflow, broken images, axe violations or browser errors. No private review assets/placeholders/source references exposed. The linked corrected game policy returned HTTP200. Android game remains in Google Play review, so no download CTA or published-game claim is present. Parent studio cross-links/portfolio are being published under existing owner authorization. Actual game-store availability and field Core Web Vitals remain separate future checks. Prior blocker/preparation entries below are historical.


## December 2, 2026 — Launch gates cleared; production authorized

The owner explicitly requires immediate publication once gates pass. GitHub Pages is now enabled with workflow builds. The stable linked game policy was corrected against current source and official Firebase documentation, published by studio commit 6f3f98d / successful run 46816152064, and read back at HTTP200 with Authentication, Firestore and deletion-request disclosures. All readiness gates are now true. Prior Pages/policy blockers below are historical and resolved. Game remains in Google Play review, so pre-release language/no download CTA remains. Production deployment is being dispatched; do not infer a live website until successful workflow and public HTTP verification are recorded.


## December 2, 2026 — Owner-authorized launch; production media integrated

Owner explicitly approved final design, selected promotional media redistribution and conditional official launch. No repeat design/media approval is required. The 120 selected media records / 287 files are promoted with font licenses and limited public preview configuration. Production metadata/social image, 24-page build, 976 local links / 1,579 extended references, 32 responsive/a11y checks, 201 decoded image instances and eight video playback checks pass. Stack/design/content remain unchanged.

Deployment is still blocked: live linked game policy conflicts with current optional account services; parent-policy changes are outside this repository's scope. GitHub Pages configuration POST was denied with integration HTTP 403; owner must set Pages source GitHub Actions or provide suitable connector permissions. Both approvals now record authorization; only policy and Pages readiness gates remain false. No public Pages deployment or live URL is claimed. The Play listing still returns 404 in the US check; pre-release messaging/no download CTA is preserved. See [current launch candidate](LAUNCH_READINESS.md). Historical entries below describe earlier approval states.


## December 2, 2026 — Final pre-launch audit (0.3.1)

Owner has accepted the visual design, mobile hero and return-to-top control. Engineering validation passes; public launch is not authorized and MVP launch acceptance is not implied. Full evidence and remaining decisions: [launch readiness](LAUNCH_READINESS.md). No design changes: corrected only the 404 canonical path and strengthened the manual launch guard. Stack and portfolio scope are unchanged from the records below. Current source game code is 93, while prior roadmap/media/signing checkpoints reference 85/91/92; actual signed release and policy confirmation remain UNVERIFIED. No game or parent-studio code changed.

Review/production builds, static/SEO checks and 32 responsive/a11y checks pass. Full media QA decodes 201 image instances and plays eight videos. All public media selection approvals still require explicit confirmation; production safely excludes pending review media, so final real-media production validation remains blocked. The public game listing returned 404 in the US check; retain pre-launch copy. Linked policy loads but needs current-release account/SDK review. Pages is not enabled; Actions permission verification was denied to the integration. No public deploy, workflow dispatch or settings change occurred. Next milestone: close media/content gates, validate promoted production artifact, then obtain explicit public launch authorization. Private audit evidence and source references remain ignored. Earlier entries below are historical.


## December 2, 2026 — Mobile polish candidate (0.3.1)

Phase: private visual review candidate; owner accepts the design direction, final launch approval remains pending. Targeted changes only: mobile hero removes the 840px minimum and reduces 350px bottom padding to 125px. At 390×844 the hero is approximately 612px high and the next section begins at y=730. Dedicated portrait artwork, content and trailer anchor are preserved; tablet and desktop hero rules are unchanged.

A shared 52px antique-gold return-to-top control appears beyond max(320px, 70% viewport height). It respects safe-area insets, hides at the top and during gallery dialogs/mobile menus, provides visible keyboard focus and moves focus to main before returning. Smooth scrolling becomes immediate with reduced motion. Footer bottom clearance reserves room for the control. No dependencies or media changed; technical stack remains Astro 7.4.5, TypeScript 5.9.3, static HTML/CSS and small progressive-enhancement JavaScript, with Playwright 1.62.1 and axe 4.14 for QA. No accounts, backend or tracking added.

Focused browser checks pass at 320×812, 390×844, 430×932, 768×1024, 1024×768 and 1440×1000: no overflow, touch target/offset checks, hidden-at-top behavior, Enter activation, focus handoff, reduced-motion and normal smooth scrolling, trailer anchor behavior, mobile menu and gallery-dialog exclusion. Full QA results are recorded in docs/TESTING.md. Build output is a static private review artifact, not an Android release. Public Pages launch remains disabled; new media stays outside public Git. Source is an uncommitted local continuation of 474cb94 plus prior review changes; exact private snapshot provenance is retained in ignored preview records. No public tag or release is claimed.

Portfolio summary: a standalone atmospheric puzzle-game marketing site with responsive original-art presentation, accessible restoration comparisons, a filterable gallery and a small layered gemstone preview. This milestone improves mobile pacing and long-page navigation. Public acceptance and existing game-content verification limitations remain pending; next milestone is owner visual review and explicit launch approval. Earlier milestone records below are historical.


## December 2, 2026 — Integrated owner-composition review (0.3.0)

All six owner compositions are delivered and integrated in the owner-only review build: HOME-01, HOME-17, HOME-14, HOME-16, SOCIAL-01 and PRESS-01. Dimensions match the creative contract. Originals are unchanged; responsive derivatives, a single responsive hero picture, warm matching canvas and CSS fades provide the presentation. Mobile uses dedicated portrait art. Closing artwork has a contrast scrim; gemstone composition is contained without cropping. Social metadata and the press download use the supplied files in private review only.

New media and private manifests remain ignored under `.internal/`; no new unapproved media is committed to this public repository. Production builds exclude the private media route. GitHub Pages launch remains disabled. The existing review host is owner-only and noindex; final public approval is pending.

Remaining review items: the linked historical whole-game trailer predates current UI; GRAND-08 is an intentionally withheld historical reference. No additional owner compositions are missing. Some chapel environment derivatives are only 376×212, so large backgrounds have limited sharpness. Do not substitute invented artwork. Roadmap records version 2.52/build 85 while the media delivery identifies build 91; reconcile the game release record before launch. Public release, compatibility, final purchase recovery instructions and privacy sign-off remain UNVERIFIED. No game availability or pricing is invented.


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

## 2026-12-03 — Comprehensive baseline design review

Captured the publicly rendered website, not a rebuilt/mockup version, at1440x1000 desktop and390x844 mobile CSS pixels (Chromium,deviceScaleFactor1,reduced motion,loaded fonts/images). Live Pages deployment verified successful at commit b5757656074df861fe93946a5e29650f55b21d03; checkout documentation HEAD29093096846704a6a19ab8389e5af864e9d72a17. Scope:all21sitemap pages,all nine chapel pages,321native PNGs including42full-page captures,193paired section/state/overview boards. Includes comparison endpoints and expanded alternatives,customization choice,gallery filters/lightbox,expanded FAQ and complete mobile-menu viewport. Current trailer is an outward YouTube link,not an inline player.

Original PNGs,paired boards,manifest/index and review documents belong in the existing website development directory in VP Drive; private links are recorded there,not in this public repository. Local working artifacts are ignored under .internal/screenshot-review-2026-12-03/. The review is a baseline handoff for independent marketing/design feedback. No speculative website changes,game code changes,deployment or publishing performed. Current artistic identity and authentic assets remain intact. Subsequent creative work must be based on the owner's review,not assumed from this capture assignment.

## December 7, 2026 — Public Android release update

Owner confirmed the game is available. Anonymous en-US/US Google Play listing returned HTTP200 and title “Cursed Gem Windows: Color Sort”. Central release.json records the verified package URL/date; no invented release date, pricing or ratings. Official full-color badge reused from canonical studio media: persistent sticky download strip on every page, homepage hero and closing section. Updated release wording across chapel pages, press, news, support, FAQ and content. Parent studio and VideoGame install/download links are current.

GitHub Pages API confirms custom domain cursedgemwindows.velvetandpixel.com and enforced HTTPS. Corrected source default origin/base, canonical/sitemap/robots/social links to that configured root domain; retained environment overrides for review/project builds. Local review+production builds/tests passed, Astro check0 diagnostics. Existing browser suite passes320/390/768/1440 with axe/interactions/no runtime errors; separate badge checks on game/studio home/product pages verify correct Play href, loaded image and no overflow. Existing design/artwork unchanged. Production deployment/live acceptance will be recorded after the owner-authorized workflow completes.

### December 7 — deployment and live acceptance

Game source4e6be22ce0e4c4df3ff1d18a444ad785886f984a deployed successfully in owner-approved run47911412943; independent validation47911413592 passed. Pages artifact16101825348,61884067bytes,SHA2567d28376ce7bf67a9c3d661a0ee1ffedb49c816cee457b90bca93c4fc582a59f2. Live https://cursedgemwindows.velvetandpixel.com/ and all21 sitemap routes return200, correct root-domain canonical and verified package download links. Sitemap/robots pass; three homepage badge links confirmed. Studio source3b492dbfc3076f31d56e818c63b10d3fd87578f7 deployed successfully in run47911438242; artifact16101146243,90514819bytes,SHA25685a869050a89082c0537b93ddd70048f2329dc9170338a733ceda71c3a81b6b3. Studio homepage/catalog/product page and generated released product manifest verified anonymously; canonical PNG badge bytes verified. No email sent, other app release gates unchanged.


## December 9, 2026 — approved Gothic Gem Windows identity

Public identity: Gothic Gem Windows: Color Sort; Find your light. Existing layout, artwork and functionality retained. Package com.velvetandpixel.cursedgemwindows, repository name and internal IDs remain stable. New versioned wordmark preserves the existing embedded Cinzel font; historical artwork remains downloadable and explicitly labeled. Current social preview uses authentic title-free chapel art pending renamed marketing compositions.

Target: https://gothicgemwindows.velvetandpixel.com/. DNS is not yet present. Continue serving https://cursedgemwindows.velvetandpixel.com/ until new DNS, GitHub Pages custom domain and HTTPS are verified. See DOMAIN_MIGRATION.md for activation and redirects. This task authorizes the rebrand publication; it does not change the game package or unrelated products.

Validation: Astro check zero diagnostics; review and both production-origin builds/static checks pass (24 HTML pages, 977 local references, 137 media records / 150 IDs). Browser evidence is retained outside the public repository under /workspace/artifacts/gothic-rebrand/. Official Play URL unchanged. Renamed cinematic banner, social image and press key art await marketing delivery.


## December 9 — new Gothic domain activated

Owner added DNS and changed GitHub Pages custom domain to gothicgemwindows.velvetandpixel.com. Certificate approved; direct HTTPS200 verified. New-origin launch48245506501 succeeded from website sourcebec28f2. Canonical origin is now https://gothicgemwindows.velvetandpixel.com/ with existing routes and unchanged Play package. Old GitHub project redirects and old custom hostname require verification after DNS/cache rollout.

Central VP Worker redirect is enabled in prepared configuration: old hostname forwards301 to fixed new origin, preserving path/query. Its old-host DNS records must be proxied through Cloudflare; new-host DNS must remain DNS only. GitHub Enforce HTTPS was false at activation and needs the owner checkbox. These are settings completion items, not missing artwork or game-release gates. Marketing renamed cinematic banner/social/press key art remains pending; historical public image bytes/URLs are retained. No app/package, pricing, email sending or other game identity changes. Submit new /sitemap.xml in Search Console after migration; submission has not been executed here.


## December 11, 2026 — approved Gothic media delivery integrated

Applied Game Codex mechanical media delivery against latest source using original SHA256 guards. Retrieved and verified79selected Drive files:52game-site replacement paths,20studio source references,16unique email image files (17role mappings share one wordmark), approved SVG and press PDF. No new artwork or gameplay was generated; unbranded originals remain unchanged. Historical image URLs/bytes and all other product manifests/footer/templates are preserved. Updated Social01 replaces temporary neutral sharing image; authoritative wordmark replaces interim type-only derivative. Real production-build portfolio captures replace old-title screenshots. Visible split-line studio H1 corrected to Gothic Gem; regression check added.

Email source marketing/products/cursed-gem-windows.json now uses versioned renamed wordmark, multi-chapel feature graphic and trailer thumbnail; other affected role mappings updated in scripts/email-media-catalog.json. New files live under the same /email-media/products/cursed-gem-windows/ directory with -ggw-batch-v2 filenames; stable old IDs and files remain, new version IDs are appended. Canonical media manifest and URL list regenerated. No alternate template, recipient data, email sending or production Drive replacement. Existing three-file contract, shared footer, stable product/package and Play URL unchanged.

Press PDF delivery includes a second page explicitly proposed for owner approval. Only its factual first page is published as /assets/game/press/fact-sheet-ggw-v2.pdf; original private PDF and proposed media guidance remain untouched/private. Existing title-free Emerald key art has no baked-in old name and remains unchanged rather than falsely marked outdated.

OPEN MEDIA TRANSFER: renamed ggw-whole-game-trailer-1080p-v2.mp4 exists on Drive, provider metadata size15472729/SHA256a9ff99e5e4c6200d8c34dc7a7afc949b2989264409c2c9dd1346197c6d5be38e verified. Connector raw and default fetch fail Transport closed; file not acquired locally. No new YouTube replacement URL supplied; handoff expressly says no public video replacement. Existing linked video remains earlier upload, disclosed honestly in website/email. Need owner attachment or another accessible transfer before hosting/pointing to renamed video. Other unused vertical/chapel video masters are not silently published.

Validation: Astro check zero diagnostics; game review/production static tests24HTML/978references/137media records pass; browser suite320/390/768/1440 passes. Studio static/media/release/security regressions and owner-admin browser checks pass. Email images decode and no overflow at280/320/390/600/768/1024/1440. Actual Outreach Manager v139 source43fee93 read-only importer audit passes all7presentations/placeholder escaping; sanitizer document/MSO fidelity still separate, productionReadyfalse unchanged. Browser tests are not actual Gmail/Outlook tests. Private review package and evidence remain outside public source.


## December 12 — renamed official YouTube trailer

Owner supplied VG_yh284hEc. Canonical watch URL https://www.youtube.com/watch?v=VG_yh284hEc ; privacy-enhanced embed https://www.youtube-nocookie.com/embed/VG_yh284hEc. Both websites, VideoObject metadata, marketing product and media catalog/snippets, usage notes and regression checks use the new ID. New versioned fact-sheet-ggw-v3.pdf updates the embedded trailer hyperlink; v2 remains untouched. Existing approved renamed thumbnail/image bytes remain unchanged. Obsolete earlier-upload warnings removed; historical docs/private generated packages preserved.

Anonymous browser embed loads the public title Gothic Gem Windows: Color Sort | Official Gameplay Trailer and Velvet & Pixel channel. Direct CLI watch/oEmbed/thumbnail hosts are restricted by this environment; browser streaming did not start (readyState0), so full playback is not independently certified. No old70-second duration is carried into new metadata; runtime/upload date omitted until verified. Owner's new official upload resolves the prior need to transfer/host the Drive MP4. No new raw video hosting, media generation, game changes or email sending.

Astro/static/media/release checks pass. Updated canonical three-file exports pass actual Outreach Manager v146 sourcebb45564 package/config/escaping/sanitizer tests across7presentations; existing fidelity acceptance and productionReadyfalse are unchanged. Shared footer, layouts, variable contract, release status and all other products preserved.


## December 14 — owner-approved website refinement and game icons

Owner confirmed the Enchanted Potion Lab website changes look good and are approved. This authorizes the reviewed refinement with approved wordmark,banners,final Pip/potion icon and authentic renamed desktop stills; it does not certify Android launch,Google Play availability,email sending or production campaign export replacement. Prelaunch/YouTubeunset,privacy boundaries,companion secrecy and permanent Caveat prohibition remain.

Owner also requested the updated Gothic Gem Windows icon on studio+dedicated site and Gilded Gem Mosaics icon on the studio site only. Original512PNG artwork is preserved: GGW source531041bytes,SHA256b4dac90242b40036c0b53b9761c6171401cfcbc6b4c723d5bf2f61e2127c1bfa; GGM source483066bytes,SHA25646999811c6d657bcd510fb6b00e01fd8f17e336eaa8a4dd496cf086a4e4ea994. No artwork regenerated or game app modified. Studio product/card/structured identity mappings and canonical GGW email appIcon updated through existing catalog. New permanent media files ggw-app-icon-v3.png and ggm-app-icon-v1.png retain all previous URLs/files. Dedicated GGW BRAND-03 and16/32/180favicon mappings use versioned exact/proportional derivatives. Studio favicon remains studio identity.

Canonical GameCodex handoff explicitly confirms Gilded Gem Mosaics as official name; current studio product/privacy labels align without route/package/identifier changes. No standalone Mosaics website or duplicate email product/renderer created. No release claims or unrelated copy/functionality changes. Existing approved studio/PotionLab refinements and captured90responsive/36accessibility checks remain the accepted design basis. Icon placements receive focused mobile/desktop/imagehash/favicon checks; existing check/build/static/media/schema/adminsecurity suites run before publication. Publication evidence and final source revisions are recorded in existing Drive handoffs,not inferred from local builds.


## December 14 — compact game footers and visible animation control

Owner requested correction of the oversized/scattered footers and unclear bottom motion control. Dedicated game footers now have a compact wordmark/byline,grouped Explore and Help & privacy navigation,44px touch targets and a restrained copyright/status row. Support,privacy,press,contact and existing account-help/deletion paths preserved;Learning Through Magic added to PotionLab footer. Duplicate studio branding/link treatment removed from Gothicfooter;original game artwork/palettes preserved. Centralstudio and canonical emailservicesfooter untouched.

PotionLab's existing global pause control worked on animated elements higher up the page,leaving no visible feedback in the footer. It is now beside the animated homepage scene,with explicit Pause/Resume animated effects labels. Reduced-motion device preference still wins and disables manual re-enabling. Existing native video pause/controls and motionchange handlers retained;no newanimation,tracking,release or privateaccount behavior. Fivewidths360/390/768/1024/1440 tested on both footers: no horizontaloverflow,allnavigationtouchheight>=44px,zero scopedautomated WCAGA/AA violations. Motion pause/resume/reducedpreference checks pass;existing check/build/static suites pass. Local screenshots/evidence at /workspace/artifacts/footer-refinement/. Deployment evidence recorded in shared handoff after successful workflow/live verification.

## December 15 — Gothic luxury V2 implemented for visual review

Owner requested a comprehensive immersive visual overhaul, not a production deployment. Work is isolated on `review/gothic-luxury-v2` from published footer revisionccb8af4. Read the existing VP visual/marketing standards and audited all24HTML pages, current source/media/components, nine authoritative game environments, game chapel-cosmetic/ornament inventory and current product catalog. Existing released state, four complete free/five premium chapels and six introductory levels per premium chapel remain unchanged; no new prices or game capabilities.

Implemented a jewel-toned architectural shell across every page; compact prominent official wordmark and accessible jewel navigation; independent mobile/desktop stained-glass triptych hero; compact nonduplicating Play dock; themed nine-world selector and compact arch catalogue; restored-glass reveal framing; interactive jewel atelier using existing alignment data; explicit-play framed video with offscreen/single-player behavior; tighter gallery, interior-page, information-page and footer hierarchy. Authentic original illustrations, full window images, gemstone/frame components, approved dividers and renamed key art are reused. No generated media, private game-library synchronization, dependency, animation framework, new workflow, tracking change or shared-email modification.

No push, CI dispatch or public deployment. `launch-approval.json` is false for this new creative candidate; older live-revision approvals remain historical. Original public files and marketing URLs remain byte-preserved. Review screenshots, baseline/comparison performance, OCR-assisted branding audit and responsive/interaction evidence are retained outside public source under `/workspace/artifacts/ggw-v2/`. Final revision, test results and private screenshot PDF will be recorded when validation completes. This entry supersedes prior descriptions of the public design only after owner approval/publication, not automatically.

### V2 final validation and delivery

Astro7.4.5/TypeScript/static deployment architecture retained on Node24.22.1; no authentication/backend/payment/analytics additions. Local Astro check:44files,zero errors/warnings/hints. Review build/static tests pass; root-production and retained GitHub project-base builds/static tests pass (24HTML pages,1172production references,137media records/150stableIDs). The existing32-case browser suite passes; its fixture now accepts Astro's externalized module as well as inline output. The independent full sweep passes168page/viewport cases and47automatedWCAGA/AA scans, with no overflow,broken images,runtime errors or violations. Seven widths/orientations include360/390/430/768/1024/1440 and844x390landscape. Native touch/keyboard restoration,16aligned jewel combinations,9chapel selections,menu focus/inert/scroll-lock,filter/lightbox/Escape/focus-return,no-JS navigation,explicit real clip playback,offscreen pause and nondoubled download dock verified. Browser automation is not universal accessibility or physical-device certification.

All445previous public files remain byte-identical.290versioned responsive/ambient WebP derivatives total32000278bytes; original image,PDF,video,icon,wordmark and historical email URLs are unchanged. Transparent alpha and image proportions retained; detailed visual comparison/decoded-file evidence retained privately. All current selected promotional imagery uses delivered Gothic branding; OCR-assisted35record audit found no former-title match. Stable product/package IDs and historical alternate-name metadata remain intentionally unchanged.

Final controlled local performance (100ms latency,200000bytes/s,4xCPU): mobile homepage LCP2.50s→2.36s with essentially unchanged544KB initial transfer; desktop3.64s→2.57s and788KB→740KB. All measured CLS values zero after fixing the old mismatched font preload URLs. Mobile catalogue/chapel pages introduce artwork earlier; gallery4.06s and restoration2.89sLCP under this constrained harness. Desktop restoration remains5.68s and gallery3.71s; this bandwidth/early-art cost is disclosed for review, not claimed as full parity with the previous text-first fold. AVIF trial offered only modest gain at the chosen visual-quality level, so no extra format pipeline/dependency was added. Existing full-quality originals and modern optimized WebP delivery remain. Final-host/field performance must be rechecked after an authorized deployment.

Mobile full-page heights: homepage11377→6816px (~40%shorter),chapel catalogue5493→3340px (~39%),restorations6293→3773px (~40%),customization5738→4130px (~28%),gallery28605→9319px (~67%); individual content remains accessible through compact compositions,selectors,details and filters. These compare actual390px browser captures,not speculative targets.

External dependency: anonymous US Play listing returned200 for the unchanged package but still displays Cursed Gem Windows: Color Sort. Approved website identity remains Gothic Gem Windows: Color Sort; updating the store title is owner/GameCodex work,not silently performed here. No required website artwork is missing for this review. Physical-device/field tests and owner creative/publication approval remain open. Remote production main is stillccb8af424613ce220dfeed5d72f7a1206299fccb; no new push,Actionsrun,public deployment or outreach. Review PDF/original captures/metrics are private evidence under /workspace/artifacts/ggw-v2/;source revision and uploaded link recorded in existing website Drive handoff.


## December 15 — V2.1 artistic review, three compositions only

Derivative review branch: `review/gothic-luxury-v21`, based on reviewed V2 `59e602dee00c3aa47b6d2ffdd6e03a693b7bbfac`. Production remains unchanged and launch approval remains false. No push, workflow dispatch, public preview, deployment, game/store modification or marketing/email change is authorized by this iteration.

Homepage-only artistic CSS and a build-time `HERO_REVIEW_DIRECTION=b` switch provide two genuine hero compositions; the default is A. A layers the approved HOME-16 architecture, transparent GRAND-04 glass and original silver frame into a cathedral scene. B uses macro GRAND-02 stained glass and the original aligned Moonlit ornate gemstone/frame. The A background deliberately caps delivery at the existing 1280px atmospheric derivative to avoid downloading the 1920px original. These are non-destructive HTML/CSS compositions, not regenerated artwork or simulated gameplay.

The shared chapel selector now supports three spatial presets in `src/data/art-direction.ts`: Abbey sanctuary, Moonlit observatory and asymmetric Overgrown wildwood. Existing environment artwork, gold/silver restoration glass, authentic restored floral window and a UI-free left-edge foliage crop provide different shapes, lighting and foregrounds. Moonlit Grand Restoration art is explicitly labeled optional premium. The remaining six choices retain V2. A native fallback and all nine destinations remain available.

The homepage atelier enlarges the original optically aligned jewel and replaces visible dropdowns with four gemstone/four frame thumbnail choices. Native text selects remain accessible in a disclosure and use the same interaction path. All sixteen supported combinations, optional-purchase disclaimer and existing preview geometry remain intact. Interior customization retains its V2 presentation.

No new supporting artwork is required; every existing public file and historical asset URL is preserved. Existing 376px Moonlit/Overgrown environment exports are used as soft atmosphere; higher-resolution approved originals would improve wide background detail. Original 512px jewel layers limit the extreme macro B crop's sharpness. Neither limitation is hidden by invented assets.

Private evidence: `/workspace/artifacts/ggw-v21/`, including nine-page PDF, native 390px/1440px captures, continuous mobile scroll, grayscale scene studies, interaction results and controlled performance JSON. Owner must select A or B and approve the three chapel scenes/atelier before any global application or production deployment. Final source revision, private Drive links and validation numbers are recorded below and in the existing website handoff/creative tracker.

### V2.1 validation and controlled performance
Astro check: 46 files, zero errors/warnings/hints. Review, canonical production and retained project-base builds/static validation pass: 24 HTML pages, 1181 local references, 137 media records and 150 stable IDs/aliases. Existing 32-case browser regression suite passes with zero automated WCAG A/AA violations or runtime errors. Both hero directions pass six widths (360/390/430/768/1024/1440), all nine selector choices and 96 gemstone/frame applications each. Four whole-page plus six targeted scene accessibility scans report zero violations. Text-select parity, visual control keyboard activation, menu Escape/focus/inert behavior and reduced motion pass. Gallery, grand-restorations and customization full mobile captures are pixel-identical to reviewed V2. These are browser/lab checks, not physical-device or universal accessibility certification.
Cold-cache local harness: 100ms network latency, 200000bytes/s, CPU4x, 390px/1440px wide, 900px height. Single-run comparisons include ordinary timing variance; all measured CLS values are zero.
- baseline: mobile homepage LCP 2.300s, transfer 543773bytes; desktop 3.180s, 740661bytes.
- a: mobile homepage LCP 2.528s, transfer 869111bytes; desktop 4.212s, 1221931bytes.
- b: mobile homepage LCP 3.224s, transfer 677516bytes; desktop 2.880s, 864206bytes.

A costs approximately +325KB mobile/+481KB desktop versus V2; B +134KB/+124KB. A desktop LCP is slower (4.21s versus 3.18s), while B mobile is slower (3.22s versus 2.30s). This is the disclosed cost of additional original layered art, not an across-the-board performance improvement. Nonfocus interior transfer differs by only 952bytes of shared interaction code; gallery/restoration/customization retain the same visual media and no compounded decorative payload. Final-host/field performance remains unmeasured because publication is not authorized.

## December 15 — V3 Choose your chapel (private review)

Owner approved V2.1 Hero B, navigation/dock, atelier and the three chapel environments; Hero A is rejected. V3 derivative branch `review/choose-your-chapel-v3` retains this foundation. Production remains unchanged; launch approval is false. No Android/package/store changes or campaign execution.

One global controller resolves a valid `?chapel=<stable-id>` before stored `ggw.chapel.v1`, then configurable Moonlit Cathedral. Invalid/unavailable IDs fall back to Moonlit; blocked storage is safe. Selection applies palette, environmental intro, header/navigation, section transitions, hero source layers, original gameplay, round-window restoration, dividers, atelier initialization and footer. Canonical URLs/structured metadata stay query-free. Same-site navigation preserves theme and attribution parameters. A reset clears the preference/query; the owner-visible selector includes sharing. Native dialog supplies focus containment/Escape; normal nav and conditional Play dock remain. No high-resolution inactive hero is fetched; selector thumbnails load on demand at 180px.

Three enabled compositions: Abbey's elevated round window/low amber setting, Moonlit's close silver/sapphire jewel with lateral glass, and asymmetric Overgrown forest/floral glass. Original color and proportions remain; no nonuniform transforms or art regeneration. Abbey/Moonlit foreground/showcase art now uses the FIRST ROUND window, not Grand Restoration art. The local selector still exposes all nine round windows and never changes the global theme implicitly. Global selection features its chapel first, retaining the other eight in canonical relative order and original numbering; this website ordering does not change game progression. Six later website atmospheres remain disabled/unavailable until the phase-two artistic review.

Source identity/assets are consumed through the existing VP `products.cursed-gem-windows.media.chapels` map. `src/data/chapel-registry.json` is a generated, versioned offline build snapshot, not another authoring registry. Refresh explicitly with `node scripts/sync-chapel-registry.mjs <canonical public media manifest file>`. `src/data/chapel-themes.ts` owns only website compositions and local approved-media mapping; stable keys/display names/availability/palette come from the snapshot. CSS presets support independent desktop/mobile staging and original source lighting. Body text remains high contrast; authentic art is never indiscriminately recolored.

Dependencies are explicit: the delivered public library lacks separate approved Overgrown gemstone/frame exports and matching BEFORE captures for the first round windows. Overgrown therefore features its authentic window/foliage and retains the existing manual original atelier choices with an accurate note; it does not impersonate a green jewel with another chapel's art. Selected first-window artwork is shown honestly; the working Abbey Grand reveal remains separately labeled in a disclosure and all existing Grand pages/interactions remain intact. New GameCodex originals/high-resolution environment/stone exports can replace only these source mappings after individual verification. Do not fabricate empty/darkened windows, unsupported jewel combinations or private atlas synchronization.

V3 game website remains PRIVATE, not deployed. Shared studio media publication is separate and permitted: central media-only revision a1aac285fc036750e69fab68e5dc13856836bcf6 preserves all 158 old image URLs/bytes and adds 18 versioned approved derivatives. Website themed landing behavior is not live until this review is approved. Final evidence/revision and review links are recorded below and in the existing Drive handoff.

### Late native production library accepted — supersedes missing-layer notes above

The GameCodex production library arrived during this task. Its complete94,142,244-byte layers archive matches SHA256a30a10da2332633a6e4e5fba5af4e1d314e9887fd14c671c29c458997935e4ea. Streamed/verified all171entries and extracted only11needed images: nine original first-round exports and two native Overgrown ornate layers. Originals and Drive permissions remain unchanged; raw private inventory/transfer links stay outside public source.

All nine website showcases/catalogue choices now use source-verified isolated chapter-one artwork, retaining actual aspect ratios, alpha and measured bounds. First three have360/600/960responsive derivatives; remaining six retain smaller review derivatives pending phase-three direction; all receive lightweight180px picker thumbnails. These are native game crops, not AI artwork or invented empty states. The new Overgrown featured pair uses native512px cells with measured opening alignment. It is a single supported paired default; choosing a manual look returns to the original16promotional combinations, without inventing Garden/other-chapel mixes. Manual choices continue to survive theme changes. Former “Overgrown layers missing” notes are superseded.

Game IDs are now verified: abbey,moonlit,garden,blooming,crimson,organum,emerald,astral,cascade map to the existing nine website slugs. Display names and availability in the original chapel catalogue derive from the same shared snapshot, with local editorial descriptions/composition details retained. There is no second identity registry. Local browsing links preserve the explicit global theme and attribution even when stored preferences differ; gallery next/previous follows featured DOM order.

Only genuine limits remain: Moonlit/Garden native environment sources are376px wide; individual gemstone/frame cells are512px and no larger matching originals exist. Standard-window unrestored states require actual game-renderer captures; none was fabricated. Six further themes await owner approval of the first three. Existing Grand interactions, release facts, SEO/canonicals, press routes, official Play package/link and historical public media remain.

Shared media-only follow-up4b8b61d28b3be744e7377c89dd7d588ac60a54fb deployed successfully (Actions49635708572). Existing public product manifest exposes187images globally, including29new versioned chapel derivatives across both deliveries; original158image URLs/bytes remain. All29new URLs anonymously verified200, actualMIME,decoded dimensions,bytes/SHA256; Node client through the configured environment proxy also reads the nine-record JSON registry. No V3 game or private converter code was published.


### V3 final review validation

Final review evidence is assembled in the private V3 review package. Astro: 54 files / zero diagnostics; static: 24 HTML pages / 1200 references. 18 home cases, 138 interior cases, 21 automated accessibility scans, 96 original atelier applications and 54 local window selections passed. Email: 128 browser cases; pinned actual importer accepts all 14 admin presentations, with sanitizer fidelity still pending. No actual Gmail testing claimed. Moonlit mobile LCP 3.028s / 550,656 bytes versus V2.1 B 3.224s / 677,516; Overgrown desktop 6.400s / 1,139,990 bytes remains a measured tradeoff. All measured CLS zero. Native art limits and absent standard-round before captures are disclosed. Game and converter remain private; only media-only 4b8b61d is live. Exact source revisions and Drive review links recorded in the existing shared handoffs.


V3 private delivery: review PDF https://drive.google.com/file/d/1FL0NmGMdGfdOW_12__BVKPPYLXreABsD/view ; full evidence https://drive.google.com/file/d/1AovuL6Qw1L1XlIv9Xpen3kAnXn-OUYRj/view ; eight review packages https://drive.google.com/file/d/1VJiujAGBUWkH0i9r9EZFg2vdc0m3C4S8/view . Functional source revisions: game ba00babbb8b2ad1b1b6e01f0eb9a3053edf052d0; converter 7af86f0. Uploaded PDF, packages, handoff and three continuous captures are owner-only; Drive byte sizes and SHA256 match local originals. Existing five Drive handoff/roadmap/creative/playbook records updated. No production game/converter deployment.


### V3 all-nine chapel refinement — owner-directed continuation, December 15

The owner approved the first three global environments and requested upright Abbey/Overgrown gemstones before extending the system to the other six. Primary jewel CSS rotations are removed; original art and proportions are preserved. Moonlit's approved direction remains.

All nine website themes are now implemented in the existing controller/configuration: the new Blooming Cloister, Crimson Vespers, Obsidian Organum, Emerald Abyss, Astral Basilica and Cathedral of Cascades use their native matched ornate pairs, source-verified first round glass and existing environments. Composition presets distinguish floral arbour, ruby vault, black organ, root sanctum, opal dawn and silver current through scale, placement, environmental visibility and lighting. Blooming's final mobile crop exposes the upper frame. No game art regeneration or invented gameplay.

The approved production-layer archive SHA256 a30a10da2332633a6e4e5fba5af4e1d314e9887fd14c671c29c458997935e4ea was reverified before selecting the native layers and higher-resolution standard-window derivatives. Added twelve media records and forty-seven versioned derivative files; original tracked public files/URLs unchanged. Reused existing Abbey/Moonlit originals instead of retaining duplicate source derivatives. Native pair data lives in src/data/chapel-featured-looks.json; all identity/access comes from the existing shared registry snapshot. The former garden-only data file is retained historically, not consumed by the controller.

The selector enables all nine atmospheres. Explicit URL precedence, saved preferences, reset/share, attribution preservation, query-free canonical metadata, selected-first canonical catalogue ordering, independent local browsing and theme-aware interiors remain. Seven source-matched ornate defaults are separately identified as optional cosmetics; manual selection returns to the original sixteen promotional combinations. No invented cross-chapel combination is added. Recipient routing remains the previously agreed existing Industry assignment contract; this website pass changes no email/export/campaign infrastructure.

Validation: final review, root-production and retained project-base builds/static checks pass; 54 Astro files have zero diagnostics. Production static: 24 HTML pages,1224 references,160 media records,173 stable IDs/aliases. Browser matrix:36home views at360/390/768/1440 and414interior route/viewport views;54automated accessibility scans zero reported violations, no observed overflow/broken images/runtime errors/nonuniform scaling. All nine upright hero layers, native defaults, URL/persistence/local browsing/manual-preservation behavior checked. Final capture smoke checks and local performance observations are recorded with the review delivery.

Limits remain unchanged: some original environment art is376px wide, native jewel cells512px. Missing authentic standard-round before captures are disclosed, not simulated; existing Abbey Grand interaction stays separate. No additional supporting artwork needed for these six compositions. The first-three owner approval authorizes this extension, not production deployment. launch-approval remains false. No push/deploy, Play/application changes, emails, outreach activation or unrelated product changes.


### All-nine review delivery verified

Functional source6d515db19522c8cc42ed1f55adffb35a90d3a8a9 on review/choose-your-chapel-v3. New14pagePDF: https://drive.google.com/file/d/1fiqR_wrlB2fSrVIswWhHvtVZGEvVqlRq/view (4716822bytes,SHA256c1207527ca6a69d9fde7a838a523863c72cef4966a24bd41f18f0eb7a5f6cf55). Nine continuous captures are in the existing development review folder. All10delivered files reverified against Drive bytes/SHA256/MIME and owner-only permissions. Existing3continuous IDs updated in place;6new captures+1newPDF added. Prior first-three PDF retained as approved comparison evidence. No duplicate ZIPs or campaign production exports. Existing game handoff/creative tracker and central handoff/roadmap updated.

Final18capture smoke views verify upright layers/accurate paired alt text. Existing32browser regressions pass in addition to36home/414interior views and54zero-violation automated accessibility scans. Local cold-cache100ms/200KBps/CPU4x: mobileLCP2.632–3.944s,desktop2.872–6.472s,CLS0all18. Overgrown desktop remains the largest loading cost; per-theme figures inPDF. Native Blooming/Astral/Cascades round-window crops are475/488/494px; retained source detail without inventing larger originals.47file artifact inventory records exact dimensions/bytes/SHA; new website files are review-only, not claimed live. Game source,Play listing,other products,email templates,canonical public media mappings and live website unchanged. Await owner review of six new compositions and upright corrections before separately authorized deployment.


### Owner review — Blooming/Obsidian hero corrections

The owner approved the other seven compositions and requested two focused corrections. Blooming Cloister now separates the first-round rose window (upper-left background) from the upright matched rose-quartz gemstone/frame (right foreground); the original layers, colors and proportions are unchanged. Obsidian Organum's matched gemstone/frame is lowered and modestly reduced so its upper ornament remains inside the hero below the mobile selector. Only these two composition selectors changed; no theme/controller/marketing assets or other layouts were redesigned.

Validation: Astro check (54 files) reports zero errors/warnings; review build/static tests and production root build/static tests pass. Ten responsive Chromium views at360/390/768/1024/1440 verify selected theme, loading, no horizontal overflow and no runtime errors. Mobile/desktop images inspected directly; both upper frames are visible. Four full-page Axe checks report only the existing review-banner region warning (content outside landmarks), with no other findings; this is not described as an accessibility clean bill. Source artwork is never resized nonuniformly.

Four-page before/after screenshot comparison and machine-readable browser results are in /workspace/artifacts/ggw-hero-corrections/. Owner-approved direction retained; changes are local review source, not a production deployment. Live website and release configuration remain unchanged.

Correction source:69d09ff. Verified owner-only screenshot PDF: https://drive.google.com/file/d/1FfA6-w0SMF6YpAcH3xA2ZrDfND4OdOFw/view?usp=drivesdk (914725bytes,SHA256961bdcf95d6a74cbbf7a40b79812aa613bba1e6a3b909c910a0d04798bf98ccf). Existing shared handoff updated in place.


### Owner-private interactive phone preview is live

The existing review site now serves the full all-nine build at https://cursed-gem-windows-review.mightycoil1.chatgpt.site . Saved version4; deployment appgdep_6b221dd6fb648191b9eb684fb81dd319 succeeded. Existing sole-owner audience reverified, unchanged. Snapshot f0528b2747de3a9882747e76928ac12baa5054cb built from canonical source c1ed966 with hero corrections69d09ff.24-page review build/static/preference tests pass; private-origin/root paths/noindex retained. Two bounded source pushes resolve the host64MiB limit; only the final complete snapshot was deployed. No credentials persisted. Owner can test Choose your chapel, allnine themes/transitions, navigation and saved preference on phone. Native deployment is verified; owner-phone interaction acceptance is pending. Production remains unchanged and unapproved. Existing shared handoff updated.


### Production publication authorized — December 16

Owner explicitly instructed publication of the completed all-nine Choose your chapel experience. This supersedes all earlier review-only approval notes. Includes the reviewed straight-on jewel presentation, Blooming Cloister separation and lowered Obsidian Organum frame. Approval gates are now true. All existing theme, accessibility, download dock, SEO and historical media contracts are preserved. Local Astro check passes with zero diagnostics; review and production builds/static checks pass across24pages,160media records,173stable IDs/aliases, plus preference precedence/fallback/storage tests. Publish through the existing manual launch workflow on main at https://gothicgemwindows.velvetandpixel.com/; perform actual live browser verification after successful deployment. No Android, campaign, email or unrelated product changes.


### Nine-chapel production verified

Production source dc7ccd57845df3c553586a926cf3665da23f550e deployed successfully through manual launch run49736626798 to https://gothicgemwindows.velvetandpixel.com/. Allnine themes are now public. Actual Chromium checks pass18themeviews at390/1440: selection transitions, authentic hero layers decoded, no horizontal overflow/runtime errors, URL attribution retention, saved preference, featured catalogue order, explicit/invalid link handling, canonical URL and unchanged Google Play destination. Twenty screenshots and machine-readable validation are retained at /workspace/artifacts/ggw-production-nine/. Earlier private-only or publication-pending notes are superseded. No Android, outreach or other product changes.


### Owner withdrawal of premium Moonlit reveal

Owner explicitly requested removal of the completed paid Moonlit Grand Restoration from the website. The Moonlit comparison and restored close-ups are removed; the authentic unrestored GRAND-03 remains. Related placement video/poster/captions and restoration-gameplay screenshot are withdrawn as they reveal the paid completion. Completed variants and aliases retain their stable media IDs but have no public paths and cannot enter the gallery.20 public files were moved into ignored private storage, not destroyed; original game/Drive masters are unchanged. Historical publication permission for these website files is superseded by this owner instruction. Direct website downloads of the withdrawn files are intended to return404 after publication. No private game, studio site or email library was changed.

Other premium chapel windows (including chapter3/5 previews) remain unchanged pending the owner’s choice of preview policy. Ordinary Moonlit chapter artwork and global theme selection are preserved.

Audit also found a second video alias and the final16-second teaser frame showing the paid completion. Both exposures are withdrawn; the normal free-chapel illumination clip is unaffected.


### Withdrawal publication verified

Runtime ef9e268e41ff9bf5a4e31a8b139e105c420f24e2 is live via successful manual launch49991160961. All20withdrawn direct URLs return404; gray Moonlit preview remains200 with the original SHA256. Live homepage/gallery/restoration HTML excludes withdrawn paths. Review/production checks pass24pages;Astro zero diagnostics. Four390/1440 browser cases pass gray-only Moonlit,no reveal/closeups,unaffected Abbey comparison,no overflow/runtime errors. Original files remain in ignored private storage. Other premium chapter3/5 previews remain unchanged pending the owner’s decision.


## Owner-requested paid reveal withdrawal
Removed the completed chapter 3 and 5 window images from all five premium chapels, plus promotional composites containing paid Grand Restoration reveals. Original files retained privately under `.internal/withdrawn-paid-reveals/`; historical public URLs are intentionally withdrawn. Free first-round previews, free chapel artwork, and authentic unrestored Moonlit Grand preview remain. Shop-visible customization assets retain their approved presentation.

Validation: Astro check has zero errors/warnings; review and production package checks pass (24 routes); 18 responsive page cases at 390/1440 px pass without overflow or browser errors. 238 files including historical derivatives and premium chapter maps withdrawn; no withdrawn path remains in generated HTML or downloads. Social/press imagery uses existing safe identity/free Abbey assets.

Premium chapter maps also withheld because their thumbnails reveal later paid windows. The public chapter pages explain the hidden content instead.

Both legacy illustrated fact-sheet PDFs contained paid restoration art and are withdrawn. The canonical text fact sheet and web press information remain available.

Publication verified: runtime `1a57abfabe5668db3f7f7e09f2c374171c58b342`, manual Pages run `49992767064` succeeded. All 238 withdrawn HTTPS files return 404; retained pages, unrestored Moonlit, free first window and text fact sheet return 200. Evidence `/workspace/artifacts/ggw-paid-live-verification.json`.


## Search Console sitemap repair
Owner reported404 for the submitted /sitemap-index.xml. Live /sitemap.xml was200 and contained the canonical public routes; robots.txt referenced that working file. Added a standard sitemap-index.xml pointing to the existing sitemap, preserving both URLs and base-path handling. Production robots now advertises the index; review crawling remains blocked. No layout, media, release or indexing-eligibility changes.

Validation: Astro check zero diagnostics; review, production and retained-base build/tests pass. Both XML files parse with the standard sitemap namespace; index points to the canonical existing sitemap containing21public URLs.

Published and verified: runtime1647b6786db3ef2cd4bc801240fd2d5fd51b924b, manual Pages run50196237098 succeeded. Live index/child sitemap/robots all200; XML parses and all21listed canonical pages return200. Evidence /workspace/artifacts/ggw-sitemap-live-verification.json. Search Console must refetch/resubmit the existing entry; indexing itself is not certified.


## Trailer structured-data upload date correction
Owner supplied a YouTube description screenshot confirming the current official Gothic Gem Windows gameplay trailer publication date as December13,2026. Added uploadDate2026-12-13 to the existing VID-01 record; existing shared Layout already emits this field on all pages. Date-only ISO8601 preserves the confirmed date without inventing a time/timezone. Current video ID VG_yh284hEc, title, thumbnail, links, design, canonical rules and release state remain unchanged. Regression parses generated JSON-LD on every page to check the exact current trailer/date. This repairs missing required video metadata; it does not guarantee Google video indexing or resolve the separate Mosaics watch-page classification. Publication evidence follows verification.


### Trailer uploadDate — publication verified
Source0e72695766287e59b9d153f2cc14b13435dfcb74 merged through PR1 as34a9237d58635f94f65a602607b13ce98ccdf300. Validation50954776320 and owner-authorized manual production launch50954974848 succeeded. Live Chromium HTTPS200 checks on homepage, press and Candlelit Abbey confirm current official trailer VG_yh284hEc and uploadDate2026-12-13 in generated JSON-LD. Owner YouTube screenshot is the publication-date authority; no upload time/timezone guessed. Astro55files zero diagnostics; review and production tests24HTML/1154references/160media records pass, including current-video/date schema assertions on every generated page. No layout, artwork, canonical behavior, game release or email changes. Google Search Console revalidation/recrawl remains external and UNVERIFIED; owner may now Validate fix for Missing field uploadDate. The separate Mosaics non-watch-page report and YouTube Short Notices badge are not resolved or reclassified by this metadata change.

## Editorial press resources — January 1, 2027
Owner authorized prioritized editorial press expansion. The existing press route and Media component are retained; additions use src/data/press-content.json and the existing public-approved media manifest. scripts/build-press-kit.py builds the explicit57-asset allowlist, deterministic ZIP, public JSON/CSV indexes and generated page metadata. The original text fact sheet remains at its existing route; its content is shared with the ZIP and checked for byte equality. No private/source-library directory is scanned or packaged. Current supplied media bytes are retained; actual image/video dimensions independently decoded. SVG wordmarks are labelled by vector viewport.

The page corrects the Emerald/Candlelit mismatch, separates key art,logos,nine safe first-window chapel previews,sorting,restoration stages/free completed windows,Grand before/after,cosmetics,rituals and short video clips. It retains approved descriptions and accurately presents free/premium/offline details cross-checked against the current public Play listing. No press-page floating Play dock; all other page behavior retained.

Validation: review/production build/tests,Astro zero diagnostics,exact ZIP allowlist/hash/CRC and independent media decoding pass.57 cards tested at390/1440px with decoded previews,correct metadata/link targets,no overflow and zero scoped automated WCAG A/AA findings. Production publication and live download verification are recorded in the follow-up below.

Gaps are explicit in the media index and page: no withheld eight landscape composites,title-free Emerald press composition,paid Moonlit completed reveal or premium masters; no unapproved review trailer MP4. Current official YouTube link remains unchanged; fresh verification was blocked by environment403. Request cleared high-resolution originals,current-upload-matched trailer master,mode-labelled Peaceful capture and free Abbey assembly captures from Gaming Codex. Do not substitute the older whole-game MP4 or publish private-review v5 merely because it is newer. No game/studio/campaign/contact/sending/credential changes.

### Editorial kit production acceptance
Implementation b988f06803985083b108d2927f21b293adb532c9 is public via successful manual launch53191442178. Pages artifact18421872286 SHA256071247b17ad4a8ed3da7d3b0b41dd7af8d744356c72dad5f4f7f263fc783fc37. Press /press/,ZIP /press/gothic-gem-windows-press-kit.zip,JSON/CSV inventory /press/media-index.json and /press/media-index.csv all return200 anonymously. ZIP15,137,505bytes,SHA2569b3e593ca4b20006d0acbfa82b9422d521e8ece3c3f797f13b17924fd47d8ebc.62live HTTP checks,57exact source hash/MIME/size matches,archive CRC and all57member hashes pass. Live57card presentation at390/1440 passes decoded images,links,dimensions/formats,no overflow,no Play dock and scoped WCAG A/AA checks. No logins or Drive links are required. Remaining work is the cleared Gaming Codex media handoff described above; the current YouTube link is preserved and no MP4 download URL is invented. Website implementation/release is complete for the available approved media. No mail,campaign,game,studio,infrastructure or privacy behavior changed.

## Press landscape exclusion — owner acceptance follow-up
Owner approved the other press work and rejected the luminous cathedral landscape HOME-16 for its built-in dark middle. Source inspection confirms the fade is baked into the supplied background artwork. Excluded only from editorial distribution:page,generated indexes and ZIP now56assets. Existing source files,homepage background/art use and historical URLs preserved;no generated replacement or art modification. One1920×1080 Candlelit landscape remains;other media handoff gaps unchanged. Check/review/production/ZIP/source-hash/CRC/chapel regressions pass with the new exclusion assertion. Stack and runtime behavior unchanged. Production evidence appended after release.

Published/verified dd434a11d7df9e9b4426db2a72427d182b96ef41 via manual production53197534603. Artifact18424911058 SHA2560d4b84ad5cf2571dcf4137ab12bf40e31730fa61b03fdef59fa29bf3f8fb6c7e. Live card/index exclusion and390/1440 layout checks pass. ZIP14,946,770bytes,SHA25634b62834c582c6ce48f5eeefa5db980ead789c6264b168f9d185c5486dcb19e8,60entries/56approved media;CRC and all remaining member hashes verified. Existing press/index/archive URLs unchanged.

## Approved V5 trailer — publication preparation
Explicit owner approval January1,2027 supersedes the historical private-review/not-published status for the exact Gameplay trailer V5 MP4. Original approved bytes:10,896,268,SHA25635cec730e86af5c355b13d569181ff5c3fc2dfdba49a6d07dc2ab11e88e212ee. Verified MP4,H.264/AAC,1920×1080,30fps,39.000seconds;full video/audio decode passes. No media alteration or encoding. The trailer shows included Candlelit Abbey Grand footage in place of paid Moonlit reveals.

Separate public download is registered in the existing media manifest and press metadata. Top/trailer-section links show actual duration/size. Both public and ZIP media indexes,fact sheet and README contain its direct URL. V5 is not bundled into the ZIP;existing56assets remain unchanged. Current YouTube watch/embed preserved and explicitly distinguished from V5. Other source-media gaps and paid-art restrictions preserved. Website-only implementation;no YouTube upload/change,game/studio/campaign/contact/sending or provider changes. Production publication and live exact-byte/mobile acceptance follow the standard release workflow.

### V5 approval and publication complete
The owner's January1,2027 approval supersedes historical private-review/not-published status for V5. Source30d59a91c59e2ba3f1b7edba506bd3712935c7db,PR4,successful manual production53199360847. Pages artifact18424489385 SHA25646d7a2a8cae4999c9f2bf8fe04c7d85878c235ae57dcaf3a696996b772d24789. Live /press/ggw-cinematic-gameplay-trailer-1080p-v5.mp4 anonymously200,video/mp4,10,896,268bytes,Drive-identical SHA25635cec730e86af5c355b13d569181ff5c3fc2dfdba49a6d07dc2ab11e88e212ee. Source and downloaded public H.264/AAC fully decode;39.000s,1920×1080,30fps. Media bytes untouched.

Public JSON/CSV and fact sheet reference V5;ZIPREADME/indexes/fact sheet reference the direct MP4 while the56-asset ZIP intentionally omits its binary. ZIP14,947,738bytes,SHA2565cf24adc0a5fbb5561356bdf3b3e9e324870e13a35e9699994463b39862c9209. Live390/1440 checks:two correct/unobstructed trailer links,no overflow,no Play dock,zero scoped WCAG A/AA violations. YouTube watch/embed preserved,separately labelled,no identity claim and no YouTube changes. Other artwork limits retained;V5 distribution blocker resolved. No campaign,email,game,studio,provider or privacy change.

# Media integration

## December 2, 2026 — Integrated owner-composition review (0.3.0)

All six owner compositions are delivered and integrated in the owner-only review build: HOME-01, HOME-17, HOME-14, HOME-16, SOCIAL-01 and PRESS-01. Dimensions match the creative contract. Originals are unchanged; responsive derivatives, a single responsive hero picture, warm matching canvas and CSS fades provide the presentation. Mobile uses dedicated portrait art. Closing artwork has a contrast scrim; gemstone composition is contained without cropping. Social metadata and the press download use the supplied files in private review only.

New media and private manifests remain ignored under `.internal/`; no new unapproved media is committed to this public repository. Production builds exclude the private media route. GitHub Pages launch remains disabled. The existing review host is owner-only and noindex; final public approval is pending.

Remaining review items: the linked historical whole-game trailer predates current UI; GRAND-08 is an intentionally withheld historical reference. No additional owner compositions are missing. Some chapel environment derivatives are only 376×212, so large backgrounds have limited sharpness. Do not substitute invented artwork. Roadmap records version 2.52/build 85 while the media delivery identifies build 91; reconcile the game release record before launch. Public release, compatibility, final purchase recovery instructions and privacy sign-off remain UNVERIFIED. No game availability or pricing is invented.


`src/data/media-manifest.json` is the centralized contract. Each record has stable ID, aliases, page, section, type, filename, relative path, aspect ratio, target dimensions, status, source, alt text, approval and notes. Additional fields: responsive variants (`path`, `width`), optional external URL, poster and captions. Paths are relative to `public/`, without the deployment base. Never put a private source URL or token here.

`Media.astro` resolves aliases, renders approved images with responsive srcsets/dimensions/lazy loading or native video with controls/no preload, and reserves labeled development slots otherwise. Production hides unresolved slots. Priority hero loading is explicit. No source path means no broken image request. Aliases share one file and one approval; do not duplicate the trailer or restoration images for homepage aliases.

## Integrate delivery

1. Inspect the game Codex's manifest and approval scope. REVIEW does not mean public-approved.
2. Copy only specifically approved optimized derivatives into the appropriate `public/assets/` category. Preserve original art; do not import whole private directories or premium masters.
3. Resolve stable IDs/aliases; populate path, real dimensions, alt, provenance summary, approval and status. Keep detailed private provenance in Drive.
4. Generate smaller proportional variants, preferably WebP quality 88 or visually reviewed equivalent; include widths in `variants`. Never change controls/artwork or independently scale a comparison pair.
5. For comparisons, both records must be approved, have identical dimensions and pixel-aligned composition. The native range supports touch/mouse/keyboard; separate images are the static alternative. Dimension equality is a safety check, not proof of alignment.
6. To enable the look preview, add a small approved selection to `src/data/customization.json` as `{label, mediaId}` in `gemstones` and `frames`. Components need matched transparent square canvases and approved alignment. The layered preview activates automatically; no recoloring or full premium catalog.
7. Video records support a local MP4 path, approved poster and WebVTT captions. The official public trailer is linked externally now to avoid unapproved tracking embeds. The trailer component automatically switches to the native captioned player when VID-01 has an approved local path; otherwise it preserves the external watch link. Game/studio wordmarks and the favicon also resolve approved BRAND-01/06/07 records automatically.
8. Check the review media status route, production fallbacks, image crops, mobile layouts, links and bandwidth.

## Integrated sources

Previously published public studio derivatives: nine matched chapel showcase banners; Moonlit puzzle, Blooming map, selected Crimson/Obsidian/Astral/Emerald/Cascades windows, customization, window collection, Abbey and Moonlit restoration screenshots, and official celestial moon app icon. These are public promotional derivatives, not new extractions. Separate source masters remain outside the website.

## Outstanding

The handoff is complete and selected delivered files are integrated privately, as detailed below. The six final compositions remain owner-creative assignments. New assets require owner public selection before they enter the public source/production build. Existing approved public files are preserved as safe fallbacks; current captures supersede their display where available in review.

## 0.2.0 delivery integration — November 29, 2026

The game Codex handoff is now complete for its assigned media preparation: 156 records, 124 required IDs resolved, six owner-creative compositions deliberately absent. 125 selected current files were downloaded and SHA-256 verified against the delivery manifest. They include nine chapel capture sets, the three rituals, aligned Abbey/Moonlit before-and-after canvases, eight bounded customization components, brand vectors, licensed fonts, and eight silent MP4 captures with supplied posters/captions. Legacy trailer and historical center-panel material are not current-release UI evidence. Original source-environment files for owner compositions were not unnecessarily copied.

All newly delivered files are explicitly **ready for review, not selected for public redistribution**. Accordingly, they live only under ignored `.internal/media-delivery/`. Sanitized `.internal/review-media-manifest.json` supplies local overrides; `.internal/review-customization.json` supplies the bounded choices. These files and raw Drive provenance are not committed. The public manifest now distinguishes 86 delivered review slots, six owner compositions, one intentionally withheld historical reference, 21 existing approved images and the existing trailer link.

`src/data/media.ts` reads the private overrides only in review mode. A static build endpoint emits `/review-media/…` only in review mode; production generates no such files. Raw component authoring JSON is excluded even from the review endpoint; only normalized geometry feeds the bounded preview. Production checks explicitly fail if the directory is present. Do not copy review assets into `public/`: Astro copies that directory into production even when a page does not render an asset. A fresh clone without private delivery safely builds using the public manifest and honest placeholders.

The normalized review record uses the same fields as the public manifest, with `approval: pending-owner-public-selection` and a `review-media/` path. It must contain no Drive links or raw source paths. Optional `category`, `kind` and `gallery` fields curate the review gallery and correctly label restoration artwork versus screenshots. Aliases share file paths. Add approved selections deliberately to `public/assets/` and the public manifest only after owner selection; never copy the raw delivery JSON into public source.

### Alignment correction

The delivered preview JSON labels its bounds as gem then frame, but alpha inspection shows the actual tuples are **frame opening then solid gem**. For Abbey free, the first opening is approximately 288×264; the second solid gem is approximately 358×365. Flood-fill of the frame opening and alpha ≥64 inspection of the gem confirm the mapping (within antialias edge tolerance). Normalize the first tuple to frame opening and the second to gem bounds. Preserve each crop offset on its original 512px cell. `src/lib/preview-layout.ts` shares the documented fill-scale formula between initial HTML and the browser controller. All 16 bounded combinations were browser checked; do not center tight crops independently or stretch the original components.

### Resolution and presentation

720×1080 transparent restoration pairs preserve identical contain geometry; comparisons use matching responsive widths and a separate-image alternative. Short clips are 360px portrait and are not cinematic hero substitutes. Five 376px environment crops are unsuitable for wide desktop presentation: individual chapel heroes fall back to the existing large matched promotional showcase rather than upscaling them. Six owner compositions remain unchanged placeholders. The raw historical GRAND-08 reference is withheld. Additional current windows are curated in the gallery, with all supplied representative chapter windows available on the relevant chapel pages.

## December 2 public selection approved

120 selected records / 287 original and responsive files are promoted under public/assets/game with sanitized metadata. Public manifest has 134 approved records and three withheld/reference records. Retained font licenses are in public/licenses/game-fonts. Limited public customization data contains eight selected components, not the full premium catalog or raw authoring contract. Current selection requires no further owner media approval.

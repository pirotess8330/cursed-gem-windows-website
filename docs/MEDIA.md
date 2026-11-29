# Media integration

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

The dedicated game media handoff folder had no manifest or files in its checked homepage, branding, fonts or press subfolders at inspection. All newly requested captures and aligned comparison pairs remain pending. The six owner compositions are separate creative assignments. BRAND-02 remains awaiting final game delivery even though existing licensed fonts are integrated. See the manifest for exact per-ID status; `/media-status/` is the review inventory. Existing screenshots remain additive, not overwritten.

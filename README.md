# Cursed Gem Windows — official website

Owner approved design, selected promotional media distribution and conditional public launch December 2, 2026. Official website: https://cursedgemwindows.velvetandpixel.com/ . Android availability was confirmed by the owner and anonymous Google Play listing on December 7, 2026: https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedgemwindows . Current release update adds prominent official download badges and root-domain SEO. Older review milestones below are historical. See [final launch readiness](docs/LAUNCH_READINESS.md) for verified checks, media/policy blockers and deployment decisions.

## December 2, 2026 — Integrated owner-composition review (0.3.0)

All six owner compositions are delivered and integrated in the owner-only review build: HOME-01, HOME-17, HOME-14, HOME-16, SOCIAL-01 and PRESS-01. Dimensions match the creative contract. Originals are unchanged; responsive derivatives, a single responsive hero picture, warm matching canvas and CSS fades provide the presentation. Mobile uses dedicated portrait art. Closing artwork has a contrast scrim; gemstone composition is contained without cropping. Social metadata and the press download use the supplied files in private review only.

New media and private manifests remain ignored under `.internal/`; no new unapproved media is committed to this public repository. Production builds exclude the private media route. GitHub Pages launch remains disabled. The existing review host is owner-only and noindex; final public approval is pending.

Remaining review items: the linked historical whole-game trailer predates current UI; GRAND-08 is an intentionally withheld historical reference. No additional owner compositions are missing. Some chapel environment derivatives are only 376×212, so large backgrounds have limited sharpness. Do not substitute invented artwork. Roadmap records version 2.52/build 85 while the media delivery identifies build 91; reconcile the game release record before launch. Public release, compatibility, final purchase recovery instructions and privacy sign-off remain UNVERIFIED. No game availability or pricing is invented.


Standalone, static-first game website for Velvet & Pixel. **Review scaffold, not publicly launched.** Production launch requires explicit owner approval and six approved creative compositions. The private game and parent studio website are outside this repository's editing scope.

## Run

Node 24 and npm are required. Fonts and approved artwork are self-hosted; no API keys, backend or accounts.

```sh
npm ci --ignore-scripts
ASTRO_TELEMETRY_DISABLED=1 npm run dev
ASTRO_TELEMETRY_DISABLED=1 npm run check
ASTRO_TELEMETRY_DISABLED=1 npm run build
npm test
SITE_MODE=production ASTRO_TELEMETRY_DISABLED=1 npm run build
SITE_MODE=production npm test
```

Local review: `http://localhost:4321/cursed-gem-windows-website/`. `/media-status/` shows unresolved asset IDs in review mode. `SITE_MODE=production` hides internal media labels; it does **not** authorize deployment.

## Confirmed destinations

- Repository: https://github.com/pirotess8330/cursed-gem-windows-website
- Intended Pages URL, **not launched**: https://pirotess8330.github.io/cursed-gem-windows-website/
- Parent studio: https://pirotess8330.github.io/velvet-and-pixel/
- Contact: velvetandpixel@gmail.com

## Maintenance and handoff

- [Architecture and route map](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Media integration and outstanding inventory](docs/MEDIA.md)
- [Exact owner creative specifications](docs/CREATIVE_HANDOFF.md)
- [Content maintenance and verification](docs/CONTENT.md)
- [Validation and findings](docs/TESTING.md)
- [Deployment and launch checklist](docs/DEPLOYMENT.md)
- [Release roadmap](docs/RELEASE_ROADMAP.md)
- [Project handoff and portfolio summary](docs/PROJECT_HANDOFF.md)

There is no automatic deployment on push. Do not change `launch-approval.json` or run the launch workflow without explicit owner authorization. No game assets are synchronized automatically. Only previously published, approved promotional derivatives have been reused; new game media must be approved individually.

## Current media review (0.2.0)

The completed game media handoff is integrated locally through ignored `.internal/` overrides. New files are still marked pending owner public selection, so this repository intentionally does not contain them. A fresh clone shows the safe approved-media scaffold; the owner's current workspace includes the full current media review. See [the integration notes](docs/MEDIA.md) for the private overlay contract, normalization and production exclusion. Production publication remains unapproved.

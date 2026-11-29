# Cursed Gem Windows — official website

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

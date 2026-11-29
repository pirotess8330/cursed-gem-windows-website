# Website scope and maintenance

Work only on this standalone game website. Do not modify the private game or parent studio site. Never synchronize private source assets automatically. Use only individually approved public media; keep private provenance out of this repository. Do not generate replacement artwork.

Keep production launch approval false until the owner explicitly authorizes publication. Ordinary source pushes must never deploy Pages. The game is pre-release until the owner confirms otherwise. No invented prices, ratings, release dates, availability, news or testimonials.

At each milestone update docs/RELEASE_ROADMAP.md and docs/PROJECT_HANDOFF.md with stack, actual status, test evidence, limitations, release provenance and portfolio summary. Keep website-specific Drive records current without overwriting game development documents. Read current VP standards through the authorized Drive connection; do not publish private document links here.

Run `ASTRO_TELEMETRY_DISABLED=1 npm run check`, review build/test and production build/test. Re-run responsive/browser checks when layout or interactions change. All paths must support the confirmed project base and a future root custom domain.

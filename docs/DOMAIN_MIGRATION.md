# Gothic Gem Windows domain migration — December 9, 2026

Approved target: https://gothicgemwindows.velvetandpixel.com/
Current working origin: https://cursedgemwindows.velvetandpixel.com/
Status: new hostname DNS absent; target is not yet live.

1. Cloudflare DNS: CNAME `gothicgemwindows` to `pirotess8330.github.io`, DNS only, TTL Auto. Preserve existing records.
2. After DNS resolves, change this repository's GitHub Pages custom domain to `gothicgemwindows.velvetandpixel.com`. Wait for certificate issuance and enable Enforce HTTPS.
3. Dispatch launch.yml with owner_approved=true and production_origin=https://gothicgemwindows.velvetandpixel.com. The origin input permits an explicitly chosen legacy-origin interim rebrand deployment.
4. Verify all sitemap routes, canonical URLs, press/fact-sheet.txt, wordmark download, assets, Play links and HTTPS before updating central active links.
5. In the central VP repository, update active registry/marketing website and press URLs, set migration complete, and enable GAME_SITE_REDIRECT_ENABLED=true in the existing marketing Worker configuration. Deploy that Worker. Then proxy the OLD hostname DNS through Cloudflare, leaving its GitHub IP targets unchanged. Its dedicated route returns HTTP 301 to the fixed new hostname with the original path/query. New hostname stays DNS only for GitHub Pages certificate validation.
6. Test old custom-domain and GitHub project URLs at root and nested paths. GitHub Pages only supports one custom domain; the separate Cloudflare old-host redirect supplies compatibility after the Pages change. A brief old-domain interruption is possible between changing Pages and activating the redirect.
7. Search Console: verify the velvetandpixel.com Domain property (or both URL-prefix properties), submit the new /sitemap.xml, inspect the homepage and key routes, and use Change of Address if offered for the verified old property. Keep permanent redirects indefinitely and retain the old property for monitoring. Search Console changes have not been executed by this assignment.

## Artwork contract

Stable media IDs and historical public paths remain unchanged. New wordmark is game-wordmark-v2.svg; exact existing typography, only approved name changed. Interim social art is title-free HOME-01. Marketing must supply renamed cinematic banner (existing source 1672×941), social composition (1200×630) and press key art (2400×1350), using approved artwork. Publish these under versioned filenames and keep previous bytes accessible. Historical gameplay captures/trailer may show the former title; disclosures identify that accurately.

Google Play remains https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedgemwindows. No application ID, price or release claim changed.


## December 9 — new Gothic domain activated

Owner added DNS and changed GitHub Pages custom domain to gothicgemwindows.velvetandpixel.com. Certificate approved; direct HTTPS200 verified. New-origin launch48245506501 succeeded from website sourcebec28f2. Canonical origin is now https://gothicgemwindows.velvetandpixel.com/ with existing routes and unchanged Play package. Old GitHub project redirects and old custom hostname require verification after DNS/cache rollout.

Central VP Worker redirect is enabled in prepared configuration: old hostname forwards301 to fixed new origin, preserving path/query. Its old-host DNS records must be proxied through Cloudflare; new-host DNS must remain DNS only. GitHub Enforce HTTPS was false at activation and needs the owner checkbox. These are settings completion items, not missing artwork or game-release gates. Marketing renamed cinematic banner/social/press key art remains pending; historical public image bytes/URLs are retained. No app/package, pricing, email sending or other game identity changes. Submit new /sitemap.xml in Search Console after migration; submission has not been executed here.

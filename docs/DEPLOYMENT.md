# Deployment and launch checklist

## Verified public website release — December 2, 2026

Live: https://pirotess8330.github.io/cursed-gem-windows-website/ . Production workflow 46816472884 succeeded from source 5253b4fc1ba77b1c77b487df9435eb74b4310242 (website 0.3.1). GitHub Pages artifact 15573354607, 61,884,242 bytes, SHA-256 e5f19f23737f7d49ce1f621cff0d8669a06c2652b3806a9e167cfff367457d91. Owner approval, selected-media redistribution, policy verification and Pages configuration gates are resolved.

Live verification: HTTP200 for all 21 sitemap content routes and 298 media/script references; production sitemap/robots/social metadata correct; 32 public-browser route/viewport checks and interactive regression suite pass with no overflow, broken images, axe violations or browser errors. No private review assets/placeholders/source references exposed. The linked corrected game policy returned HTTP200. Android game remains in Google Play review, so no download CTA or published-game claim is present. Parent studio cross-links/portfolio are being published under existing owner authorization. Actual game-store availability and field Core Web Vitals remain separate future checks. Prior blocker/preparation entries below are historical.


**Owner authorized conditional public launch December 2, 2026. Policy and Pages-permission/setup gates remain open; no Pages deployment has been performed.**

Confirmed project repository: `pirotess8330/cursed-gem-windows-website`. Confirmed eventual project base: `/cursed-gem-windows-website/`. The default Astro site origin is `https://pirotess8330.github.io`. All navigation/media paths use the base helper. Parent studio is a separate external link.

Validation runs on main pushes and pull requests with concurrency cancellation, npm cache, read-only permissions and an eight-minute timeout. It builds/checks both review and production modes without deploying or uploading routine artifacts.

The `Owner-approved production launch` workflow is manual only. It requires a true owner input, main branch, committed `launch-approval.json` approval, all six owner creative media approved, all checks in `launch-readiness.json`, explicit authorization in both approval records, and the `github-pages` environment. It cannot deploy on an ordinary push. Keep approval false until the owner reviews the final site. Configure environment required reviewers if available for this repository/account.

## Owner launch checklist

- [ ] Approve six owner compositions and other public media; resolve launch-critical media gaps.
- [ ] Confirm current game scope, free access, store status and purchase recovery against actual release.
- [ ] Review game privacy policy with the final release integrations.
- [ ] Verify trailer is current; deliver poster, captions and optimized local file if desired.
- [ ] Review desktop/mobile screenshots and final accessibility/performance findings with real media.
- [ ] Approve public website launch explicitly; record approval and commit it deliberately.
- [ ] In repository Settings → Pages, choose **GitHub Actions** as source.
- [ ] Configure protected `github-pages` environment / allowed main branch where supported.
- [ ] Set the six media records to public-approved with real paths; run local checks and production build.
- [ ] Run the manual launch workflow with owner approval checked.
- [ ] Verify the successful deployment URL, HTTP status, assets, sitemap, robots and key routes before claiming live.
- [ ] Submit the final sitemap in the verified Search Console property and request indexing.

## Custom domain migration

Set `SITE_URL` to the HTTPS domain origin and `BASE_PATH=/` in build configuration, add the owner's approved domain in Pages and DNS, add a CNAME only after approval, rebuild metadata/sitemap, and validate all links. Do not reuse the project base under a root custom domain. No DNS or repository settings were changed in this implementation.

December 2 audit: visual design accepted, publication not authorized. Pages has_pages=false; Actions permissions UNVERIFIED (integration HTTP 403). See LAUNCH_READINESS.md for media promotion, policy and final artifact gates. GitHub project robots is not domain-root robots; submit the sitemap directly after launch.

Latest authorization: selected production media is integrated and tested. Pages setup POST returned integration HTTP 403. Owner must select GitHub Actions in repository Pages settings or grant suitable access; game policy owner must reconcile the linked policy with current optional accounts. No repeat visual/media approval is required. See LAUNCH_READINESS.md.

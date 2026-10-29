# PUBLISH-READINESS - NAV DRIVER (glass-nav-driver)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3-ish demo.

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 12 tests, 12 pass.
- `node --check` on nav-utils.js, sw.js and scripts: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-nav-driver, private); AGENTS.md and source-of-truth.htm are untracked
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `STORE-LISTING` draft, ten locale files, PWA manifest and service worker
- Destination search (OpenStreetMap Nominatim), routing (OSRM public server), turn arrow, speed, ETA, remaining distance, spoken turns (speech synthesis), night mode, speed-limit warning, metric or imperial, onboarding screen and 'Try the Demo First' before login, phone demo

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only), Stripe product and price, checkout endpoint
- Offline routing (not planned for V1)
- Hardware test, including Neural Band gestures
- A routing service with terms that allow production use (see flags)
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- The privacy summary says location 'is used locally'. Destination searches go to nominatim.openstreetmap.org and route requests, with start and end coordinates, go to router.project-osrm.org. The summary names both services, so it is accurate, but the page also loads Google Analytics 4 without consent. Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next').
- router.project-osrm.org is the OSRM project's public demo server. Check its usage policy before relying on it for a listed product; it is not a guaranteed production service.
- Price disagrees across files: the in-app button reads 'Subscribe - $4.99/mo' and PRD.md says $4.99, while the other Glass apps use $0.99. The listing only says 'low-cost monthly'. Decide one price before any copy states it.
- 'Not a substitute for posted road signs' is in the listing; keep it. Driving use on a worn display is a safety and local-law question for a human (this is not legal advice).
- GLASS-MARKET-2026-10.md: non-display glasses get degraded audio-only turns; the display route is the one that fits.

## Single next human step
Decide the price and the routing service, then test the HUD on the Ray-Ban Display as a passenger or on foot.

# glass-nav-driver

## One-Liner
Turn-by-turn driving directions HUD for Meta Ray-Ban Display

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- HTML/CSS/JS (600x600 HUD viewport)
- Supabase auth (email + Google SSO)
- Stripe payments ($4.99/mo)
- OpenStreetMap Nominatim (geocoding, free)
- OSRM (routing, free)
- SpeechSynthesis API (voice announcements)
- Geolocation API + DeviceOrientationEvent
- PWA with offline caching
- i18n: 10 locales (en, es, fr, de, ja, ko, zh, pt, it, ar)

## Deploy Targets
- Meta Ray-Ban Display (web app via URL)
- aeternusvita.io/wearables/glass-nav-driver (demo/marketing page)

## Price
4.99/mo

## ROI Score
9/10

## Status
V3 COMPLETE — Ready for deploy

## Files
- index.html — Main nav HUD app (auth, routing, HUD, paywall, i18n, PWA)
- marketing.html — Landing page for conversion
- privacy-policy.html — GDPR-compliant privacy policy
- terms.html — Terms of service
- manifest.json — PWA manifest
- sw.js — Service worker with offline caching
- locales/*.json — 10 locale files
- AGENT-LOCK.md — Build lock

## Notes
- Platform is gated developer preview (May 2026)
- Can test with 100 users now
- Open store expected later 2026
- First movers advantage — almost no competition
- 600x600px viewport constraint
- All free APIs — no Google Maps dependency
- Supabase/Stripe keys need to be set before deploy

## V3+ (agent)
- Added nav-utils.js (formatEta/formatSpeed/routeProgressPct/haversine, 5/5 tests) wired into the inline engine; generated PWA icons + og-image.

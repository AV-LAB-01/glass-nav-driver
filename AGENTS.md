# AGENTS.md — glass-nav-driver ("NAV DRIVER")

## 1. What it is
Turn-by-turn driving/walking navigation HUD for smart glasses (Meta Ray-Ban Display
600x600 web-app surface). Destination search via OpenStreetMap Nominatim, routing via
OSRM (both free, keyless), glanceable text/arrow HUD with compass heading, next-turn
arrow + distance, ETA, progress bar, speech announcements, night mode, 10 locales,
5-free-routes paywall ($4.99/mo, Stripe placeholder), Supabase auth with fakeLogin
fallback. General guidance, not certified navigation advice. Vanilla HTML/CSS/JS PWA,
no npm deps, no build step to run.

## 2. Stack and layout
- Stack: vanilla JS PWA, zero dependencies, node:test. No map tiles by design
  (600x600 battery budget).
- `index.html` — real app: onboarding (added 2026-10-21) → sign-in (Supabase,
  fakeLogin fallback without keys) → destination search → turn-by-turn HUD → paywall
  → settings (units, speed warning, night mode, language).
- `demo.html` — phone-browser HUD demo: canned simulated route, no network calls,
  on-screen voice/gesture/temple-tap/camera stand-ins (camera optional, graceful
  HTTP fallback).
- `nav-utils.js` — pure navigation math (ETA/speed formatting, route progress,
  haversine), unit-tested.
- `tests/`, `scripts/build.mjs`, `scripts/serve.mjs`, `locales/`, `store-art/`,
  `manifest.json` + `sw.js` (PWA), `dist/` (gitignored output), `v101/`/`v201/`/
  `v301/` Unreal stubs (untouched). Docs: `PRD.md`, `SOUL.md`, `ISSUES.md`.

## 3. Run, build, test
Verified on this machine:
- `npm test` — `node --test tests/**/*.test.js`, **12/12 pass** (verified 2026-10-28).
- `npm run build` — static copy to `dist/`, non-destructive (verified 2026-10-28).
- `npm run serve` — serves `dist/` on 0.0.0.0:8080 (`PORT` env override); in
  package.json, not re-run this pass (unverified this pass, previously documented).
- Phone demo (same LAN): `http://<PC-LAN-IP>:8080/demo.html` — tap "Start Demo Route".

## 4. Current state
- Works: onboarding-before-paywall flow (2026-10-21 fix), search → route → HUD
  structure, simulated demo route, voice/gesture stand-ins, i18n, PWA shell, 12
  node tests including arrival/remaining-distance fixes, GPS watcher cleanup,
  compass permission handling.
- Live paths untested in-browser: real Nominatim/OSRM calls (need network),
  SpeechSynthesis, real GPS/DeviceOrientation. Remaining distance to next turn is
  straight-line GPS only (no route projection) — recorded in status JSON.
- Placeholder/stub: Supabase auth (fakeLogin works), Stripe checkout (keys are
  `YOUR_*`); no backend endpoint exists.
- Git: yes — branch `main`, origin `git@github.com:AV-LAB-01/glass-nav-driver.git`,
  clean except untracked `source-of-truth.htm`.

## 5. Next 3 steps
1. Serve `dist/` and run `demo.html` + `index.html` onboarding → demo route on a
   real phone browser/static-browser check (verified so far only in a Node VM with
   a simulated DOM).
2. Add a route-projection helper to `nav-utils.js` so "distance to next turn"
   follows the polyline instead of straight-line GPS, with a node:test case
   (smallest real accuracy improvement).
3. Align listing assets with the lead-app (`glass-teleprompter`) Pages/GlassApps
   packet — verify `listing.html` + `mrbd-web-app-capable` parity before any
   publishing consideration.

## 6. Human-only
- Real Supabase keys + Google SSO redirect URLs; Stripe product/price/checkout
  endpoint for the $4.99/mo subscription.
- Meta Wearables Device Access Toolkit preview application.
- Ray-Ban Display device testing (incl. Neural Band gesture testing); deploy to
  aeternusvita.io/wearables/glass-nav-driver/; store submission; publishing.

## 7. Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`; hub
rules live in `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`. No publishing,
store submit, payments or account creation without a human yes. Secrets never
staged or committed. Log changes in `BUILD_LOG.md` / `JOURNAL.md`.

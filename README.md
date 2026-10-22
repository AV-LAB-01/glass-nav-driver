# NAV DRIVER — glass-nav-driver

Turn-by-turn driving/walking navigation HUD for smart glasses (built against the Meta
Ray-Ban Display's 600x600 web-app surface). Vanilla HTML/CSS/JS, no build step, no
npm dependencies. Full product scope is in [PRD.md](PRD.md).

## What it is
- `index.html` — the real app: onboarding → sign-in (Supabase, with a no-key
  `fakeLogin` fallback) → destination search (Nominatim) → turn-by-turn HUD (OSRM) →
  5-free-routes paywall (Stripe Checkout, placeholder keys) → settings (10 locales,
  units, speed warning, night mode).
- `demo.html` — a **phone-browser demo** of the HUD, for testing without glasses
  hardware. Runs a canned simulated route (no network calls) and exposes on-screen
  stand-ins for voice, gesture, temple-tap, and an optional camera pass-through
  preview. Linked from `index.html`'s onboarding screen and promo bar.
- `nav-utils.js` — the pure navigation math (ETA/speed formatting, route progress,
  haversine distance), used by both pages and unit-tested.

## Run it

```bash
npm test          # node's built-in test runner — tests/nav-utils.test.js
npm run build      # copies the static app into dist/
npm run serve       # serves dist/ on 0.0.0.0:8080 (set PORT to override)
```

Then, with your PC and phone on the same LAN/Wi-Fi:

1. Find your PC's LAN IP (Windows: `ipconfig`, look for the IPv4 address).
2. On your phone's browser, open `http://<PC-LAN-IP>:8080/demo.html`.
3. Tap **Start Demo Route** and try the Voice / Gesture / Temple-tap / Camera buttons.

No HTTPS is required for the demo — it runs entirely on simulated local data. The
optional camera pass-through button needs HTTPS or `localhost` per browser security
rules; over plain LAN HTTP it falls back to a placeholder with an explanatory message
instead of failing silently.

## Build output
`npm run build` writes a deployable static copy to `dist/` — `index.html`,
`demo.html`, `nav-utils.js`, `manifest.json`, `sw.js`, `locales/`, icons, and the
legal/marketing pages. It excludes internal docs (`*.md`), `tests/`, `scripts/`,
`node_modules`, the Unreal stub folders (`v101*`/`v201*`/`v301*`), and
`package.json`/`CREDENTIALS.md`. Nothing in `dist/` is published anywhere by this
repo — deploying it is a separate, human-only step.

## Known limitations
- Supabase and Stripe keys in `index.html` are placeholders (`YOUR_SUPABASE_URL`
  etc.) — real auth/payments need a human to create those accounts and swap the
  keys in; agents don't create accounts or enter payment details (see
  `D:\HUB-SAFEGUARD.md`).
- No offline routing — OSRM/Nominatim calls need network access; `demo.html`
  sidesteps this with canned data precisely because real glasses hardware and a
  live network aren't available for agent testing.
- No map rendering, multi-stop trips, lane guidance, or traffic-aware rerouting
  (see Non-goals in PRD.md).
- Never tested on actual Meta Ray-Ban Display hardware — see ISSUES.md.
- This is general route-guidance software, not certified traffic/legal navigation
  advice — always follow posted signs and road rules.

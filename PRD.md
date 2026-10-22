# PRD — glass-nav-driver ("NAV DRIVER")

Written round 1 (2026-10-21) from existing SOUL.md/BRAND.md/code — not a new concept.

## Problem
Drivers and walkers using smart glasses (Meta Ray-Ban Display) want turn-by-turn
directions without pulling out a phone. Existing phone nav apps aren't designed for a
600x600 glanceable HUD and drain attention/battery with heavy UI.

## Users
- Meta Ray-Ban Display owners who drive or walk regularly and want hands-free,
  phone-free directions.
- Secondary: anyone evaluating the app via phone browser before owning the hardware
  (reviewers, early testers, the dev).

## Core features (MVP / V1 scope already built)
1. Destination search (OpenStreetMap Nominatim geocoding — free, no API key).
2. Route calculation + turn-by-turn steps (OSRM — free, no API key).
3. HUD: compass heading, speed, next-turn arrow + text + distance, ETA, distance
   remaining, route progress bar.
4. Voice announcements for turns (SpeechSynthesis API), toggleable.
5. Night mode (red-shifted palette for dark driving).
6. Settings: language (10 locales), units (metric/imperial), speed limit + overspeed
   warning, subscribe/logout.
7. Free tier: 5 free routes tracked in localStorage, then paywall.
8. Subscription paywall ($4.99/mo via Stripe Checkout — keys are placeholders).
9. Auth via Supabase (email/password + Google SSO), with a `fakeLogin` fallback when
   Supabase isn't configured (lets the app run without live keys).
10. PWA: manifest, service worker (offline caching), installable icons.
11. Onboarding screen (added this round): shows the HUD preview and a 3-step "how it
    works" before any sign-in or paywall screen, with a "Try the Demo First" escape
    hatch that needs no account.

## Non-goals (V1/V2)
- No turn-by-turn map rendering (text/arrow HUD only — screen is 600x600, map tiles
  are out of scope and too heavy for the glasses GPU/battery budget).
- No offline routing (OSRM call requires network; no local routing engine).
- No multi-stop trip planning, no lane guidance, no traffic-aware rerouting.
- No native glasses app — this is a web app loaded by URL on the Meta Ray-Ban
  Display browser (per Meta's current developer preview model).
- No real payment processing in this repo — Stripe/Supabase keys stay placeholders
  until a human wires up real accounts (HUB SAFEGUARD: agents never create accounts
  or enter payment details).

## Why a phone-browser demo exists
Glasses hardware isn't available to agents for testing. `demo.html` renders the same
HUD at phone scale with simulated GPS/voice/turn data so the UX can be judged and
screenshotted without hardware or live network calls.

## Lifecycle stage
V3 per SOUL.md (feature-complete pending real Supabase/Stripe keys + device test +
store listing — all human-only steps per HUB-VRXR rules).

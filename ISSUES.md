# glass-nav-driver — ISSUES

## Open
- [ ] Set Supabase URL + anon key in index.html
- [ ] Set Stripe publishable key in index.html
- [ ] Create Stripe product + price for $4.99/mo subscription
- [ ] Create backend endpoint for Stripe Checkout session creation
- [x] Generate icon-192.png and icon-512.png for PWA
- [x] Generate og-image.png for social sharing
- [ ] Deploy to aeternusvita.io/wearables/glass-nav-driver/
- [ ] Test on actual Meta Ray-Ban Display hardware
- [ ] Add Google SSO redirect URL to Supabase dashboard
- [ ] Apply for Meta Wearables Device Access Toolkit developer preview
- [ ] Test Neural Band gesture inputs
- [ ] (human) Confirm the new onboarding screen's "see the value first" framing
      actually reads well on real glasses hardware (only verified on phone demo /
      desktop browser this round) — see note below on the paywall-first flow fix.
- [ ] Write a dedicated test module if the demo.html route-simulation logic grows
      past the current inline script (currently small enough to not warrant its
      own module).

## Resolved
- [x] V3 full build — auth, routing, HUD, paywall, i18n, PWA, legal, marketing (2026-05-22)
- [x] 600x600 HUD layout design
- [x] Marketing page
- [x] i18n support (10 locales)
- [x] Onboarding-before-paywall fix (2026-10-21): `index.html` previously opened
      straight on the login screen with no onboarding — against the HUB-VRXR
      AGENTS.md rule that sign-up/paywall must be the *last* step of first-run UX.
      Added `#onboardScreen` (HUD preview + 3-step "how it works") as the new
      default active screen, with "Get Started" (→ login) and "Try the Demo First"
      (→ demo.html, no login needed) buttons.
- [x] Added `demo.html` — phone-browser HUD demo with simulated route, voice/
      gesture/temple-tap/camera stand-ins, works over plain HTTP on a LAN.
- [x] Added `package.json` (no dependencies), `scripts/build.mjs`, `scripts/serve.mjs`.
- [x] Added PRD.md, README.md, STORE-LISTING.md, PROMO-ASSETS.md.

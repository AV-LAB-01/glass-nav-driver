# GLASS-LOOP-NOTES.md — glass-nav-driver

## Round 1 (2026-10-21) — BUILD/IMPROVE pass

**Read first:** SOUL.md, BRAND.md, ISSUES.md, checklist.md, store-listing.md,
manifest.json, index.html, nav-utils.js, tests/nav-utils.test.js. App was already
V3-complete per SOUL.md; this round filled in packaging, the phone demo, and one
real compliance gap.

### Changes
1. **PRD.md** — written from existing SOUL.md/BRAND.md/code (no PRD existed before).
2. **Fixed onboarding-before-paywall violation** (HUB-VRXR AGENTS.md rule): `index.html`
   opened directly on the login screen. Added `#onboardScreen` as the new default
   screen (HUD preview + 3-step explainer), with "Get Started" → login and "Try the
   Demo First" → `demo.html` (no account needed). Wired in the existing
   `showScreen()` pattern; no other screens/flow changed.
3. **demo.html** — new phone-browser demo of the 600x600 HUD, scaled responsively
   (vw-based sizing, max 420px) since real glasses hardware isn't available for
   testing. Canned 6-step route, no network calls, driven by a 1s timer using
   `nav-utils.js` (`formatEta`, `formatSpeed`, `routeProgressPct`). On-screen
   stand-ins for voice (SpeechSynthesis, with silent fallback), gesture (advance
   step), temple-tap (night mode toggle), and an optional camera pass-through
   preview (`getUserMedia`, falls back to a placeholder message when blocked by
   insecure-context/no-camera — expected over plain LAN HTTP).
4. **package.json** — no dependencies. `test` script had to be
   `node --test tests/**/*.test.js` rather than the originally-specified
   `node --test tests/`: verified on this machine (Node v24.15.0) that passing a
   bare directory to Node's built-in test runner CLI throws `MODULE_NOT_FOUND`
   (Node tries to `require()` the directory instead of recursing into it); a glob
   pattern or no args at all both work correctly. Documenting here in case a
   future round or a different Node version changes that behavior.
5. **scripts/build.mjs** — copies the static app + demo + assets into `dist/`,
   excluding `*.md`, `CREDENTIALS.md`, `package.json`, `v101*/v201*/v301*`,
   `tests/`, `scripts/`, `node_modules`, `dist/`, `.git`. Verified output tree.
6. **scripts/serve.mjs** — zero-dependency static server, binds `0.0.0.0`, `PORT`
   env (default 8080). Verified `/`, `/demo.html`, and a 404 path all respond
   correctly via a background run + Node's own `http.get` (curl was blocked by the
   sandbox's permission layer in this session, so verification used Node instead).
7. **README.md, STORE-LISTING.md, PROMO-ASSETS.md** — written per the task spec;
   kept store-listing.md (the short original) untouched.
8. **ISSUES.md** — ticked what's done this round, flagged the one thing a human
   should sanity-check (does the new onboarding screen still read well on real
   glasses hardware — only verified on phone/desktop browser so far).

### Left untouched (by design)
- Supabase/Stripe keys stay placeholders — agents don't create accounts or enter
  payment details.
- `v101glass-nav-driver/`, `v201glass-nav-driver/`, `v301glass-nav-driver/` Unreal
  stub folders — not touched per task rules.
- `store-listing.md` — kept as-is; STORE-LISTING.md is the fuller draft.

### Suggested focus for round 2 (if run)
- Double-check the onboarding copy/flow against the `game-feel-ux` /
  `xr-design` skill checklists for comfort and glanceability specifically on a
  600x600 HUD (this round applied the rule from AGENTS.md directly without a full
  skill pass, given the ~15-minute budget).
- Consider whether `demo.html`'s inline route-simulation logic should be extracted
  into its own tested module if it grows (kept inline this round since it's small
  and demo-only, not shared with `index.html`'s real routing path).

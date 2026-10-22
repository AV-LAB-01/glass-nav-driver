# STORE-LISTING.md — NAV DRIVER (DRAFT — not published)

Fuller draft of the listing; `store-listing.md` stays as the short original. Nothing
here is submitted to any store by this repo — listing is a human-only step.

## App name
NAV DRIVER

## Subtitle
Turn-by-turn directions, right in your glasses

## Short description (80 characters max)
Glanceable turn-by-turn directions, speed and ETA — no phone in hand. (77 chars)

## Full description
NAV DRIVER puts route guidance, speed, ETA and the next turn directly in your
glasses, so you can keep your phone away while driving or walking. The layout is
built for a small, glanceable display: high-contrast text, a large turn arrow, and
a short status line rather than a full map.

Search for a destination, get a route, and follow the HUD — voice announcements
read out each turn so you rarely need to look. Night mode switches to a dimmer,
red-shifted palette for driving after dark. Settings cover ten languages, metric
or imperial units, and an overspeed warning you set yourself.

Five routes are free to try. A low-cost monthly subscription unlocks unlimited
routes afterwards.

NAV DRIVER gives general route guidance only — it is not a substitute for posted
road signs, local traffic law, or your own judgement while driving.

## Keywords
smart glasses navigation, heads-up display, turn-by-turn directions, driving HUD,
walking directions, Meta Ray-Ban Display, hands-free navigation, glanceable HUD,
voice-guided directions, wearable navigation

## Category
Maps & Navigation

## Screenshot captions (5)
1. Search a destination straight from the HUD
2. Turn-by-turn arrow guidance, built to glance at
3. Live speed, ETA and distance remaining
4. Night mode for low-glare driving after dark
5. Ten languages, metric or imperial, your call

## Privacy / data-use summary
- Destination searches are sent to OpenStreetMap's Nominatim service and route
  requests to OSRM, both free public routing services — no proprietary map vendor.
- Account email/password (or Google sign-in) is handled by Supabase; NAV DRIVER
  does not store payment card details itself — subscriptions run through Stripe
  Checkout.
- Location is used locally on-device to drive the HUD and is not sold to third
  parties.
- Camera access (in the phone demo build) is optional, used only for an on-screen
  pass-through preview, and is never recorded or uploaded.
- Full policy: `privacy-policy.html` / `terms.html` in this folder.

## Support notes
- Known limitation: requires a network connection for route search (no offline
  routing yet).
- Known limitation: not yet verified on physical Meta Ray-Ban Display hardware —
  built and demoed against the published 600x600 HUD spec.
- Contact/support channel: to be set by a human before listing (placeholder only).

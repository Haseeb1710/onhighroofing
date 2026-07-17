# On High Roofing — Website Design

**Date:** 2026-07-17
**Status:** Built autonomously (user not available for interactive review); decisions documented here for review.

## Goal

Replace On High Roofing's "Launching Soon" placeholder (onhighroofing.net) with a
premium single-page marketing site, themed after https://www.for-living.it/work/vogue-villa
(dark editorial luxury), adapted to a family-run roofing contractor in Helena, MT.

## Business facts (sourced from Facebook page + web search)

- Name: On High Roofing (Facebook: "On High Roofing services")
- Category: Roofing contractor, family-based, 30+ years in the business
- Address: 105 Gertrude Ave, Helena, MT 59714
- Phone: (406) 570-8781
- Facebook: https://www.facebook.com/onhighroofing/
- Website: onhighroofing.net (placeholder today)
- Offers free estimates ("Schedule your free estimate!" — FB post)

## Reference-site design language (inspected live with a browser)

- Stack: Webflow + GSAP 3.15 + ScrollTrigger + Lenis smooth scroll + Swiper + Lottie
- Typography: PP Fragment (uppercase display serif, ~81px h1) + Instrument Sans body (18px)
  + Adobe Handwriting "Ernie" script accents
- Palette: deep green-black `#080e00`, forest green `#313729`, beige `#f2e8d4`,
  linen `#ccbeb5`, terracotta orange `#d37955`, white
- Signature moves: dark preloader curtain, sticky dark pill navbar, full-bleed hero
  image under a giant serif headline, alternating dark/beige sections, horizontal
  project gallery, numbered "complexity" section on forest green, script signatures,
  giant watermark logotype in the footer, slide-from-right / fade ScrollTrigger reveals.

## Decisions (made autonomously — flagged for user review)

1. **Deliverable:** static single-page site in `e:\onhighroofing\` (index.html +
   css/js/assets), no build step. Easy to hand to GoDaddy/any host.
2. **Fonts (free stand-ins for the commercial ones):** Fraunces (for PP Fragment),
   Instrument Sans (same as reference), Caveat (for the handwriting accents) — all
   via Google Fonts.
3. **Palette kept verbatim** from the reference — the terracotta/forest/beige set
   reads naturally as "roofing + Montana".
4. **Libraries via CDN:** GSAP 3 + ScrollTrigger + Lenis, mirroring the reference stack.
5. **Imagery:** downloaded free stock photos (verified visually), stored locally in
   `assets/` so the site is self-contained. To be replaced with the client's real
   project photos later.
6. **Copy:** written from the business facts above; hero echoes the reference's
   "poetry of design / engineering of craft" cadence.

## Page structure

1. Preloader — deep-green curtain, logo reveal, lifts away
2. Sticky pill navbar — logo, anchors (Services, Work, Process, About, Contact CTA)
3. Hero — full-bleed roof photo, script accent "Helena, Montana", giant uppercase
   serif headline, sub-line, "Get a free estimate" CTA; parallax + staggered line reveals
4. Marquee strip — "FREE ESTIMATES • FAMILY OWNED • 30+ YEARS ..." infinite scroll
5. Values (beige) — "Built on Montana values": 3 cards + inline SVG Montana map with
   Helena marker (mirrors the reference's Italy map)
6. Services (dark) — numbered hover rows with floating image preview:
   Roof Replacement / Asphalt Shingles / Metal Roofing / Repairs & Storm Damage /
   Gutters & Downspouts / Inspections & Free Estimates
7. Work — horizontally-scrolling pinned gallery (ScrollTrigger) of project imagery
8. Process (forest green) — "We handle all the complexity": 4 numbered steps
9. About — "From Helena, family-built" story + script signature
10. Big CTA — linen display text on black + phone number + estimate button
11. Footer — contact details, hours, Facebook link, giant "ON HIGH" watermark

## Animation system

- Lenis smooth scroll; GSAP ScrollTrigger for reveals (masked line splits, clip-path
  image reveals, slide-from-right, parallax); pinned horizontal work gallery;
  custom cursor dot (fine pointers only); infinite marquee.
- `prefers-reduced-motion` disables all of the above gracefully.

## Error handling / robustness

- All animation code behind feature checks; site fully readable with JS disabled
  (no content hidden by default CSS — reveals only add motion, initial states set via JS).
- Local images with dark background fallbacks; no external requests besides fonts + CDN libs.

## Testing

- Playwright pass: desktop + mobile viewport screenshots, console error check,
  reduced-motion sanity check.

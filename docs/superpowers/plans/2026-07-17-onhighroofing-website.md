# On High Roofing Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium single-page site for On High Roofing (Helena, MT) in the dark-editorial style of for-living.it, with GSAP/Lenis animations.

**Architecture:** Static site, no build step: `index.html` + `css/style.css` + `js/main.js` + local `assets/` images. CDN: GSAP 3 + ScrollTrigger + Lenis; Google Fonts. All motion progressive-enhancement (initial states set from JS, `prefers-reduced-motion` respected).

**Tech Stack:** HTML5, CSS (custom properties, grid/flex), vanilla JS, GSAP 3.13+, ScrollTrigger, Lenis 1.3.

## Global Constraints

- Palette (verbatim from reference): deep `#080e00`, forest `#313729`, beige `#f2e8d4`, linen `#ccbeb5`, terracotta `#d37955`, white `#fff`.
- Fonts: Fraunces (display, uppercase), Instrument Sans (body 18px), Caveat (script accents) — Google Fonts.
- Business facts only from spec: On High Roofing · roofing contractor · family-based, 30+ years · 105 Gertrude Ave, Helena, MT 59714 · (406) 570-8781 · facebook.com/onhighroofing · free estimates. No invented reviews/certifications presented as fact.
- Site readable with JS disabled; no content hidden by CSS defaults.
- Repo: `e:\onhighroofing\` (git init, commit per task).

---

### Task 1: Scaffold + imagery

**Files:** Create `e:\onhighroofing\{index.html,css/style.css,js/main.js,assets/}`

- [ ] git init; commit docs.
- [ ] Download candidate roofing/house/Montana stock photos (Unsplash direct URLs) to `assets/`; visually verify each (Read tool); keep ~6 good ones renamed `hero.jpg`, `work-1..4.jpg`, `about.jpg`. Discard invalid/off-topic files.
- [ ] Commit: `feat: scaffold + verified imagery`.

### Task 2: HTML structure (all sections, real copy)

Sections in order (ids for anchors): `#top` preloader + navbar, `#hero`, marquee, `#values` (beige, 3 cards + SVG Montana map w/ Helena dot), `#services` (6 numbered rows), `#work` (pinned horizontal gallery), `#process` (forest, 4 steps), `#about` (story + Caveat signature), `#cta`, footer w/ giant watermark.

Hero copy: script "Helena, Montana" / H1 "THE CRAFT OF SHELTER & THE STRENGTH OVERHEAD" / sub "Family-run roofers with 30+ years on Montana rooftops. We turn weathered roofs into work that lasts." / CTA "Get a free estimate" (tel link) .

Services rows: Roof Replacement · Asphalt Shingles · Metal Roofing · Repairs & Storm Damage · Gutters & Downspouts · Inspections & Estimates.

Process: 01 Look — free inspection & honest estimate; 02 Plan — materials, timeline, one point of contact; 03 Build — tear-off to ridge cap, done right; 04 Stand behind it — cleanup, walkthrough, follow-up.

- [ ] Write full HTML; open in browser; verify all sections/copy render unstyled but readable.
- [ ] Commit.

### Task 3: CSS system

- [ ] Tokens as custom properties; fluid type scale (`clamp`), display serif uppercase; pill navbar; alternating section backgrounds; service rows with top borders; horizontal work track (flex, `overflow` hidden ready for pin); footer watermark (`font-size: 20vw`, low-opacity linen); responsive ≤768px (stack columns, static gallery scroll); `prefers-reduced-motion` guards.
- [ ] Verify desktop + 390px mobile in browser. Commit.

### Task 4: JS animation layer

- [ ] Lenis smooth scroll (skip if reduced-motion); preloader curtain lift; nav hide/show on scroll; hero line mask reveals + parallax; marquee loop; ScrollTrigger batch reveals (`[data-reveal]` fade-up, `[data-reveal-right]`); pinned horizontal `#work` scroll (desktop only, `matchMedia`); service-row hover image follower (fine pointer only); custom cursor dot; counter stats.
- [ ] Verify: no console errors; scroll through full page; reduced-motion check. Commit.

### Task 5: Final verification + polish

- [ ] Playwright: full-page screenshot desktop 1440px + mobile 390px; console error check; click nav anchors; check tel: links.
- [ ] Fix anything visually off (spacing, contrast, overlap). Commit `feat: onhighroofing site v1`.

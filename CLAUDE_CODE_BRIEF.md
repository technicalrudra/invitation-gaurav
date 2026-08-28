# Claude Code Kickoff Brief — Gitanjali & Rushikesh Wedding Invitation

A single-page, slide-based Indian wedding invitation site. Opens as a sealed
envelope; tapping it reveals a scroll-snapping site of five full-screen slides,
each framed by a mandap arch, with staggered reveal animations.

Hand this whole file to Claude Code. Drop `weddingData.ts` and `tokens.css` into
the project as noted below. Build **phase by phase** — get each phase working and
looking right before starting the next. Do not generate all five slides in one shot.

---

## 1. Stack

- **Vite + React + TypeScript** (already the working setup).
- **`motion`** (Framer Motion, current package name) — envelope sequence, reveals, stagger.
- **Native CSS scroll-snap** for the slide behaviour — no scroll library needed to start.
- **Lenis** — OPTIONAL smooth-scroll polish, added only in Phase 6 *after* snap works. Lenis and native snap can fight; introduce it last and test.
- **Google Maps query embed** (iframe, no API key) for the venue.
- Deploy: static build to **Vercel** or **Netlify**.

Install: `npm i motion` (and later, optionally, `npm i lenis`).

---

## 2. Files provided

- `weddingData.ts` → put in `src/data/`. **Single source of truth.** Every slide
  reads from it; never hardcode names/dates in JSX. Real details are already filled;
  `TODO` markers show what still needs input (extra events, siblings, RSVP link).
- `tokens.css` → put in `src/styles/`, import once in `main.tsx`. Also copy the
  Google Fonts `<link>` tags from its top comment into `index.html`'s `<head>`.

---

## 3. Design direction (locked — from the physical card)

Do not invent a new palette. Derive every colour/type value from `tokens.css`.

- **Palette:** parchment cream base, deep wine **maroon** (`--c-maroon`) for names
  and headings, antique **gold** (`--c-gold`) for dividers/eyebrows/icons only
  (never small body text — it fails contrast), **blush** + **leaf** for floral
  accents used sparingly. Warm brown `--c-ink` for body copy.
- **Type:** couple names in **Pinyon Script** (`--font-script`); eyebrows and
  section titles in **Marcellus** caps with wide tracking (`--font-display`,
  `--ls-eyebrow`); body in **Cormorant Garamond**; the shlok in **Tiro Devanagari
  Hindi** (`--font-deva`) — do not render Devanagari in a Latin font.
- **Signature element:** a **scalloped mandap arch** framing the content column on
  every slide, echoing the card's border. This is the one memorable device — keep
  everything else quiet. Build it as an SVG or CSS-shaped container so it scales
  crisply; a thin gold stroke (`--c-gold-light`, `--arch-stroke`).
- **Ornament:** Ganesha motif at the top of the couple slide; soft floral corner
  accents (blush peony / lotus, like the card). **Design these as SVGs** (export
  from Figma) rather than pulling raster art off the web — licensing + crispness.
  Keep corners subtle so text stays readable; guard any petal-fall animation behind
  reduced-motion.

---

## 4. Layout & structure

```
src/
  data/weddingData.ts
  styles/tokens.css
  hooks/useReducedMotion.ts        // wrap motion's hook; single import point
  components/
    EnvelopeIntro.tsx              // load screen + open animation
    InvitationSite.tsx             // the snap-scroll container (5 slides)
    slides/
      CoupleSlide.tsx              // Ganesha + shlok + names + lineage + invite line
      DateTimeSlide.tsx           // primary event; timeline if multiple events
      VenueSlide.tsx              // name + address + map iframe + directions button
      FamilySlide.tsx            // bride's side / groom's side cards
      ThankYouSlide.tsx          // closing message + signoff + optional RSVP
    motifs/
      ArchFrame.tsx               // the signature arch wrapper (children go inside)
      GaneshaMark.tsx             // SVG
      FloralCorner.tsx            // SVG, mirrored per corner
      Divider.tsx                 // gold heart/paisley rule (matches card dividers)
      PetalShower.tsx             // optional, reduced-motion gated
  App.tsx                          // renders EnvelopeIntro, then InvitationSite
  main.tsx                         // imports tokens.css
```

### Scroll-snap shell (get this feel right FIRST)

- Scroll container: `height: 100dvh; overflow-y: scroll; scroll-snap-type: y mandatory;`
- Each slide: `min-height: 100dvh; scroll-snap-align: start; scroll-snap-stop: always;`
- Use `100dvh`, never `100vh` (mobile chrome). Test iOS Safari early — it's pickiest.
- Reveal animations use Framer Motion `whileInView` with
  `viewport={{ once: true, amount: 0.4 }}` and a parent `staggerChildren` variant so
  each slide's elements flow in. Keep easing on `--ease-silk`.

---

## 5. Envelope intro

- Full-screen sealed envelope on load; body `overflow: hidden` until opened.
- A clear **"Open Invitation"** tap target (tap > click — most guests are on phones).
- On tap, sequence with a Framer Motion timeline:
  1. Flap opens: triangle with `transform-origin: top`, `rotateX: 0 → -180deg`,
     parent has `perspective: 1000px`.
  2. Inner card lifts + scales (`y`, `scale`).
  3. Envelope fades out, `InvitationSite` fades in; release body scroll.
- Reduced motion: skip the 3D sequence, do a simple cross-fade.

---

## 6. Slide contents (all copy comes from `weddingData.ts`)

1. **CoupleSlide** — `GaneshaMark` → shlok (`invocation.devanagari`) → eyebrow
   (`invocation.eyebrow`) → bride name + lineage → an "AND"/`&` gold divider →
   groom name + lineage → `couple.invitationLine`. Stagger top-to-bottom.
2. **DateTimeSlide** — if `events.length === 1`, show date/day/time large (calendar
   + clock motifs like the card). If more than one, render a vertical gold timeline,
   one node per event. Optional countdown from `countdownTargetISO`.
3. **VenueSlide** — `venue.name`, `venue.address`, the map `<iframe src={venue.mapEmbedUrl}>`
   (rounded corners, gold hairline, `loading="lazy"`, a `title` for a11y), and a
   prominent **"Get Directions"** button → `venue.directionsUrl` (`target="_blank"
   rel="noopener"`).
4. **FamilySlide** — map `family[]`: a column per side with `label` heading and
   member cards (`name` + `relation`). Keep cards elegant and quiet.
5. **ThankYouSlide** — `closing.message`, `closing.signoff`, names once more, a small
   motif. If an RSVP link is set in the data, show one button; otherwise omit it.

---

## 7. Quality floor (non-negotiable)

- `prefers-reduced-motion` respected (tokens.css handles CSS; also branch in JS via
  `useReducedMotion`). Envelope + petals + big reveals all degrade to fades.
- Visible keyboard focus (tokens.css sets it) and logical tab order; the map and
  buttons must be reachable and labelled.
- Responsive from ~360px up. Test the snap on iOS Safari and Android Chrome.
- Devanagari renders in `--font-deva`.
- Lighthouse: lazy-load the map iframe; SVG motifs over raster; no layout shift.

---

## 8. Suggested build order (one phase per iteration)

1. **Scaffold** — Vite React TS if not present; `npm i motion`; add `tokens.css`
   (import in main.tsx) + font links in index.html; add `weddingData.ts`. Render a
   bare page reading one field from the data to confirm wiring.
2. **Snap shell** — `InvitationSite` with 5 empty full-height snap slides. Nail the
   scroll feel and mobile `dvh` behaviour before any content.
3. **Arch + motifs** — build `ArchFrame`, `GaneshaMark`, `Divider`, `FloralCorner`
   as SVGs; drop `ArchFrame` around each slide's content.
4. **Slide content + reveals** — fill slides 1→5 one at a time, each with staggered
   `whileInView` reveals. Review each before moving on.
5. **Envelope intro** — build `EnvelopeIntro`, wire the open sequence + scroll gate.
6. **Polish** — optional Lenis; optional `PetalShower` (reduced-motion gated);
   countdown; contrast + focus + iOS Safari pass; Lighthouse; deploy to Vercel.

---

## 9. Gotchas to avoid

- Don't add Lenis before snap works — they can conflict.
- Don't put gold on small text (contrast). Maroon or ink for anything body-sized.
- Don't fabricate a Maps place-ID embed; the query embed provided works without a
  key. If the pin is off, replace `mapEmbedUrl` with Google Maps → Share → Embed src.
- Don't reach for raster Ganesha/floral art off the web (licensing) — use SVGs.
- Watch CSS specificity between section-level and element-level selectors so section
  paddings/margins don't cancel out.
- Keep animation purposeful — over-animating reads as generic. The arch + envelope
  are the stars; let the rest be calm.

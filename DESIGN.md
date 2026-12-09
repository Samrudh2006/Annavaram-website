# DESIGN.md — Ratnagiri Heritage (Annavaram Devasthanam unofficial showcase)

Design tokens and rules for this site, measured from the repository's own source
(`src/styles/design-system.css`, `src/styles/motion.ts`, `index.html`, components).
Hand-maintained; update this file when the tokens change.

## Design intent

Editorial, temple-heritage aesthetic: quiet ivory pages, deep maroon structure,
gold used sparingly for sacred accents. Serif display type for headings, clean
sans for body, proper Telugu type for Telugu content. Everything must remain
readable for elderly pilgrims and usable with reduced motion, larger text and
high contrast.

## Color — strict 3-color system

Do not introduce new hues. Tints of the three base colors only.

| Token | Value | Use |
| --- | --- | --- |
| `--color-maroon` / `--color-wine` / `--color-deep-dark` | `#2E0B14` | Page structure, footer, overlays, primary text |
| `--color-gold` / `--color-saffron` | `#F5A623` | Accents only: hairlines, borders on hover, focus rings, key labels, CTA highlights |
| `--color-ivory` / `--color-card` | `#FBF7F0` | Page background and card surface |
| `--color-text` | `#2E0B14` | Body text |
| `--color-text-muted` | `rgba(46, 11, 20, 0.72)` | Secondary text |
| `--color-bronze` | `rgba(46, 11, 20, 0.22)` | Quiet borders and dividers |

High-contrast mode (`html[data-contrast="high"]`) swaps ivory to pure `#FFFFFF`
and deepens text to `#1A040A`. Keep new components compatible with it.

Rules:
- Gold is an accent, never a background for long text or large fills (exception:
  small CTA buttons and Swiper controls on hover).
- Text on maroon is ivory (`#FBF7F0`), with opacity tints (`/70`, `/55`) for
  secondary lines.
- Cards use the heritage tint: ivory base plus a `rgba(46, 11, 20, 0.035)` wash,
  border `rgba(46, 11, 20, 0.16)`.

## Typography

| Token | Stack | Use |
| --- | --- | --- |
| `--font-display` | `'Spectral', Georgia, serif` | Headings, hero titles, section titles |
| `--font-body` | `'Inter', system sans` | Body, UI, captions |
| `--font-telugu` | `'Noto Sans Telugu', 'Inter', sans-serif` | All Telugu strings (`lang === 'te'`) |

Loaded from Google Fonts in `index.html`: Spectral 500/600/700, Inter
400/500/600/700, Noto Sans Telugu 400/500/600/700, `display=swap`.

Rules:
- Telugu text always gets `font-telugu` (line-height 1.75, letter-spacing 0.01em).
- Long-form reading width: `.editorial-prose` = max 65ch, line-height 1.75.
- Base font size scales via `--font-scale` (`html[data-font-scale="lg"|"xl"]`
  = 1.125 / 1.25). Never set fixed pixel font sizes that ignore it; use rem/Tailwind sizes.
- Eyebrow labels: 11px uppercase, tracking 0.2em, gold, semibold.

## Shape, depth, borders

- Radii: `--radius-sm` 0.5rem, `--radius-md` 1rem (cards), `--radius-lg` 1.5rem,
  `--radius-pill` 9999px (buttons, chips, controls).
- Shadows: `--shadow-heritage` `0 18px 45px -15px rgba(46,11,20,0.18)` (card hover),
  `--shadow-gold-glow` `0 0 32px rgba(245,166,35,0.22)` (rare, sacred emphasis only).
- `.gold-hairline`: 1px gradient rule `transparent → #F5A623 → transparent`,
  used under section headings.

## Components

- `.heritage-card`: ivory card, bronze border; on hover the border turns gold and
  the heritage shadow appears (0.35s, heritage ease). No translate or scale on hover.
- Buttons/CTAs: pill radius. Primary = gold background, maroon text; ghost =
  ivory background, gold border (see Swiper control overrides).
- Swiper: themed to the 3-color system (`--swiper-theme-color: #F5A623`),
  40px round prev/next buttons, ivory with gold border, gold fill on hover.
- Marquee: `.animate-marquee`, 42s linear loop, pauses on hover, disabled under
  reduced motion (wraps instead).
- Focus: `:focus-visible` = 2px gold outline, 3px offset. Do not remove outlines.
- Scrollbar: 8px, ivory track, maroon thumb.

## Motion

From `src/styles/motion.ts`:
- Easing: `HERITAGE_EASE` = cubic-bezier(0.22, 1, 0.36, 1) for everything.
- Durations: fast 0.22s (UI), medium 0.55s (reveals), slow 0.9s (hero moments),
  hero Ken Burns 10s.
- Scroll reveals: `once: true, amount: 0.2` (framer-motion viewport).
- Reduced motion is mandatory: `html[data-reduced-motion="true"]` and
  `prefers-reduced-motion` kill animation/transitions site-wide. New animation
  must respect both.

## Accessibility baseline

- Accessibility panel: text size (font-scale), high contrast, reduced motion.
  Every new view must survive all three on.
- All informational images carry meaningful `alt`; decorative icons `aria-hidden`.
- Bilingual by design: every user-facing string is `{ en, te }` (Hindi where
  available) via the language context; no hard-coded English in components.
- Footer, floating buttons and fixed widgets are hidden in print
  (`@media print` in `design-system.css`).

## Layout patterns

- Sticky glass navbar, gold "official booking" CTA, language cycle EN/TE/HI.
- `PageHero`/`CinematicHero`: maroon overlay over temple imagery or the
  hero video (`/media/hero-gopuram-pushin.mp4`, poster preloaded in `index.html`).
- Footer: maroon, 4 columns (brand, explore links, official portals, verified
  contacts), then the legal/disclaimer row. Bottom-right of every page is
  reserved for the floating Seva Mitra assistant — never place content there.
- SPA routes get static shells from the `route-shells` Vite plugin via
  `ROUTE_META`; new routes must add a single-line entry there.

## Tech notes

- Tailwind CSS v4 (`@import "tailwindcss"` in `design-system.css`); arbitrary
  values like `bg-[#2E0B14]` mirror the tokens above — prefer the tokens when
  adding CSS, Tailwind classes in components.
- `src/index.css` and `src/App.css` are legacy and NOT imported; do not add
  styles there. Active stylesheet: `src/styles/design-system.css`.
- Build: `VITE_BASE=/Annavaram-website/ npm run build`; public assets are served
  under `/Annavaram-website/` (prefixPublicAssets plugin).

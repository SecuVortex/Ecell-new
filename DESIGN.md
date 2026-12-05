# Design: E-Cell GLA University

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Photographic
- Theme: Obsidian Formwork / warm premium luxury (Warm Alabaster Sandstone `#efe6d8` & Travertine `#e2d4bf` architectural scene with ambient saffron/bronze radial depth, crisp Pearl `#fefcf9` plates, Obsidian Charcoal-Espresso `#1c1714` showcase bands, Champagne Gold `#f0e0ba` accents, and E-Cell Saffron-Flame Orange harmonizing with `ecell-mark-orange.webp` and `ecell-wordmark.webp`)
- Axes: light/display-condensed/warm · posture: full-palette

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(93.5% 0.016 76);  --color-paper-2: oklch(89% 0.022 73);  --color-paper-3: oklch(84% 0.024 70);
  --color-plate: oklch(99.2% 0.004 78);  --color-plate-ink: oklch(96.8% 0.009 78);
  --color-ink: oklch(16.5% 0.012 52);  --color-ink-2: oklch(31% 0.015 54);  --color-muted: oklch(45% 0.014 58);  --color-rule: oklch(82% 0.013 70);
  --color-accent: oklch(65% 0.205 39);  --color-accent-ink: oklch(15% 0.01 48);  --color-accent-deep: oklch(46% 0.16 36);
  --color-accent-2: oklch(54% 0.11 80);  --color-accent-warm: oklch(91.5% 0.055 82);  --color-focus: oklch(50% 0.18 38);
  --font-display: "Oswald", ui-sans-serif, sans-serif;  --font-body: "Archivo", ui-sans-serif, sans-serif;  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0;  --radius-pill: 0;  --rule-hair: 1px;  --shadow-card: 6px 6px 0 var(--color-ink);
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `src/app/tokens.css`.

## Controls
- Primary: `--color-accent` fill with `--color-accent-ink` text, `0 3px 0 var(--color-accent-deep)` cast shadow, 0 radius, 48px min-height
- Secondary: `--color-paper-2` fill, 2px `--color-ink` border, inset pressed shadow, 0 radius, 48px min-height

## Motion
- Character: brisk CSS micro-interactions (`translate`, `box-shadow`, `background-color` over `120ms`); zero scroll loops, zero WebGL.

## Exports
`src/app/tokens.css` in this project (`@theme static` for Tailwind v4 utilities + `:root` scale/timing tokens) and `src/app/base.css` (`layer(base)`).

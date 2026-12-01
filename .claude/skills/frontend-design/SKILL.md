---
name: frontend-design
description: Core visual rules for the Santhosh portfolio (V2) - tokens, pastel palette, typography, spacing, accessibility. Use whenever changing styling, layout, or components.
---

# Frontend design (V2)

Provenance: informed by the general principles of Anthropic's `frontend-design` skill (commit to a clear direction, distinctive typography, avoid generic AI output). The upstream SKILL.md could not be fetched (404 at the documented path on 2026-12-01 and again on 2026-12-02), so its text and license were NOT reviewed or copied. Re-check https://github.com/anthropics/claude-code.

## Tokens (defined in `src/index.css` `@theme`; never hard-code hex in components, except inside original SVG illustrations)
violet #6D28D9 (hover #5B21B6) · lavender #EDE9FE · sky #DBEAFE · mint #D1FAE5 · peach #FFEDD5 · pink #FCE7F3 · warm white #FAFAF7 · white · charcoal #181622 · slate #64748B · border #E7E3EF
Contrast helpers: `muted` #475569 for text on pastel fills; `*-deep` accents (brand-deep, sky-deep, mint-deep, peach-deep, pink-deep) for text/marks on their pastel. Slate #64748B is for white/warm backgrounds only.

## Rules
- Light only. No dark mode, theme switch, `dark:` classes.
- Solid colors only. No gradients, glass, glow, neon, particles, floating blobs, typing/cursor effects, intro animations, carousels.
- No shadows. Depth comes from color fills and 1px borders. Radius: `rounded-card` (20px) for cards, `rounded-ui` (8px) for controls.
- Typography: Manrope Variable only, weight 800 headings, tight tracking, uppercase eyebrow labels.
- Rhythm: alternate white / warm / lavender sections. Never an identical card grid twice in a row: mix bento spans, split layouts, tabs, and full-bleed color panels.
- Pastel meaning: lavender = full-stack, sky = AI, mint = analytics, peach = automation, pink = highlights.
- Motion: color/transform hover only (`.lift`), small `.reveal` for state changes. `prefers-reduced-motion` must disable them (already in CSS).
- Illustrations are original SVG in `components/illustrations/`. Never hotlink; never fake portraits or screenshots. Label concept previews.

## Accessibility
Semantic landmarks, one h1, visible violet focus ring, min 44px targets, `aria-pressed` / `aria-selected` on toggles, `aria-live` on results, `sr-only` text on new-tab links, diagrams as lists or labelled SVG.

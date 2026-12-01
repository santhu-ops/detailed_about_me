---
name: visual-quality-review
description: Screenshot-based visual review procedure for the portfolio at all breakpoints. Use after any layout or style change and before declaring work done.
---

# Visual quality review

1. Start `npm run dev` (check the real port in the output; do not assume 5173) or `npm run preview`.
2. Widths: 320, 375, 390, 768, 1024, 1280, 1440, 1920. Browser windows have a minimum width, so use device emulation for anything below ~500px.
3. For each width run an overflow check: `document.documentElement.scrollWidth <= innerWidth` and no element's `getBoundingClientRect().right > innerWidth` (ignore the intentionally scrollable table wrapper).
4. Save real screenshots to `review/` (gitignored): hero, solutions, projects, Developer Lab (each demo), architecture, explorer, about/contact, mobile menu.
5. Look at every screenshot: clipped text, overlaps, empty dead space, unbalanced columns, weak contrast, inconsistent spacing, anything that looks like a generic template.
6. Rendered-DOM checks: zero `gradient` in computed `background-image`, zero box shadows, no horizontal scroll, no console errors.
7. Fix, re-capture, and report only what was actually checked.

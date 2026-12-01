---
name: quality-assurance
description: Release checklist for the portfolio - tests, lint, types, build, responsive, accessibility, links, console, privacy scan, Lighthouse. Use before declaring any change done.
---

# Quality assurance

Run and report actual results only. Never claim an unexecuted check passed.

1. `npm run test`, `npm run lint`, `npm run typecheck`, `npm run build` all pass.
2. Interactive features: click through planner (select, brief, copy, download, mailto, reset), dashboard (filters, KPIs, sort, CSV, reset), AI playground (steps, auto-play, reset, scenarios), explorer, architecture tabs, project filters and dialog, mobile menu.
3. Follow `visual-quality-review` for widths, overflow, screenshots.
4. Rendered checks: zero gradients, zero shadows, no `dark:` usage, no console errors.
5. Lighthouse on the production build (`npm run preview`): record Accessibility, Best Practices, SEO (the tool excludes Performance; use a trace for LCP/CLS and say so).
6. Links: GitHub, Fiverr, LinkedIn. LinkedIn returns 999 to bots, so verify manually and say so.
7. Privacy scan (must return nothing): search `src`, `public`, `index.html`, `docs`, `README.md`, `CLAUDE.md`, `.claude`, and `dist` for the employer name and employer project codenames. Check `dist` after a fresh build.
8. Dependencies: `npm audit` result recorded; no `audit fix --force`.

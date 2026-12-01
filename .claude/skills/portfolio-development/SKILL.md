---
name: portfolio-development
description: Engineering conventions for this React + TypeScript + Vite + Tailwind static portfolio (V2, feature-based). Use when adding sections, data, components, features, or dependencies.
---

# Portfolio development

- Stack: React 19, TypeScript strict, Vite 6, Tailwind v4, lucide-react, ESLint, Vitest (dev only), npm. No Next.js, Redux, backend, auth, DB, or paid APIs. Static deploy only.
- Content lives in typed files: `src/config/site.config.ts` (identity, links, nav, mailto) and `src/data/*.ts`. Components render data.
- Layout: `components/{common,layout,sections,illustrations}`, `features/<name>/` for interactive apps (see `interactive-demo-development`), `lib`, `hooks`, `types`.
- Navigation is hash-based (single page). Lab deep links are `#lab/<id>`. No router needed.
- Hide unverified links with `visible: false`. Never invent links, demos, screenshots.
- External links use `externalProps` / `Button` (adds noopener and sr-only "opens in a new tab").
- lucide-react v1 has no brand icons; use text links.
- Vitest 4.1.12 is used (vitest 3 and older have audit advisories). On Windows, run tests from a path whose drive letter is uppercase (`C:\...`). A lowercase `c:/...` working directory makes Vitest >= 4 fail with "Cannot read properties of undefined (reading 'config')".
- Before adding a dependency check necessity, license, compatibility, and bundle size, and record it in the README.
- Before finishing run `npm run test && npm run lint && npm run typecheck && npm run build`.

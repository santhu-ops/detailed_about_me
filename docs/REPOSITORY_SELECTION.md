# Repository selection

Research date: 2026-12-01. Method: web search for React/TypeScript/Vite/Tailwind portfolios, then shallow clones of 7 candidates into an isolated scratch directory and direct inspection of LICENSE, `package.json`, source layout, TypeScript strictness, and last commit. No candidate code was executed.

## Selected

- **Repository:** savvy-bit/react-portfolio-template
- **URL:** https://github.com/savvy-bit/react-portfolio-template
- **License:** MIT, "Copyright (c) 2026 BlockStacker". The LICENSE is kept in this repo (a second copyright line for the modifications was added).
- **Original stack:** React 19, TypeScript 5.7 (`strict`, `noUnusedLocals`), Vite 6, Tailwind CSS 4 (`@tailwindcss/vite`), ESLint 9 + typescript-eslint, react-icons, classnames, dayjs. Dark-only design with a JSON config file. Last commit 2026-10-01.

## Why it was selected
- Real MIT LICENSE file, so commercial reuse and modification are clearly permitted.
- Smallest dependency footprint of the licensed candidates (about 6 runtime-relevant packages), so little to remove.
- Strict TypeScript and ESLint already configured, with a `lint` script and a type-checking `build`.
- Current toolchain (React 19, Tailwind v4, Vite 6) that matches the mandated stack, no router, no analytics, no tracking.
- Plain component/page structure that is easy to refactor into `components/{common,layout,sections}`.
- No gradients and no theme switcher in the source (dark only, so the palette was replaced).

## Candidates rejected
| Candidate | Reason |
|---|---|
| SohamRatnaparkhi/developer-minimal-portfolio | MIT, but ~60 dependencies (full shadcn/Radix set, react-query, recharts, react-hook-form), `strict: false`, `@vercel/analytics`, dark/light theming, GitHub calendar network calls. Large removal effort and risk. |
| saqibbedar/reactfolio | MIT, but JavaScript (not TypeScript), React 18 / Tailwind 3, last commit 2024-10. |
| Jonatasdotdev/PortfolioAI | No LICENSE file (README claim only), Tailwind 3. |
| Jessemwangi/folio | No LICENSE file. |
| asyncnavi/navraj.site | No LICENSE file. |
| codebayu/template-portfolio | No LICENSE file, last commit 2023, Vite 4, framer-motion. |

Others seen in search results (RyanFitzgerald/devportfolio, mrigank005/portfolio, donbr/donbr.github.io) were not cloned: devportfolio is not a React app, mrigank005 license unconfirmed, and donbr's license is explicitly proprietary.

## Customizations made
Removed the template's pages, layouts, JSON config, react-icons/classnames/dayjs, and its images and Google Fonts links. Rebuilt the UI as a light violet editorial design, added typed config/data, self-hosted Manrope, lucide-react, accessible navigation, SEO metadata, and a `typecheck` script.

## Security / maintenance notes
- Upstream is a single-commit repo from one author; treat it as a starting point, not an upstream to track.
- The original author's identity was removed. No analytics or API keys were present.
- `npm audit` result is recorded in README (Validation).
- Upstream README and the template's screenshot were not carried over.
- The Anthropic frontend-design SKILL.md could not be fetched (404 at the documented path), so it was not reviewed; the project skill is original and only informed by its general principles.

# Santhosh Kumar K - Portfolio (v2)

Personal brand and freelance site for Santhosh Kumar K, an independent Forward Deployed Engineer (full-stack, AI and automation) based in Bangalore, India. A static single-page site: React 19, TypeScript (strict), Vite 6, Tailwind CSS v4, lucide-react.

Instead of listing skills, it includes working demos in a **Developer Lab**: an interactive Project Planner, a Business Analytics Dashboard (fictional data), and an AI Workflow Playground (a simulation, no live model). It also has an interactive Technology Explorer and architecture diagrams.

Built on the MIT-licensed [savvy-bit/react-portfolio-template](https://github.com/savvy-bit/react-portfolio-template). See [docs/REPOSITORY_SELECTION.md](docs/REPOSITORY_SELECTION.md).

## Run
```bash
npm ci
npm run dev        # port is printed by Vite (5173 by default)
npm run test       # Vitest, 33 tests
npm run lint
npm run typecheck
npm run build      # outputs dist/
npm run preview
```
On Windows, run tests from a path with an uppercase drive letter (`C:\...`); a lowercase `c:/` cwd breaks Vitest 4.

## Structure
```
src/
  config/site.config.ts      identity, links, nav, mailto
  data/                      solutions, projects, process
  types/  lib/  hooks/
  components/common|layout|sections|illustrations
  features/                  project-planner, analytics-dashboard, ai-workflow,
                             technology-explorer, architecture, registry.tsx (Developer Lab)
docs/                        selection, design references, asset credits, deployment,
                             approvals, developer lab guide, v2 report
.claude/skills/              project skills used during development
review/                      local screenshots and Lighthouse reports (gitignored)
```

## Customizing
- Personal details and links: `src/config/site.config.ts` (`visible: false` hides a link).
- Projects: `src/data/projects.ts`. `status: "draft"` projects are never rendered. Add `repoUrl` / `demoUrl` only for real public links.
- Add a Developer Lab app: [docs/DEVELOPER_LAB.md](docs/DEVELOPER_LAB.md).
- Design tokens: `@theme` in `src/index.css`. Light only, solid colors, no gradients.

## Validation (2026-12-02, measured)
- `npm run test`: 33 passed. `npm run lint`, `npm run typecheck`, `npm run build`: pass. `npm audit`: 0 vulnerabilities.
- Lighthouse on the production build, desktop and mobile: Accessibility 100, Best Practices 100, SEO 100 (performance score not provided by the tool; trace: LCP 530 ms, CLS 0.04, unthrottled).
- No page-level horizontal overflow at 320, 375, 390, 768, 1024, 1280, 1440, 1920 px. Rendered DOM: 0 gradients, 0 shadows. No console errors.
- Not covered: automated UI tests (only logic is unit-tested; UI was click-tested by script in Chrome), real-clipboard copy (stubbed in test), screen-reader testing, other browsers.

## Limitations
See [docs/V2_IMPLEMENTATION_REPORT.md](docs/V2_IMPLEMENTATION_REPORT.md) and [docs/CONTENT_APPROVALS.md](docs/CONTENT_APPROVALS.md).

## License
MIT. Original notice retained in [LICENSE](LICENSE).

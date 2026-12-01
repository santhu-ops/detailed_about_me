---
name: interactive-demo-development
description: How to build and register a new Developer Lab application (working app, simulation, or demo) with logic separated from UI and unit tests. Use when adding or changing anything under src/features.
---

# Interactive demo development

- One folder per app: `src/features/<name>/` with `data.ts` (fixtures/options), pure logic (`logic.ts` / `brief.ts` / `simulation.ts`), the React component, and `*.test.ts` next to the logic.
- Logic is pure and deterministic: same input, same output. Seed any generated data (see `analytics-dashboard/data.ts`). No `Math.random`, `Date.now`, network, or storage in logic.
- UI only wires state to logic. Prefer `useState` / `useReducer`; no Redux.
- Everything runs client-side. No API keys, no third-party calls, no data leaves the browser.
- Honest labelling is a feature: state whether it is a working application, simulation, or demonstration, and say when data is fictional ("Interactive AI Workflow Simulation — no live AI model is connected.").
- Every KPI, chart, and table must derive from the same filtered data, and a test must prove totals agree.
- Accessibility: labelled controls, `aria-live` for results, keyboard operable, 44px targets, tabs use `role=tab/tabpanel`.
- Register it: add an entry to `src/features/registry.tsx` (shows in the Developer Lab, deep link `#lab/<id>`), optionally add a matching project in `src/data/projects.ts` with `labId`. Steps in `docs/DEVELOPER_LAB.md`.
- Done = `npm run test && npm run lint && npm run typecheck && npm run build`, plus a manual click-through at 320px and 1440px.

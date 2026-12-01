# Adding an application to the Developer Lab

1. Create `src/features/<name>/` with:
   - `data.ts` for options or fictional fixtures (seed anything generated)
   - pure logic (`logic.ts`) and `logic.test.ts` beside it
   - `<Name>.tsx`, the React component (state only; calls the logic)
2. Register it in `src/features/registry.tsx`:
   ```ts
   {
     id: "my-app", title: "My App", tone: "peach", kind: "Working application", // or "Simulation" | "Demonstration"
     what: "...", problem: "...", how: "...", built: ["..."], technologies: ["React"],
     Component: MyApp,
   }
   ```
   It then appears as a tab with deep link `/#lab/my-app`.
3. Optional: add a matching project in `src/data/projects.ts` with `filters: ["demo", ...]` and `labId: "my-app"` so it shows in the gallery and opens the demo.
4. Be honest in the UI: say whether it is real, simulated, or demo, and label fictional data.
5. Run `npm run test && npm run lint && npm run typecheck && npm run build`, then click through it at 320px and 1440px.

Keep demos inside this repository. For a future full-stack or real-AI app, build it as a separate project and link to it from the Lab entry with `repoUrl` / `demoUrl` once those are real.

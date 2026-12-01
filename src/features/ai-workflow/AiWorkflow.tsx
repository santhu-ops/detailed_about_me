import { Check, Play, RotateCcw, SkipForward, X } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { cx } from "../../lib/utils";
import { scenarios, STEP_NAMES } from "./scenarios";
import { initialSim, simReducer } from "./simulation";

const STEP_MS = 1100;

export function AiWorkflow() {
  const [state, dispatch] = useReducer(simReducer, initialSim);
  const scenario = scenarios.find((s) => s.id === state.scenarioId) ?? scenarios[0];
  const { status, step } = state;
  const active = step >= 0 ? scenario.steps[step] : null;

  // Auto-play only after "Start". The manual "Next step" button always works.
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (!auto || status !== "running") return;
    const t = window.setTimeout(() => dispatch({ type: "advance" }), STEP_MS);
    return () => window.clearTimeout(t);
  }, [auto, status, step]);

  const reset = () => {
    setAuto(false);
    dispatch({ type: "reset" });
  };

  return (
    <div className="space-y-6">
      <p className="rounded-ui bg-sky px-4 py-2 text-sm font-bold text-ink">Interactive AI Workflow Simulation — no live AI model is connected.</p>

      <div role="radiogroup" aria-label="Scenario" className="flex flex-wrap gap-2">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={s.id === state.scenarioId}
            onClick={() => {
              setAuto(false);
              dispatch({ type: "select", scenarioId: s.id });
            }}
            className={cx(
              "min-h-11 rounded-ui border px-4 text-sm font-bold transition-colors",
              s.id === state.scenarioId ? "border-brand bg-lavender text-brand-deep" : "border-line bg-white text-ink hover:border-brand",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-sm">{scenario.summary}</p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={status !== "idle"}
          onClick={() => {
            setAuto(true);
            dispatch({ type: "start" });
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-ui bg-brand px-5 text-sm font-bold text-white enabled:hover:bg-brand-hover disabled:opacity-50"
        >
          <Play className="size-4" aria-hidden="true" /> Start simulation
        </button>
        <button
          type="button"
          disabled={status === "complete"}
          onClick={() => {
            setAuto(false);
            dispatch({ type: "advance" });
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-ui border border-line bg-white px-5 text-sm font-bold text-ink enabled:hover:border-brand disabled:opacity-50"
        >
          <SkipForward className="size-4" aria-hidden="true" /> Next step
        </button>
        <button type="button" onClick={reset} disabled={status === "idle"} className="inline-flex min-h-11 items-center gap-2 rounded-ui border border-line bg-white px-5 text-sm font-bold text-ink enabled:hover:border-brand disabled:opacity-50">
          <RotateCcw className="size-4" aria-hidden="true" /> Reset
        </button>
        <span className="inline-flex min-h-11 items-center text-sm font-semibold text-ink" role="status">
          {status === "idle" ? "Ready" : status === "running" ? `Step ${step + 1} of ${STEP_NAMES.length}` : "Complete"}
        </span>
      </div>

      <ol aria-label="Workflow steps" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        {STEP_NAMES.map((name, i) => {
          const done = i < step || status === "complete";
          const current = i === step;
          return (
            <li
              key={name}
              aria-current={current ? "step" : undefined}
              className={cx(
                "rounded-ui border p-3 text-sm font-bold transition-colors",
                current ? "border-brand bg-brand text-white" : done ? "border-sky-deep/30 bg-sky text-ink" : "border-line bg-white text-slate",
              )}
            >
              <span className="block text-[11px] opacity-80">{String(i + 1).padStart(2, "0")}</span>
              {name}
            </li>
          );
        })}
      </ol>

      <div className="min-h-64 rounded-card border border-line bg-white p-6" aria-live="polite">
        {!active ? (
          <p className="text-sm">Press “Start simulation” to watch the request move through each stage, or “Next step” to go one stage at a time.</p>
        ) : (
          <div className="reveal space-y-4" key={`${scenario.id}-${step}`}>
            <h4 className="text-lg">
              {step + 1}. {STEP_NAMES[step]}
            </h4>
            <p className="text-sm">{active.description}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-ui bg-warm p-4 text-sm">
                <p className="mb-1 text-xs font-extrabold uppercase tracking-wider text-ink">Sample input</p>
                {active.input}
              </div>
              <div className="rounded-ui bg-lavender p-4 text-sm">
                <p className="mb-1 text-xs font-extrabold uppercase tracking-wider text-ink">Sample output</p>
                {active.output}
              </div>
            </div>
            {active.tools && (
              <ul aria-label="Tool selection" className="space-y-2 text-sm">
                {active.tools.map((t) => (
                  <li key={t.name} className="flex items-start gap-2">
                    <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", t.chosen ? "bg-mint-deep text-white" : "bg-line text-muted")} aria-hidden="true">
                      {t.chosen ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
                    </span>
                    <span>
                      <strong className="text-ink">{t.name}</strong> {t.chosen ? "(selected)" : "(not used)"}: {t.reason}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {active.checks && (
              <ul aria-label="Validation results" className="space-y-2 text-sm">
                {active.checks.map((c) => (
                  <li key={c.label} className="flex items-start gap-2">
                    <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", c.passed ? "bg-mint-deep text-white" : "bg-peach-deep text-white")} aria-hidden="true">
                      {c.passed ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
                    </span>
                    <span>
                      <span className="sr-only">{c.passed ? "Passed: " : "Failed: "}</span>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <p className="text-xs">All inputs and outputs are fixed sample data. The simulation logic is local TypeScript, structured so a real backend could replace the scenario data in a separate project.</p>
    </div>
  );
}

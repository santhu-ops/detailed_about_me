import { Check, Copy, Download, Mail, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { buildMailto } from "../../config/site.config";
import { cx } from "../../lib/utils";
import { buildBrief, DISCLAIMER, initialPlannerState, toggleFeature, type PlannerState } from "./brief";
import { budgets, complexities, featureOptions, projectTypes, timelines } from "./data";

function Choice({
  checked,
  onChange,
  type,
  name,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  type: "radio" | "checkbox";
  name: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cx(
        "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-ui border px-3.5 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand",
        checked ? "border-brand bg-lavender text-brand-deep" : "border-line bg-white text-ink hover:border-brand",
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={cx(
          "grid size-4 shrink-0 place-items-center border",
          type === "radio" ? "rounded-full" : "rounded-[4px]",
          checked ? "border-brand bg-brand text-white" : "border-slate bg-white",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3} />}
      </span>
      {children}
    </label>
  );
}

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-sm font-extrabold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function ProjectPlanner() {
  const [state, setState] = useState<PlannerState>(initialPlannerState);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const brief = useMemo(() => buildBrief(state), [state]);

  const copy = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief.text);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2200);
  };

  const download = () => {
    if (!brief) return;
    const url = URL.createObjectURL(new Blob([brief.text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "project-brief.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setState(initialPlannerState);
    setCopied("idle");
  };

  const mailto = brief ? buildMailto(`Project inquiry: ${brief.typeLabel}`, `Hi Santhosh,\n\nI used your project planner. Here is my brief:\n\n${brief.text}\n`) : "";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="space-y-7" onSubmit={(e) => e.preventDefault()} aria-label="Project planner">
        <Group legend="1. What do you need?">
          {projectTypes.map((t) => (
            <Choice key={t.id} type="radio" name="type" checked={state.typeId === t.id} onChange={() => setState((s) => ({ ...s, typeId: t.id }))}>
              {t.label}
            </Choice>
          ))}
        </Group>
        <Group legend="2. Which requirements apply?">
          {featureOptions.map((f) => (
            <Choice key={f.id} type="checkbox" name={`feature-${f.id}`} checked={state.featureIds.includes(f.id)} onChange={() => setState((s) => toggleFeature(s, f.id))}>
              {f.label}
            </Choice>
          ))}
        </Group>
        <Group legend="3. How complex is it?">
          {complexities.map((c) => (
            <Choice key={c.id} type="radio" name="complexity" checked={state.complexityId === c.id} onChange={() => setState((s) => ({ ...s, complexityId: c.id }))}>
              {c.label} <span className="hidden font-medium text-muted sm:inline">· {c.hint}</span>
            </Choice>
          ))}
        </Group>
        <Group legend="4. Preferred timeline">
          {timelines.map((t) => (
            <Choice key={t.id} type="radio" name="timeline" checked={state.timelineId === t.id} onChange={() => setState((s) => ({ ...s, timelineId: t.id }))}>
              {t.label}
            </Choice>
          ))}
        </Group>
        <Group legend="5. Budget range (optional)">
          {budgets.map((b) => (
            <Choice key={b.id} type="radio" name="budget" checked={state.budgetId === b.id} onChange={() => setState((s) => ({ ...s, budgetId: b.id }))}>
              {b.label}
            </Choice>
          ))}
        </Group>
        <div>
          <label htmlFor="planner-notes" className="mb-3 block text-sm font-extrabold text-ink">
            6. Anything else?
          </label>
          <textarea
            id="planner-notes"
            rows={3}
            value={state.notes}
            onChange={(e) => setState((s) => ({ ...s, notes: e.target.value }))}
            placeholder="Users, existing tools, deadlines..."
            className="w-full rounded-ui border border-line bg-white p-3 text-sm text-ink placeholder:text-slate"
          />
        </div>
      </form>

      <aside aria-label="Generated project brief" className="self-start rounded-card border border-line bg-white p-6 lg:sticky lg:top-24">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-lg">Your project brief</h4>
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 rounded-ui px-2 text-sm font-bold text-muted hover:text-brand">
            <RotateCcw className="size-4" aria-hidden="true" /> Reset
          </button>
        </div>

        {!brief ? (
          <p className="rounded-ui bg-warm p-4 text-sm">Choose a project type to generate a brief. Everything happens in your browser. Nothing is sent anywhere.</p>
        ) : (
          <div className="reveal space-y-4 text-sm" aria-live="polite">
            <dl className="space-y-3">
              <div>
                <dt className="font-extrabold text-ink">Project type</dt>
                <dd>{brief.typeLabel}</dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">Requested features</dt>
                <dd>{brief.features.length ? brief.features.join(", ") : "None selected"}</dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">Suggested stack</dt>
                <dd>{brief.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">Indicative scope</dt>
                <dd>
                  {brief.scopeSize}, roughly {brief.minWeeks}–{brief.maxWeeks} weeks of development effort
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">Technical considerations</dt>
                <dd>
                  <ul className="list-disc space-y-1 pl-5">
                    {brief.considerations.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">Suggested next steps</dt>
                <dd>
                  <ol className="list-decimal space-y-1 pl-5">
                    {brief.nextSteps.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ol>
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-ui border border-line px-4 font-bold text-ink hover:border-brand hover:text-brand">
                <Copy className="size-4" aria-hidden="true" /> {copied === "done" ? "Copied" : copied === "failed" ? "Copy failed" : "Copy brief"}
              </button>
              <button type="button" onClick={download} className="inline-flex min-h-11 items-center gap-2 rounded-ui border border-line px-4 font-bold text-ink hover:border-brand hover:text-brand">
                <Download className="size-4" aria-hidden="true" /> Download .txt
              </button>
              <a href={mailto} className="inline-flex min-h-11 items-center gap-2 rounded-ui bg-brand px-4 font-bold text-white hover:bg-brand-hover">
                <Mail className="size-4" aria-hidden="true" /> Discuss this project
              </a>
            </div>
          </div>
        )}
        <p className="mt-5 border-t border-line pt-4 text-xs">{DISCLAIMER}</p>
      </aside>
    </div>
  );
}

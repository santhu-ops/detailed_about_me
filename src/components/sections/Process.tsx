import { processSteps } from "../../data/process";
import { Section, SectionHeader } from "../common/Section";

export function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeader
        id="process-title"
        eyebrow="Working process"
        title="How a project runs"
        intro="Six clear steps, in plain language. Scope, deliverables, and timeline are agreed before work begins."
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((s, i) => (
          <li key={s.title} className="flex gap-4 rounded-card border border-line p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-sm font-extrabold text-brand-deep" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-1 text-sm">{s.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

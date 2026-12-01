import { useEffect, useState } from "react";
import { labEntries } from "../../features/registry";
import { cx } from "../../lib/utils";
import { toneClasses } from "../../lib/tones";
import { Section, SectionHeader } from "../common/Section";
import { TagList } from "../common/Tag";

const idFromHash = () => {
  const m = window.location.hash.match(/^#lab\/([\w-]+)$/);
  return m && labEntries.some((e) => e.id === m[1]) ? m[1] : null;
};

export function DeveloperLab() {
  const [activeId, setActiveId] = useState(() => idFromHash() ?? labEntries[0].id);

  // Deep links: #lab/planner, #lab/dashboard, #lab/ai
  useEffect(() => {
    const sync = () => {
      const id = idFromHash();
      if (!id) return;
      setActiveId(id);
      requestAnimationFrame(() => document.getElementById("lab")?.scrollIntoView());
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const select = (id: string) => {
    setActiveId(id);
    history.replaceState(null, "", `#lab/${id}`);
  };

  const entry = labEntries.find((e) => e.id === activeId) ?? labEntries[0];
  const tone = toneClasses[entry.tone];

  return (
    <Section id="lab" tone="lavender" labelledBy="lab-title">
      <SectionHeader
        id="lab-title"
        eyebrow="Developer Lab"
        title="Try what I build"
        intro="A collection of practical applications, experiments, and interactive engineering demonstrations. They run entirely in your browser."
      />

      <div role="tablist" aria-label="Developer Lab applications" className="grid gap-3 md:grid-cols-3">
        {labEntries.map((e) => {
          const t = toneClasses[e.tone];
          const on = e.id === activeId;
          return (
            <button
              key={e.id}
              type="button"
              role="tab"
              id={`lab-tab-${e.id}`}
              aria-selected={on}
              aria-controls="lab-panel"
              onClick={() => select(e.id)}
              className={cx("lift rounded-card border-2 bg-white p-5 text-left transition-colors", on ? "border-brand" : "border-transparent hover:border-brand/40")}
            >
              <span className={cx("inline-block rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink", t.bg)}>{e.kind}</span>
              <span className="mt-3 block text-lg font-extrabold text-ink">{e.title}</span>
              <span className="mt-1 block text-sm">{e.what}</span>
            </button>
          );
        })}
      </div>

      <div id="lab-panel" role="tabpanel" aria-labelledby={`lab-tab-${entry.id}`} className="mt-6 rounded-card bg-white p-5 sm:p-8">
        <div className="mb-8 grid gap-6 border-b border-line pb-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h3 className="text-2xl sm:text-3xl">{entry.title}</h3>
            <p className={cx("mt-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold text-ink", tone.bg)}>{entry.kind}</p>
            <dl className="mt-5 space-y-3 text-sm sm:text-base">
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-ink">Problem it addresses</dt>
                <dd>{entry.problem}</dd>
              </div>
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-ink">How it works</dt>
                <dd>{entry.how}</dd>
              </div>
            </dl>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-ink">What I implemented</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm sm:text-base">
              {entry.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="mt-4">
              <TagList items={entry.technologies} label="Technologies used" />
            </div>
          </div>
        </div>
        <entry.Component key={entry.id} />
      </div>
    </Section>
  );
}

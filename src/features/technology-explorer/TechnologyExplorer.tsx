import { useState } from "react";
import { cx } from "../../lib/utils";
import { toneClasses } from "../../lib/tones";
import { categories, techById, techsIn, type CategoryId } from "./data";

export function TechnologyExplorer() {
  const [cat, setCat] = useState<CategoryId>("frontend");
  const [techId, setTechId] = useState("react");
  const list = techsIn(cat);
  const tech = techById(techId) ?? list[0];
  const category = categories.find((c) => c.id === cat)!;
  const tone = toneClasses[category.tone];

  const pickCategory = (id: CategoryId) => {
    setCat(id);
    setTechId(techsIn(id)[0].id);
  };

  const jump = (id: string) => {
    const target = techById(id);
    if (!target) return;
    setCat(target.category);
    setTechId(id);
  };

  return (
    <div>
      <div role="tablist" aria-label="Technology categories" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === cat}
            aria-controls="explorer-panel"
            onClick={() => pickCategory(c.id)}
            className={cx(
              "min-h-11 rounded-ui border px-4 text-sm font-bold transition-colors",
              c.id === cat ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div id="explorer-panel" role="tabpanel" aria-labelledby={`tab-${cat}`} className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <ul aria-label={`${category.label} technologies`} className="flex flex-wrap content-start gap-2 lg:flex-col lg:flex-nowrap">
          {list.map((x) => (
            <li key={x.id}>
              <button
                type="button"
                aria-pressed={x.id === tech.id}
                onClick={() => setTechId(x.id)}
                className={cx(
                  "flex min-h-11 w-full items-center justify-between gap-3 rounded-ui border px-4 text-left text-sm font-bold transition-colors",
                  x.id === tech.id ? `${tone.bg} border-brand text-ink` : "border-line bg-white text-ink hover:border-brand",
                )}
              >
                {x.name}
                <span className={cx("shrink-0 text-[11px] font-bold uppercase tracking-wider", x.status === "learning" ? "text-sky-deep" : "text-mint-deep")}>
                  {x.status === "learning" ? "Learning" : "Practical"}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <article key={tech.id} className={cx("reveal rounded-card p-6 sm:p-8", tone.bg)} aria-live="polite">
          <p className={cx("text-xs font-extrabold uppercase tracking-[0.14em]", tone.deep)}>{category.label}</p>
          <h3 className="mt-2 text-2xl">{tech.name}</h3>
          <p className="mt-1 inline-block rounded-ui bg-white px-2.5 py-1 text-xs font-bold text-ink">
            {tech.status === "learning" ? "Currently learning: prototype level" : "Practical experience"}
          </p>
          <dl className="mt-5 space-y-4 text-sm sm:text-base">
            {[
              ["What it is", tech.what],
              ["What problem it solves", tech.solves],
              ["Where it fits", tech.fits],
              ["Example business use", tech.useCase],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-ink">{k}</dt>
                <dd className="mt-0.5 text-ink/80">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-ink">Related</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {tech.related.map((r) => (
                <li key={r}>
                  <button type="button" onClick={() => jump(r)} className="min-h-9 rounded-ui border border-ink/15 bg-white px-3 text-xs font-bold text-ink hover:border-brand hover:text-brand">
                    {techById(r)?.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}

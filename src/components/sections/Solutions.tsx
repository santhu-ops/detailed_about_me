import { solutions } from "../../data/solutions";
import { cx } from "../../lib/utils";
import { toneClasses } from "../../lib/tones";
import { Section, SectionHeader } from "../common/Section";
import { TagList } from "../common/Tag";

// Bento spans on large screens (6-column grid).
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Solutions() {
  return (
    <Section id="solutions" tone="warm" labelledBy="solutions-title">
      <SectionHeader
        id="solutions-title"
        eyebrow="Solutions"
        title="What I can build for your business"
        intro="Each starts with the problem you have, not a technology. Cards marked Emerging cover areas I am still learning and prototyping."
      />
      <ul className="grid gap-4 lg:grid-cols-6">
        {solutions.map((s, i) => {
          const tone = toneClasses[s.tone];
          return (
            <li key={s.id} className={cx("lift flex flex-col rounded-card p-6 sm:p-7", tone.bg, spans[i])}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl sm:text-2xl">{s.title}</h3>
                <span className={cx("shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider", tone.deep)}>
                  {s.maturity === "emerging" ? "Emerging" : "Practical"}
                </span>
              </div>
              <p className="mt-3 text-ink/80">
                <span className={cx("font-extrabold", tone.deep)}>Solves: </span>
                {s.problem}
              </p>
              <div className="mt-4">
                <p className={cx("text-xs font-extrabold uppercase tracking-wider", tone.deep)}>What I can build</p>
                <ul className="mt-2 grid gap-x-4 gap-y-1 text-sm text-ink sm:grid-cols-2">
                  {s.build.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className={cx("mt-2 size-1.5 shrink-0 rounded-full", tone.solid)} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-ink/80">
                <span className={cx("font-extrabold", tone.deep)}>You get: </span>
                {s.benefit}
              </p>
              <div className="mt-5">
                <TagList items={s.technologies} label={`${s.title} technologies`} />
              </div>
              {s.note && <p className="mt-4 text-sm font-semibold text-ink/80">{s.note}</p>}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

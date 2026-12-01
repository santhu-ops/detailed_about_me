import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { publishedProjects } from "../../data/projects";
import { cx, externalProps } from "../../lib/utils";
import { filterOptions, filterProjects } from "../../lib/projectFilters";
import { toneClasses } from "../../lib/tones";
import type { Project, ProjectFilter } from "../../types";
import { ProjectVisual } from "../illustrations/ProjectVisual";
import { Section, SectionHeader } from "../common/Section";
import { TagList } from "../common/Tag";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink">{label}</h4>
      <div className="mt-1 text-sm sm:text-base">{children}</div>
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[90vh] rounded-card border border-line bg-white p-0 text-muted backdrop:bg-ink/40"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className={cx("text-xs font-extrabold uppercase tracking-[0.14em]", toneClasses[project.tone].deep)}>{project.category}</p>
              <h3 id="dialog-title" className="mt-2 text-2xl sm:text-3xl">
                {project.name}
              </h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Close project details" className="grid size-11 shrink-0 place-items-center rounded-ui border border-line text-ink hover:border-brand">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-hidden rounded-card">
            <ProjectVisual kind={project.visual} label={`Concept illustration for ${project.name}`} />
          </div>
          <p className="mt-2 text-xs font-medium">Concept illustration · fictional data · not a screenshot</p>
          <div className="mt-6 space-y-5">
            <Detail label="Status">{project.statusLabel}</Detail>
            <Detail label="Business problem">{project.problem}</Detail>
            <Detail label="Solution">{project.solution}</Detail>
            <Detail label="My contribution">{project.contribution}</Detail>
            <Detail label="Key functionality">
              <ul className="list-disc space-y-1 pl-5">
                {project.functionality.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Detail>
            {project.technologies.length > 0 && <TagList items={project.technologies} label="Technologies" />}
            <div className="flex flex-wrap gap-3 pt-1">
              {project.labId && (
                <a href={`#lab/${project.labId}`} onClick={onClose} className="inline-flex min-h-11 items-center rounded-ui bg-brand px-5 text-sm font-bold text-white hover:bg-brand-hover">
                  Open the working demo
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} className="inline-flex min-h-11 items-center rounded-ui border-2 border-ink px-5 text-sm font-bold text-ink hover:border-brand" {...externalProps}>
                  GitHub repository<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} className="inline-flex min-h-11 items-center rounded-ui border-2 border-ink px-5 text-sm font-bold text-ink hover:border-brand" {...externalProps}>
                  Live demo<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectFilter>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const shown = filterProjects(publishedProjects, filter);

  return (
    <Section id="projects" tone="warm" labelledBy="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow="Projects"
        title="Selected work and demos"
        intro="Independent demos you can use right now, plus other projects. Images are concept illustrations with fictional data, not screenshots."
      />

      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filterOptions.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cx("min-h-11 rounded-full border px-4 text-sm font-bold transition-colors", filter === f.id ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand")}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} projects
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const tone = toneClasses[p.tone];
          return (
            <li key={p.id} className="lift flex flex-col overflow-hidden rounded-card border border-line bg-white">
              <ProjectVisual kind={p.visual} label={`Concept illustration for ${p.name}`} />
              <div className="flex flex-1 flex-col p-5">
                <p className={cx("text-[11px] font-extrabold uppercase tracking-[0.12em]", tone.deep)}>{p.category}</p>
                <h3 className="mt-2 text-lg">{p.name}</h3>
                <p className="mt-2 text-sm">{p.summary}</p>
                <p className={cx("mt-3 inline-block self-start rounded-full px-2.5 py-1 text-[11px] font-bold text-ink", tone.bg)}>{p.statusLabel}</p>
                <div className="mt-4">
                  <TagList items={p.technologies.slice(0, 4)} label={`${p.name} technologies`} />
                </div>
                <button type="button" onClick={() => setOpen(p)} className="mt-5 min-h-11 self-start text-sm font-extrabold text-brand underline decoration-2 underline-offset-4 hover:text-brand-hover">
                  View case study<span className="sr-only">: {p.name}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}

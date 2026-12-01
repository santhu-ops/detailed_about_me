import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment, useState } from "react";
import { cx } from "../../lib/utils";
import { toneClasses } from "../../lib/tones";
import { diagrams } from "./data";

export function ArchitectureExplorer() {
  const [diagramId, setDiagramId] = useState<"fullstack" | "ai">("fullstack");
  const [nodeId, setNodeId] = useState<string>("ui");
  const diagram = diagrams.find((d) => d.id === diagramId)!;
  const node = diagram.nodes.find((n) => n.id === nodeId) ?? diagram.nodes[0];
  const tone = toneClasses[diagram.tone];

  const pickDiagram = (id: "fullstack" | "ai") => {
    setDiagramId(id);
    setNodeId(diagrams.find((d) => d.id === id)!.nodes[0].id);
  };

  return (
    <div>
      <div role="tablist" aria-label="Architecture diagrams" className="flex flex-wrap gap-2">
        {diagrams.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={`arch-tab-${d.id}`}
            aria-selected={d.id === diagramId}
            aria-controls="arch-panel"
            onClick={() => pickDiagram(d.id)}
            className={cx("min-h-11 rounded-ui border px-4 text-sm font-bold transition-colors", d.id === diagramId ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand")}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div id="arch-panel" role="tabpanel" aria-labelledby={`arch-tab-${diagramId}`} className="mt-6">
        <ol aria-label={`${diagram.label} architecture, select a step to learn more`} className="flex flex-col items-stretch gap-1.5 lg:flex-row lg:items-center lg:gap-2">
          {diagram.nodes.map((n, i) => (
            <Fragment key={n.id}>
              <li className="lg:flex-1">
                <button
                  type="button"
                  aria-pressed={n.id === node.id}
                  onClick={() => setNodeId(n.id)}
                  className={cx(
                    "lift flex min-h-16 w-full items-center gap-3 rounded-card border px-4 py-3 text-left font-bold lg:flex-col lg:justify-center lg:text-center",
                    n.id === node.id ? `${tone.bg} border-brand text-ink` : "border-line bg-white text-ink hover:border-brand",
                  )}
                >
                  <span className={cx("text-xs", tone.deep)} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm">{n.label}</span>
                </button>
              </li>
              {i < diagram.nodes.length - 1 && (
                <li aria-hidden="true" className="flex justify-center text-brand">
                  <ArrowDown className="size-4 lg:hidden" />
                  <ArrowRight className="hidden size-4 lg:block" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>

        <div key={`${diagramId}-${node.id}`} className={cx("reveal mt-5 rounded-card p-6", tone.bg)} aria-live="polite">
          <h3 className="text-xl">{node.label}</h3>
          <p className="mt-2 text-ink/80">{node.purpose}</p>
          <p className="mt-3 text-sm">
            <strong className="text-ink">Typical tools: </strong>
            <span className="text-ink/80">{node.examples}</span>
          </p>
        </div>
        <p className="mt-4 text-xs font-medium">{diagram.caption}</p>
      </div>
    </div>
  );
}

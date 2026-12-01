import { budgets, complexities, featureOptions, projectTypes, timelines } from "./data";

export interface PlannerState {
  typeId: string | null;
  featureIds: string[];
  complexityId: string;
  timelineId: string;
  budgetId: string;
  notes: string;
}

export const initialPlannerState: PlannerState = {
  typeId: null,
  featureIds: [],
  complexityId: "standard",
  timelineId: "flexible",
  budgetId: "none",
  notes: "",
};

export interface Brief {
  typeLabel: string;
  features: string[];
  stack: string[];
  minWeeks: number;
  maxWeeks: number;
  scopeSize: "Small" | "Medium" | "Large";
  considerations: string[];
  nextSteps: string[];
  text: string;
}

export const DISCLAIMER =
  "This brief is preliminary. It is not a quotation, a price, or a commitment to deliver by any date. Scope, timeline, and cost are confirmed only after a requirements discussion.";

const unique = <T,>(items: T[]) => Array.from(new Set(items));
const roundHalf = (n: number) => Math.max(0.5, Math.round(n * 2) / 2);

const TIMELINE_MAX_WEEKS: Record<string, number> = { asap: 2, "1m": 4, "2m": 8 };

export function toggleFeature(state: PlannerState, id: string): PlannerState {
  const has = state.featureIds.includes(id);
  return { ...state, featureIds: has ? state.featureIds.filter((f) => f !== id) : [...state.featureIds, id] };
}

/** Deterministic: the same selections always produce the same brief. Returns null until a type is chosen. */
export function buildBrief(state: PlannerState): Brief | null {
  const type = projectTypes.find((t) => t.id === state.typeId);
  if (!type) return null;

  const features = featureOptions.filter((f) => state.featureIds.includes(f.id));
  const complexity = complexities.find((c) => c.id === state.complexityId) ?? complexities[1];
  const timeline = timelines.find((t) => t.id === state.timelineId) ?? timelines[timelines.length - 1];
  const budget = budgets.find((b) => b.id === state.budgetId) ?? budgets[0];

  const rawWeeks = (type.baseWeeks + features.reduce((s, f) => s + f.weeks, 0)) * complexity.multiplier;
  const minWeeks = roundHalf(rawWeeks * 0.8);
  const maxWeeks = Math.max(minWeeks + 0.5, roundHalf(rawWeeks * 1.3));
  const scopeSize = maxWeeks <= 3 ? "Small" : maxWeeks <= 8 ? "Medium" : "Large";

  const stack = unique([...type.stack, ...features.flatMap((f) => f.stack)]);
  const considerations = unique([...type.considerations, ...features.map((f) => f.consideration)]);

  const limit = TIMELINE_MAX_WEEKS[timeline.id];
  if (limit !== undefined && minWeeks > limit) {
    considerations.push(`Your preferred timeline (${timeline.label.toLowerCase()}) is shorter than the indicative effort, so the scope may need to be phased`);
  }

  const nextSteps = [
    "Send this brief by email",
    "Short call to confirm goals and priorities",
    "Written scope with deliverables and acceptance criteria",
    "Agree timeline and cost, then start",
  ];

  const lines = [
    "PROJECT BRIEF (preliminary)",
    "",
    `Project type: ${type.label}`,
    `Requested features: ${features.length ? features.map((f) => f.label).join(", ") : "None selected"}`,
    `Complexity: ${complexity.label}`,
    `Preferred timeline: ${timeline.label}`,
    `Budget: ${budget.label}`,
    "",
    `Suggested technology stack: ${stack.join(", ")}`,
    `Indicative scope: ${scopeSize}, roughly ${minWeeks}-${maxWeeks} weeks of development effort`,
    "",
    "Technical considerations:",
    ...considerations.map((c) => `- ${c}`),
    "",
    "Additional requirements:",
    state.notes.trim() || "None provided",
    "",
    "Suggested next steps:",
    ...nextSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
    DISCLAIMER,
  ];

  return {
    typeLabel: type.label,
    features: features.map((f) => f.label),
    stack,
    minWeeks,
    maxWeeks,
    scopeSize,
    considerations,
    nextSteps,
    text: lines.join("\n"),
  };
}

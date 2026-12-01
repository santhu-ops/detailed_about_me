import { describe, expect, it } from "vitest";
import { buildBrief, DISCLAIMER, initialPlannerState, toggleFeature, type PlannerState } from "./brief";

describe("project planner brief", () => {
  it("returns null until a project type is chosen", () => {
    expect(buildBrief(initialPlannerState)).toBeNull();
  });

  it("includes the selected type, features and merged stack", () => {
    let s: PlannerState = { ...initialPlannerState, typeId: "fullstack" };
    s = toggleFeature(s, "auth");
    s = toggleFeature(s, "database");
    const brief = buildBrief(s)!;
    expect(brief.typeLabel).toBe("Full-stack application");
    expect(brief.features).toEqual(["Authentication", "Database"]);
    expect(brief.stack).toContain("JWT");
    expect(brief.stack).toContain("Express.js");
    expect(brief.text).toContain("Requested features: Authentication, Database");
  });

  it("toggleFeature adds and removes without mutating", () => {
    const a = toggleFeature(initialPlannerState, "api");
    expect(a.featureIds).toEqual(["api"]);
    expect(initialPlannerState.featureIds).toEqual([]);
    expect(toggleFeature(a, "api").featureIds).toEqual([]);
  });

  it("is deterministic and scales with complexity and features", () => {
    const base = { ...initialPlannerState, typeId: "admin" };
    expect(buildBrief(base)!.text).toBe(buildBrief(base)!.text);
    const simple = buildBrief({ ...base, complexityId: "simple" })!;
    const advanced = buildBrief({ ...base, complexityId: "advanced", featureIds: ["auth", "reporting"] })!;
    expect(advanced.maxWeeks).toBeGreaterThan(simple.maxWeeks);
    expect(simple.minWeeks).toBeLessThan(simple.maxWeeks);
  });

  it("warns when the timeline is shorter than the indicative effort", () => {
    const brief = buildBrief({ ...initialPlannerState, typeId: "fullstack", complexityId: "advanced", timelineId: "asap" })!;
    expect(brief.considerations.some((c) => c.includes("phased"))).toBe(true);
  });

  it("always carries the not-a-quotation disclaimer and the user's notes", () => {
    const brief = buildBrief({ ...initialPlannerState, typeId: "ai", notes: "Search our PDFs" })!;
    expect(brief.text).toContain(DISCLAIMER);
    expect(brief.text).toContain("Search our PDFs");
    expect(brief.considerations.join(" ")).toContain("Prototype");
  });
});

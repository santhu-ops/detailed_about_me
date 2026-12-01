import { describe, expect, it } from "vitest";
import { scenarios, STEP_NAMES } from "./scenarios";
import { initialSim, simReducer, type SimState } from "./simulation";

describe("AI workflow simulation state", () => {
  it("starts idle with nothing revealed", () => {
    expect(initialSim).toMatchObject({ status: "idle", step: -1 });
  });

  it("start reveals the first step and begins running", () => {
    expect(simReducer(initialSim, { type: "start" })).toMatchObject({ status: "running", step: 0 });
  });

  it("advances one step at a time and completes on the last step", () => {
    let s: SimState = simReducer(initialSim, { type: "start" });
    const seen = [s.step];
    while (s.status !== "complete") {
      s = simReducer(s, { type: "advance" });
      seen.push(s.step);
    }
    expect(seen).toEqual([0, 1, 2, 3, 4, 5]);
    expect(s.step).toBe(STEP_NAMES.length - 1);
  });

  it("does not advance past complete", () => {
    const done: SimState = { scenarioId: scenarios[0].id, status: "complete", step: 5 };
    expect(simReducer(done, { type: "advance" })).toBe(done);
  });

  it("manual stepping from idle starts the run", () => {
    expect(simReducer(initialSim, { type: "advance" })).toMatchObject({ status: "running", step: 0 });
  });

  it("reset returns to idle but keeps the scenario", () => {
    const mid: SimState = { scenarioId: scenarios[2].id, status: "running", step: 3 };
    expect(simReducer(mid, { type: "reset" })).toEqual({ scenarioId: scenarios[2].id, status: "idle", step: -1 });
  });

  it("selecting a scenario resets progress; unknown ids are ignored", () => {
    const mid: SimState = { scenarioId: scenarios[0].id, status: "running", step: 3 };
    expect(simReducer(mid, { type: "select", scenarioId: scenarios[1].id })).toEqual({ scenarioId: scenarios[1].id, status: "idle", step: -1 });
    expect(simReducer(mid, { type: "select", scenarioId: "nope" })).toBe(mid);
  });

  it("start is ignored while running", () => {
    const mid: SimState = { scenarioId: scenarios[0].id, status: "running", step: 2 };
    expect(simReducer(mid, { type: "start" })).toBe(mid);
  });
});

describe("scenario data", () => {
  it("every scenario has six steps, a chosen tool, and validation checks", () => {
    for (const sc of scenarios) {
      expect(sc.steps).toHaveLength(STEP_NAMES.length);
      expect(sc.steps[2].tools?.some((t) => t.chosen)).toBe(true);
      expect(sc.steps[4].checks?.length).toBeGreaterThan(0);
    }
  });
});

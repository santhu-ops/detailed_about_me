import { scenarios, STEP_NAMES } from "./scenarios";

export type Status = "idle" | "running" | "complete";

export interface SimState {
  scenarioId: string;
  status: Status;
  /** Index of the last revealed step. -1 means nothing is revealed yet. */
  step: number;
}

export type SimAction =
  | { type: "select"; scenarioId: string }
  | { type: "start" }
  | { type: "advance" }
  | { type: "reset" };

const LAST = STEP_NAMES.length - 1;

export const initialSim: SimState = { scenarioId: scenarios[0].id, status: "idle", step: -1 };

export function simReducer(state: SimState, action: SimAction): SimState {
  switch (action.type) {
    case "select":
      // Changing scenario always returns to a clean idle state.
      return scenarios.some((s) => s.id === action.scenarioId) ? { scenarioId: action.scenarioId, status: "idle", step: -1 } : state;
    case "start":
      return state.status === "idle" ? { ...state, status: "running", step: 0 } : state;
    case "advance": {
      if (state.status === "complete") return state;
      // Manual stepping from idle starts the run.
      const step = Math.min(LAST, state.step + 1);
      return { ...state, step, status: step === LAST ? "complete" : "running" };
    }
    case "reset":
      return { ...state, status: "idle", step: -1 };
  }
}

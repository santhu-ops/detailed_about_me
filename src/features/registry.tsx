import type { ComponentType } from "react";
import type { Tone } from "../types";
import { AiWorkflow } from "./ai-workflow/AiWorkflow";
import { AnalyticsDashboard } from "./analytics-dashboard/AnalyticsDashboard";
import { ProjectPlanner } from "./project-planner/ProjectPlanner";

export type LabKind = "Working application" | "Simulation" | "Demonstration";

/**
 * Developer Lab registry. To add an application, build it in src/features/<name>/,
 * then add one entry here and a matching entry in src/data/projects.ts (optional).
 * See docs/DEVELOPER_LAB.md.
 */
export interface LabEntry {
  id: string;
  title: string;
  tone: Tone;
  kind: LabKind;
  what: string;
  problem: string;
  how: string;
  built: string[];
  technologies: string[];
  Component: ComponentType;
}

export const labEntries: LabEntry[] = [
  {
    id: "planner",
    title: "Interactive Project Planner",
    tone: "lavender",
    kind: "Working application",
    what: "Turns a few selections into a structured, preliminary project brief.",
    problem: "Clients often find it hard to describe what they need.",
    how: "Your choices feed a deterministic function that merges stacks, adds up indicative effort, and lists considerations. Nothing is sent anywhere.",
    built: ["Guided selections", "Brief generator with unit tests", "Copy, .txt download, prefilled email"],
    technologies: ["React", "TypeScript", "Vitest"],
    Component: ProjectPlanner,
  },
  {
    id: "dashboard",
    title: "Business Analytics Dashboard",
    tone: "mint",
    kind: "Working application",
    what: "A sales dashboard over a fictional dataset, with filters, KPIs, charts, a sortable table, and CSV export.",
    problem: "Owners need to slice sales data quickly.",
    how: "One filtered list of orders feeds every KPI, chart, and table row, so they always agree. A seeded generator produces the same 600 sample orders each time.",
    built: ["Date, category, and region filters", "SVG charts without a chart library", "Calculation tests that check totals agree"],
    technologies: ["React", "TypeScript", "SVG", "Vitest"],
    Component: AnalyticsDashboard,
  },
  {
    id: "ai",
    title: "AI Workflow Playground",
    tone: "sky",
    kind: "Simulation",
    what: "A step-by-step simulation of how a tool-using AI workflow handles four example requests.",
    problem: "Agent architectures are hard to explain without showing them.",
    how: "A small state machine reveals each stage using fixed sample data. No AI model is called, so it is an educational simulation, not a working agent.",
    built: ["Four scenarios", "Tool selection and validation views", "State machine with unit tests"],
    technologies: ["React", "TypeScript", "State machine"],
    Component: AiWorkflow,
  },
];

import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import { filterOptions, filterProjects } from "./projectFilters";

describe("project filters", () => {
  it("never returns draft projects", () => {
    for (const f of filterOptions) {
      expect(filterProjects(projects, f.id).every((p) => p.status === "published")).toBe(true);
    }
    expect(filterProjects(projects, "all").some((p) => p.id === "lms" || p.id === "qc")).toBe(false);
  });

  it("every filter returns at least one project", () => {
    for (const f of filterOptions) expect(filterProjects(projects, f.id).length, f.id).toBeGreaterThan(0);
  });

  it("filters by tag", () => {
    expect(filterProjects(projects, "demo").map((p) => p.id).sort()).toEqual(["ai-playground", "analytics-dashboard", "project-planner"]);
    expect(filterProjects(projects, "ai").map((p) => p.id)).toEqual(["ai-playground"]);
  });

  it("demo projects point at a Developer Lab entry, and others do not invent links", () => {
    for (const p of projects.filter((x) => x.filters.includes("demo"))) expect(p.labId).toBeTruthy();
    expect(projects.every((p) => !p.repoUrl && !p.demoUrl)).toBe(true);
  });
});

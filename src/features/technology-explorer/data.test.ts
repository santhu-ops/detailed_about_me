import { describe, expect, it } from "vitest";
import { categories, techById, technologies, techsIn } from "./data";

describe("technology explorer data", () => {
  it("has unique ids and every related id exists", () => {
    const ids = technologies.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const x of technologies) for (const r of x.related) expect(techById(r), `${x.id} -> ${r}`).toBeDefined();
  });

  it("every category has at least one technology", () => {
    for (const c of categories) expect(techsIn(c.id).length).toBeGreaterThan(0);
  });

  it("AI and agentic technologies are all marked as learning, never practical", () => {
    expect(techsIn("ai").every((x) => x.status === "learning")).toBe(true);
  });
});

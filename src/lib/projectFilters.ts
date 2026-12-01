import type { Project, ProjectFilter } from "../types";

export const filterOptions: { id: "all" | ProjectFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "web", label: "Web Applications" },
  { id: "data", label: "Data Analytics" },
  { id: "ai", label: "AI & Automation" },
  { id: "demo", label: "Interactive Demos" },
];

/** Draft projects are never returned, whatever the filter. */
export function filterProjects(projects: Project[], filter: "all" | ProjectFilter): Project[] {
  return projects.filter((p) => p.status === "published" && (filter === "all" || p.filters.includes(filter)));
}

export interface SocialLink {
  label: string;
  href: string;
  /** Set to false to hide a profile link until it is verified. */
  visible: boolean;
}

export type Tone = "lavender" | "sky" | "mint" | "peach" | "pink";

export type Maturity = "practical" | "emerging";

export interface Solution {
  id: string;
  title: string;
  tone: Tone;
  problem: string;
  build: string[];
  benefit: string;
  technologies: string[];
  maturity: Maturity;
  note?: string;
}

export type ProjectFilter = "full-stack" | "web" | "data" | "ai" | "demo";

export interface Project {
  id: string;
  name: string;
  category: string;
  tone: Tone;
  filters: ProjectFilter[];
  /** "published" is rendered, "draft" is kept in data but never rendered. */
  status: "published" | "draft";
  /** Human-readable status shown on the card. */
  statusLabel: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  functionality: string[];
  /** Illustration key used for the project image. */
  visual: "dashboard" | "planner" | "ai" | "sales" | "cloud" | "retail";
  /** Developer Lab entry this project opens, if it is an interactive demo. */
  labId?: string;
  repoUrl?: string;
  demoUrl?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

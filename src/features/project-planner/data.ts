export interface Option {
  id: string;
  label: string;
}

export interface ProjectType extends Option {
  stack: string[];
  baseWeeks: number;
  considerations: string[];
}

export interface FeatureOption extends Option {
  stack: string[];
  weeks: number;
  consideration: string;
}

export const projectTypes: ProjectType[] = [
  {
    id: "website",
    label: "Business website",
    stack: ["React", "TypeScript", "Tailwind CSS", "Static hosting"],
    baseWeeks: 1.5,
    considerations: ["Content and imagery need to be supplied before build", "SEO basics and accessibility are part of the build"],
  },
  {
    id: "fullstack",
    label: "Full-stack application",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "REST API"],
    baseWeeks: 5,
    considerations: ["Requirements and data model should be agreed before development", "Delivered in phases so you can review early"],
  },
  {
    id: "admin",
    label: "Admin dashboard",
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    baseWeeks: 3,
    considerations: ["Roles and permissions need to be defined", "Existing data sources must be accessible"],
  },
  {
    id: "analytics",
    label: "Analytics dashboard",
    stack: ["Power BI or React charts", "SQL", "Python / Pandas for preparation"],
    baseWeeks: 2.5,
    considerations: ["Data quality and access determine the schedule", "KPI definitions should be agreed up front"],
  },
  {
    id: "automation",
    label: "Workflow automation",
    stack: ["Python", "Pandas", "REST APIs"],
    baseWeeks: 1.5,
    considerations: ["Works best for well-defined, repeatable processes", "Sample inputs and expected outputs are needed"],
  },
  {
    id: "ai",
    label: "AI prototype",
    stack: ["TypeScript or Python", "LLM API", "Prompt engineering"],
    baseWeeks: 3,
    considerations: [
      "Prototype-oriented: an emerging area for me, scoped as a proof of concept, not production",
      "Model output should be validated and reviewed by a person",
    ],
  },
  {
    id: "improve",
    label: "Existing application improvement",
    stack: ["Your current stack", "Git"],
    baseWeeks: 1,
    considerations: ["Starts with a short diagnosis of the existing code", "Repository access is required"],
  },
];

export const featureOptions: FeatureOption[] = [
  { id: "responsive", label: "Responsive design", stack: ["Tailwind CSS"], weeks: 0.5, consideration: "Tested at phone, tablet, and desktop widths" },
  { id: "auth", label: "Authentication", stack: ["JWT"], weeks: 1, consideration: "Sign-in, session handling, and role checks need a security review" },
  { id: "database", label: "Database", stack: ["SQL Server or MongoDB"], weeks: 1.5, consideration: "Data model and backup approach to be agreed" },
  { id: "admin", label: "Admin panel", stack: ["Role-based UI"], weeks: 1.5, consideration: "Who can see and change what must be defined" },
  { id: "reporting", label: "Reporting", stack: ["Charts", "CSV export"], weeks: 1, consideration: "Report definitions and filters to be confirmed" },
  { id: "api", label: "API integration", stack: ["REST APIs"], weeks: 1, consideration: "Third-party API access, limits, and documentation are required" },
  { id: "uploads", label: "File uploads", stack: ["Storage service"], weeks: 1, consideration: "File size limits, types, and storage location to be decided" },
  { id: "automation", label: "Automation", stack: ["Python scripts"], weeks: 1, consideration: "Scheduling and error handling to be defined" },
  { id: "ai", label: "AI integration", stack: ["LLM API"], weeks: 1.5, consideration: "Prototype-level AI feature; output validation and costs of the model provider apply" },
  { id: "deployment", label: "Deployment", stack: ["Hosting", "CI build"], weeks: 0.5, consideration: "Hosting plan and domain are the client's choice and cost" },
];

export const complexities: (Option & { multiplier: number; hint: string })[] = [
  { id: "simple", label: "Simple", multiplier: 0.8, hint: "Few screens, clear requirements" },
  { id: "standard", label: "Standard", multiplier: 1, hint: "Typical business application" },
  { id: "advanced", label: "Advanced", multiplier: 1.5, hint: "Many roles, rules, or integrations" },
];

export const timelines: Option[] = [
  { id: "asap", label: "As soon as possible" },
  { id: "1m", label: "Within 1 month" },
  { id: "2m", label: "Within 2 months" },
  { id: "3m", label: "3 months or more" },
  { id: "flexible", label: "Flexible" },
];

export const budgets: Option[] = [
  { id: "none", label: "Prefer to discuss" },
  { id: "s", label: "Small project" },
  { id: "m", label: "Medium project" },
  { id: "l", label: "Larger project" },
];

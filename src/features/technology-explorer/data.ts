import type { Tone } from "../../types";

export type CategoryId = "frontend" | "backend" | "databases" | "bi" | "automation" | "ai" | "tools";
export type Status = "practical" | "learning";

export interface Category {
  id: CategoryId;
  label: string;
  tone: Tone;
}

export interface Tech {
  id: string;
  name: string;
  category: CategoryId;
  status: Status;
  what: string;
  solves: string;
  fits: string;
  useCase: string;
  related: string[]; // tech ids
}

export const categories: Category[] = [
  { id: "frontend", label: "Frontend", tone: "lavender" },
  { id: "backend", label: "Backend", tone: "peach" },
  { id: "databases", label: "Databases", tone: "pink" },
  { id: "bi", label: "Business Intelligence", tone: "mint" },
  { id: "automation", label: "Automation", tone: "peach" },
  { id: "ai", label: "AI & Agentic AI", tone: "sky" },
  { id: "tools", label: "Development & Deployment", tone: "lavender" },
];

const t = (id: string, name: string, category: CategoryId, status: Status, what: string, solves: string, fits: string, useCase: string, related: string[]): Tech => ({ id, name, category, status, what, solves, fits, useCase, related });

export const technologies: Tech[] = [
  t("react", "React", "frontend", "practical", "A JavaScript library for building interfaces from reusable components.", "Keeps complex, changing screens organised and fast to update.", "The user interface layer.", "A customer portal where orders update without reloading the page.", ["typescript", "tailwind", "nextjs"]),
  t("nextjs", "Next.js", "frontend", "practical", "A React framework with routing and server rendering.", "Adds structure, routing, and server features to React apps.", "Interface layer with optional server rendering.", "A multi-page business site that must load quickly and be searchable.", ["react", "typescript"]),
  t("typescript", "TypeScript", "frontend", "practical", "JavaScript with types that catch mistakes before the code runs.", "Fewer runtime bugs and safer refactoring in larger codebases.", "Across frontend and Node.js backend code.", "Keeping a growing admin dashboard maintainable.", ["react", "nodejs"]),
  t("tailwind", "Tailwind CSS", "frontend", "practical", "A utility-first CSS framework.", "Consistent, responsive styling without large custom stylesheets.", "Styling layer of the interface.", "A responsive dashboard that looks consistent on phone and desktop.", ["react", "css"]),
  t("css", "HTML5 and CSS3", "frontend", "practical", "The core languages of web pages and their styling.", "Accessible, semantic, responsive structure and layout.", "Foundation of every web interface.", "A landing page that works on any screen and with a keyboard.", ["tailwind", "javascript"]),
  t("redux", "Redux Toolkit and Saga", "frontend", "practical", "Predictable shared state for large React apps, with Saga handling side effects.", "Keeps data flow understandable when many screens share state.", "Application state inside the interface.", "A data-heavy screen where many components depend on the same records.", ["react", "aggrid"]),
  t("aggrid", "AG Grid", "frontend", "practical", "A feature-rich data grid component.", "Sorting, filtering, and editing of large tables.", "Data-heavy screens.", "Reviewing and correcting thousands of records.", ["react", "redux"]),

  t("nodejs", "Node.js", "backend", "practical", "JavaScript running on the server.", "One language across the frontend and backend.", "The application and API layer.", "A backend that serves data to a React dashboard.", ["express", "rest", "typescript"]),
  t("express", "Express.js", "backend", "practical", "A minimal web framework for Node.js.", "Quickly building routes and APIs.", "The API layer.", "Endpoints for orders, customers, and reports.", ["nodejs", "rest", "jwt"]),
  t("rest", "REST APIs", "backend", "practical", "A common style for exposing and consuming data over HTTP.", "Lets separate systems exchange data reliably.", "Between frontend, backend, and third-party services.", "Connecting a dashboard to a payments or CRM service.", ["express", "jwt"]),
  t("jwt", "JWT authentication", "backend", "practical", "Signed tokens that prove a user is signed in.", "Secure sign-in and role-based access.", "Authentication in the API layer.", "Letting managers and staff see different screens.", ["express", "rest"]),

  t("sqlserver", "SQL Server", "databases", "practical", "A relational database from Microsoft.", "Reliable storage for structured business data.", "The data layer.", "Orders and customers with strict relationships.", ["sql", "powerbi"]),
  t("mongodb", "MongoDB", "databases", "practical", "A document database.", "Flexible storage when records vary in shape.", "The data layer.", "Storing sales activity with varying fields.", ["nodejs", "express"]),
  t("sql", "SQL and data modelling", "databases", "practical", "The language for querying relational data, and the design of tables.", "Accurate, fast answers to business questions.", "Data and reporting layers.", "Monthly revenue by region from raw orders.", ["sqlserver", "powerbi", "pandas"]),

  t("powerbi", "Power BI", "bi", "practical", "Microsoft's business analytics tool.", "Interactive dashboards from business data.", "Reporting layer.", "A sales dashboard for management reviews.", ["dax", "powerquery", "sql"]),
  t("dax", "DAX", "bi", "practical", "The formula language of Power BI.", "Calculations such as year-over-year and running totals.", "Inside the reporting model.", "Comparing this month to the same month last year.", ["powerbi", "powerquery"]),
  t("powerquery", "Power Query", "bi", "practical", "A tool for cleaning and shaping data before analysis.", "Turns messy exports into analysis-ready tables.", "Between source data and the report.", "Combining several spreadsheets into one model.", ["powerbi", "pandas"]),
  t("domo", "Domo", "bi", "practical", "A cloud business intelligence platform.", "Shared dashboards and data connections.", "Reporting layer.", "A shared KPI board for a team.", ["powerbi", "sql"]),

  t("python", "Python", "automation", "practical", "A general-purpose programming language.", "Automating repetitive tasks and processing data.", "Scripts and data pipelines.", "Turning a weekly manual report into a script.", ["pandas", "rest"]),
  t("pandas", "Pandas", "automation", "practical", "A Python library for working with tabular data.", "Cleaning, joining, and summarising spreadsheets quickly.", "Data processing.", "Merging monthly sales files and calculating totals.", ["python", "powerquery"]),
  t("javascript", "JavaScript", "automation", "practical", "The language of the web.", "Interactivity in the browser and scripting on the server.", "Interface and scripting.", "Small integrations between web services.", ["typescript", "nodejs"]),

  t("llm", "LLM fundamentals and prompt engineering", "ai", "learning", "How large language models work and how to instruct them reliably.", "Getting useful, consistent output from language models.", "The AI model stage of a workflow.", "Summarising documents in a fixed format.", ["rag", "toolcalling"]),
  t("rag", "RAG, embeddings and vector search", "ai", "learning", "Retrieval-Augmented Generation: finding relevant text first, then answering from it.", "Answers grounded in your own documents.", "Knowledge-source stage.", "A question-answering tool over company policies.", ["llm", "vectordb"]),
  t("vectordb", "Vector databases", "ai", "learning", "Databases that store embeddings for similarity search.", "Finding related content by meaning, not keywords.", "Knowledge-source stage.", "Searching a document library by meaning.", ["rag"]),
  t("toolcalling", "Tool calling and MCP", "ai", "learning", "Letting a model use external functions and data through a standard protocol.", "Lets an assistant act on real systems, with limits.", "Tool-selection stage.", "An assistant that looks up an order, read-only.", ["llm", "agents"]),
  t("agents", "Agentic AI, LangChain and LangGraph", "ai", "learning", "Frameworks for multi-step AI workflows with decisions and tools.", "Coordinating several steps and checks.", "Orchestration across the workflow.", "A reporting workflow with human approval before sending.", ["toolcalling", "llm"]),

  t("git", "Git and GitHub", "tools", "practical", "Version control and code hosting.", "Safe collaboration and a history of every change.", "Every project.", "Reviewing and rolling back changes safely.", ["vite", "vercel"]),
  t("vite", "Vite and npm", "tools", "practical", "A fast build tool and the Node package manager.", "Quick development and optimised production builds.", "Build step.", "Producing a small, fast static site.", ["react", "git"]),
  t("vercel", "Vercel", "tools", "practical", "A hosting platform for web apps.", "Simple deployment from a Git repository.", "Deployment.", "Publishing a site after review.", ["git", "vite"]),
  t("docker", "Docker (fundamentals)", "tools", "learning", "Packaging an application with its environment.", "Same behaviour on every machine.", "Deployment and local setup.", "Running a backend and database together locally.", ["git"]),
  t("claudecode", "VS Code and Claude Code", "tools", "practical", "An editor and an AI coding assistant.", "Faster development with review of every change.", "Development workflow.", "Drafting and refactoring code that I then review and test.", ["git"]),
];

export const techById = (id: string) => technologies.find((x) => x.id === id);

export function techsIn(category: CategoryId): Tech[] {
  return technologies.filter((x) => x.category === category);
}

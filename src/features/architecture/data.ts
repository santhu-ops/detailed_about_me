import type { Tone } from "../../types";

export interface ArchNode {
  id: string;
  label: string;
  purpose: string;
  examples: string;
}

export interface Diagram {
  id: "fullstack" | "ai";
  label: string;
  tone: Tone;
  caption: string;
  nodes: ArchNode[];
}

export const diagrams: Diagram[] = [
  {
    id: "fullstack",
    label: "Full-stack application",
    tone: "lavender",
    caption: "Illustrative solution architecture. It shows how such systems are typically structured, not a claim that every past project was built end to end by me.",
    nodes: [
      { id: "ui", label: "User Interface", purpose: "What people see and click. Responsive screens, forms, tables, and charts.", examples: "React, TypeScript, Tailwind CSS, accessible components" },
      { id: "api", label: "API", purpose: "The doorway between the interface and the system. Receives requests and returns data.", examples: "REST endpoints, request validation, authentication (JWT)" },
      { id: "logic", label: "Business Logic", purpose: "The rules of the business: permissions, calculations, and workflows.", examples: "Node.js and Express.js services, role checks" },
      { id: "db", label: "Database", purpose: "Where structured information is stored and queried.", examples: "SQL Server, MongoDB, relational data modelling" },
      { id: "ext", label: "External Services", purpose: "Other systems the application talks to.", examples: "Third-party APIs, analytics platforms, email, payments" },
    ],
  },
  {
    id: "ai",
    label: "AI application",
    tone: "sky",
    caption: "Illustrative architecture of a tool-using AI workflow. It describes concepts I am learning and prototyping, not production deployments.",
    nodes: [
      { id: "input", label: "User Input", purpose: "A question or task in plain language.", examples: "Chat message, uploaded document, form" },
      { id: "model", label: "AI Model", purpose: "Interprets the request and decides what to do next.", examples: "LLM through an API, with a carefully written prompt" },
      { id: "tools", label: "Tools", purpose: "Functions the model may call, with limits on what they can do.", examples: "Search, database lookup, calculator. Tool calling and MCP" },
      { id: "knowledge", label: "Knowledge Source", purpose: "Trusted information the answer must come from.", examples: "Documents, embeddings, vector search (RAG)" },
      { id: "validate", label: "Validation", purpose: "Checks the output before it is shown. A person approves anything consequential.", examples: "Source checks, format checks, human-in-the-loop approval" },
      { id: "output", label: "Output", purpose: "The final, checked response.", examples: "Answer with a citation, structured data, a draft report" },
    ],
  },
];

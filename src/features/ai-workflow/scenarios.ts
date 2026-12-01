export const STEP_NAMES = ["User Request", "Agent", "Tool Selection", "Knowledge Source", "Validation", "Response"] as const;

export interface ToolChoice {
  name: string;
  chosen: boolean;
  reason: string;
}

export interface Check {
  label: string;
  passed: boolean;
}

export interface StepDetail {
  title: string;
  description: string;
  input: string;
  output: string;
  tools?: ToolChoice[];
  checks?: Check[];
}

export interface Scenario {
  id: string;
  label: string;
  summary: string;
  steps: [StepDetail, StepDetail, StepDetail, StepDetail, StepDetail, StepDetail];
}

/** All content below is deterministic sample data. No model, API, or network call is involved. */
export const scenarios: Scenario[] = [
  {
    id: "doc-qa",
    label: "Document question answering",
    summary: "Answer a question from a company policy document, with a source.",
    steps: [
      { title: "User request", description: "A person asks a question in plain language.", input: "“How many days of leave do new employees get?”", output: "Question captured and passed to the agent." },
      { title: "Agent", description: "The agent decides this needs information from a document, not a general answer.", input: "Question text + list of available tools", output: "Plan: search the HR policy, then answer with a citation." },
      {
        title: "Tool selection",
        description: "The agent picks the tool that fits the plan.",
        input: "Plan from the agent",
        output: "Selected: search_documents",
        tools: [
          { name: "search_documents", chosen: true, reason: "Question refers to a policy document" },
          { name: "query_database", chosen: false, reason: "No structured data needed" },
          { name: "send_email", chosen: false, reason: "No action requested" },
        ],
      },
      { title: "Knowledge source", description: "Relevant passages are retrieved from the sample policy.", input: "search_documents(“new employee leave”)", output: "Passage: “New employees receive 18 days of paid leave per year.” (Sample policy, section 4.2)" },
      {
        title: "Validation",
        description: "The draft answer is checked before it is shown.",
        input: "Draft: “New employees get 18 days of paid leave.”",
        output: "All checks passed.",
        checks: [
          { label: "Answer is supported by a retrieved passage", passed: true },
          { label: "Source is cited", passed: true },
          { label: "No personal data included", passed: true },
        ],
      },
      { title: "Response", description: "The validated answer is returned with its source.", input: "Validated draft", output: "“New employees receive 18 days of paid leave per year. Source: sample policy, section 4.2.”" },
    ],
  },
  {
    id: "report",
    label: "Automated business reporting",
    summary: "Prepare a weekly sales summary from a data source.",
    steps: [
      { title: "User request", description: "A manager asks for a weekly summary.", input: "“Summarise last week’s sales by region.”", output: "Request captured." },
      { title: "Agent", description: "The agent recognises a reporting task that needs data and a summary.", input: "Request + available tools", output: "Plan: fetch sales by region, compute totals, write a short summary." },
      {
        title: "Tool selection",
        description: "Data retrieval comes first, then summarisation.",
        input: "Plan",
        output: "Selected: query_sales_data",
        tools: [
          { name: "query_sales_data", chosen: true, reason: "Needs weekly sales figures" },
          { name: "search_documents", chosen: false, reason: "Numbers live in the sales table" },
          { name: "create_chart", chosen: false, reason: "Not requested; could be added later" },
        ],
      },
      { title: "Knowledge source", description: "The sample sales table is queried.", input: "query_sales_data(week=“last”, group_by=“region”)", output: "North 42,100 · South 38,900 · East 29,400 · West 35,600 (sample figures)" },
      {
        title: "Validation",
        description: "Numbers in the summary are re-checked against the data.",
        input: "Draft summary + source rows",
        output: "All checks passed.",
        checks: [
          { label: "Totals match the source rows", passed: true },
          { label: "All four regions are included", passed: true },
          { label: "No figures were invented", passed: true },
        ],
      },
      { title: "Response", description: "A short summary is produced for the manager to review.", input: "Validated summary", output: "“Sample total: 146,000. North led with 42,100; East was lowest at 29,400.” (Sample data)" },
    ],
  },
  {
    id: "support",
    label: "Customer support assistant",
    summary: "Handle a customer question, and escalate to a person when needed.",
    steps: [
      { title: "User request", description: "A customer asks about an order.", input: "“Where is my order ORD-1042? I want a refund.”", output: "Request captured." },
      { title: "Agent", description: "The agent sees two intents: order status and a refund request.", input: "Message + available tools", output: "Plan: look up status; route the refund to a human for approval." },
      {
        title: "Tool selection",
        description: "A read-only lookup is allowed; a refund is not automated.",
        input: "Plan",
        output: "Selected: lookup_order, request_human_approval",
        tools: [
          { name: "lookup_order", chosen: true, reason: "Read-only status check" },
          { name: "request_human_approval", chosen: true, reason: "Refunds need a person to approve" },
          { name: "issue_refund", chosen: false, reason: "Blocked: not allowed without approval" },
        ],
      },
      { title: "Knowledge source", description: "The sample order system returns the status.", input: "lookup_order(“ORD-1042”)", output: "Status: shipped, expected in 2 days (sample record)" },
      {
        title: "Validation",
        description: "The reply is checked against policy.",
        input: "Draft reply",
        output: "All checks passed; refund held for approval.",
        checks: [
          { label: "Order details match the record", passed: true },
          { label: "No refund promised before approval", passed: true },
          { label: "Polite, plain tone", passed: true },
        ],
      },
      { title: "Response", description: "The customer gets the status and is told what happens next.", input: "Validated reply", output: "“Your order has shipped and should arrive in about 2 days. I have passed your refund request to our team, who will confirm.”" },
    ],
  },
  {
    id: "extract",
    label: "Document information extraction",
    summary: "Pull structured fields out of an invoice and flag what looks wrong.",
    steps: [
      { title: "User request", description: "A user uploads an invoice and asks for key fields.", input: "invoice_sample.pdf: “Extract supplier, date, and total.”", output: "Document received." },
      { title: "Agent", description: "The agent identifies a structured extraction task.", input: "Document + available tools", output: "Plan: read the text, extract three fields, validate formats." },
      {
        title: "Tool selection",
        description: "Reading the document comes first.",
        input: "Plan",
        output: "Selected: parse_document",
        tools: [
          { name: "parse_document", chosen: true, reason: "Need the text and layout" },
          { name: "query_database", chosen: false, reason: "Nothing to look up yet" },
          { name: "send_email", chosen: false, reason: "No action requested" },
        ],
      },
      { title: "Knowledge source", description: "Text is read from the sample invoice.", input: "parse_document(invoice_sample.pdf)", output: "Supplier: Northwind Sample Co · Date: 2025-03-14 · Total: 1,240.00 (sample invoice)" },
      {
        title: "Validation",
        description: "Extracted fields are checked for format and consistency.",
        input: "Extracted fields",
        output: "2 of 3 checks passed; one flagged for review.",
        checks: [
          { label: "Date is a valid date", passed: true },
          { label: "Total is a valid number", passed: true },
          { label: "Total matches line items", passed: false },
        ],
      },
      { title: "Response", description: "Structured output is returned, with the failed check flagged for a person.", input: "Fields + validation result", output: "{ supplier, date, total } returned. Flag: “Total does not match line items. Please review.”" },
    ],
  },
];

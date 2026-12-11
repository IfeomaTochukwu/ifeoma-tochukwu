/**
 * Portfolio structure: categories, work samples and project labels.
 *
 * To add a work sample (for example an Airtable base, an Asana board or a Trello
 * board), add one entry to `workSamples` below with the category it belongs to.
 * Automation case studies stay in src/data/case-studies.ts and always appear
 * under the Workflow Automation category.
 */
export type ProjectKind = "demonstration" | "client";

export const projectKindLabels: Record<ProjectKind, string> = {
  demonstration: "Demonstration project",
  client: "Client work",
};

export type PortfolioCategoryId =
  | "executive-administrative-support"
  | "project-task-management"
  | "database-crm-management"
  | "workflow-automation";

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  title: string;
  description: string;
  /** Tools the samples in this category are expected to show. */
  tools: string[];
};

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "executive-administrative-support",
    title: "Executive and Administrative Support",
    description:
      "Samples of calendar and inbox management, meeting coordination, documents and research.",
    tools: ["Google Workspace", "Calendly"],
  },
  {
    id: "project-task-management",
    title: "Project and Task Management",
    description: "Samples of task boards, project trackers and follow-up systems.",
    tools: ["Asana", "Trello"],
  },
  {
    id: "database-crm-management",
    title: "Database and CRM Management",
    description: "Samples of organised databases, client records and CRM pipelines.",
    tools: ["Airtable", "Google Sheets"],
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description:
      "Workflows that handle repetitive steps such as enquiries, bookings, follow-ups and reminders.",
    tools: ["n8n", "Zapier", "Make.com", "GoHighLevel"],
  },
];

export type WorkSample = {
  id: string;
  category: Exclude<PortfolioCategoryId, "workflow-automation">;
  title: string;
  summary: string;
  tools: string[];
  /** Every sample must say whether it is a demonstration or real client work. */
  kind: ProjectKind;
  image?: string;
  imageAlt?: string;
};

/** Add Airtable, Asana, Trello and other administrative samples here. */
export const workSamples: WorkSample[] = [];

/**
 * Label for each automation case study, keyed by its id in case-studies.ts.
 * Anything not listed here is shown as a demonstration project.
 */
export const caseStudyKinds: Record<string, ProjectKind> = {
  "ai-content-generator-with-approval": "client",
};

export function caseStudyKind(id: string): ProjectKind {
  return caseStudyKinds[id] ?? "demonstration";
}

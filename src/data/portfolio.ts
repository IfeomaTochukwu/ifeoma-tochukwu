/**
 * Portfolio structure: categories, work samples and project labels.
 *
 * To add a work sample (for example an Airtable base, an Asana board or a Trello
 * board), add one entry to `workSamples` below with the category it belongs to.
 * Automation case studies stay in src/data/case-studies.ts and always appear
 * under the Workflow Automation category.
 */
import gmailInbox from "@/assets/sample-gmail-inbox-labels.png.asset.json";
import calendarWeek from "@/assets/sample-google-calendar-week.png.asset.json";
import calendlyScheduling from "@/assets/sample-calendly-scheduling.png.asset.json";
import trelloBoard from "@/assets/sample-trello-board.png.asset.json";
import asanaBoard from "@/assets/sample-asana-board.png.asset.json";
import airtableContacts from "@/assets/sample-airtable-customer-contacts.png.asset.json";
import airtableStatus from "@/assets/sample-airtable-customer-status.png.asset.json";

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
    tools: ["Gmail", "Google Calendar", "Calendly"],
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
  /** Screenshots of the sample; the first one leads. */
  images: { src: string; alt: string }[];
};

/** Add Airtable, Asana, Trello and other administrative samples here. */
export const workSamples: WorkSample[] = [
  {
    id: "gmail-inbox-organisation",
    category: "executive-administrative-support",
    title: "Inbox organisation with labels",
    summary:
      "A Gmail inbox sorted with colour-coded labels and stars, so meeting invitations, assigned tickets and priority messages are easy to find and act on.",
    tools: ["Gmail"],
    kind: "demonstration",
    images: [
      {
        src: gmailInbox.url,
        alt: "Gmail inbox organised with colour-coded labels such as Meeting Invitation and Ticket Assigned",
      },
    ],
  },
  {
    id: "google-calendar-weekly-schedule",
    category: "executive-administrative-support",
    title: "Weekly calendar management",
    summary:
      "A week planned in Google Calendar with time blocks for work, meetings and personal commitments, colour-coded by type, with a daily contingency hour for anything that runs over.",
    tools: ["Google Calendar"],
    kind: "demonstration",
    images: [
      {
        src: calendarWeek.url,
        alt: "Google Calendar week view with colour-coded time blocks for work, meetings and contingency hours",
      },
    ],
  },
  {
    id: "calendly-meeting-scheduling",
    category: "executive-administrative-support",
    title: "Appointment scheduling setup",
    summary:
      "A one-hour meeting set up in Calendly with a fixed booking window, weekday availability from 9 am to 5 pm and a clear meeting description for invitees.",
    tools: ["Calendly"],
    kind: "demonstration",
    images: [
      {
        src: calendlyScheduling.url,
        alt: "Calendly scheduling settings showing a date range and weekday availability for a one-hour meeting",
      },
    ],
  },
  {
    id: "asana-coaching-business-board",
    category: "project-task-management",
    title: "Coaching business task board",
    summary:
      "An Asana board for a coaching business, with tasks grouped by stage: lead generation, discovery calls, client onboarding and program delivery. Each task has an owner, a due date, a priority and a status.",
    tools: ["Asana"],
    kind: "demonstration",
    images: [
      {
        src: asanaBoard.url,
        alt: "Asana board with columns for Lead Generation, Discovery Calls, Client Onboarding and Program Delivery",
      },
    ],
  },
  {
    id: "trello-daily-operations-board",
    category: "project-task-management",
    title: "Daily operations board",
    summary:
      "A Trello board for a food business that tracks daily tasks from Up Next to In Progress to Complete, with due dates, checklists, labels and assigned team members on every card.",
    tools: ["Trello"],
    kind: "demonstration",
    images: [
      {
        src: trelloBoard.url,
        alt: "Trello board with Up Next, In Progress and Complete lists and cards showing due dates and checklists",
      },
    ],
  },
  {
    id: "airtable-customer-management-system",
    category: "database-crm-management",
    title: "Customer management system",
    summary:
      "An Airtable base with linked Customers, Orders and Follow-ups tables. Each customer record holds contact details, location, product interest, status from lead to converted, an account manager and notes. The records shown are sample data.",
    tools: ["Airtable"],
    kind: "demonstration",
    images: [
      {
        src: airtableStatus.url,
        alt: "Airtable customer table showing product interest, customer status, registration date and account manager",
      },
      {
        src: airtableContacts.url,
        alt: "Airtable customer table showing customer ID, email address, phone number and location",
      },
    ],
  },
];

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

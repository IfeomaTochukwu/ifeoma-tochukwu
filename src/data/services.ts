/** Service categories shown on the homepage and the Services page. */
export type ServiceCategory = {
  id: "executive" | "administrative" | "operations" | "automation";
  title: string;
  summary: string;
  items: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "executive",
    title: "Executive Support",
    summary: "Help with your schedule, meetings and daily priorities so your time is well used.",
    items: [
      "Calendar management",
      "Meeting coordination",
      "Appointment scheduling",
      "Travel planning",
      "Executive task management",
    ],
  },
  {
    id: "administrative",
    title: "Administrative Support",
    summary: "The everyday admin that keeps your inbox, documents and records in order.",
    items: [
      "Email and inbox management",
      "Document preparation and management",
      "Data entry",
      "File organization",
      "Internet research",
    ],
  },
  {
    id: "operations",
    title: "Business and Operations Support",
    summary: "Support that keeps tasks, leads and client records moving from one step to the next.",
    items: [
      "Task and project coordination",
      "Lead generation",
      "Database and CRM management",
      "Client onboarding",
      "Follow-up management",
    ],
  },
  {
    id: "automation",
    title: "Workflow Automation",
    summary: "An additional skill for tasks that repeat often and can run on their own.",
    items: [
      "Repetitive task automation",
      "Administrative workflow automation",
      "Automated reminders and follow-ups",
      "Workflow integration",
    ],
  },
];

/** Presented as additional technical skills, not the primary service. */
export const technicalSkills = ["n8n", "Zapier", "Make.com", "GoHighLevel"];

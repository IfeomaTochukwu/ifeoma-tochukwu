/** Automation services shown on the homepage and the Services page. */
export type AutomationService = {
  id:
    | "business-process"
    | "administrative"
    | "crm-leads"
    | "email-follow-up"
    | "scheduling"
    | "ai-agents"
    | "data-integration";
  title: string;
  summary: string;
  /** What this usually covers, in plain words. */
  items: string[];
  /** An existing project in src/data/case-studies.ts that shows this service. */
  project: { id: string; label: string };
};

export const automationServices: AutomationService[] = [
  {
    id: "business-process",
    title: "Business process automation",
    summary:
      "Turn a process your team repeats every day into a workflow that runs the same way each time.",
    items: [
      "Routing requests by clear rules",
      "Handing work to the right person",
      "Alerts when something needs attention",
    ],
    project: { id: "smart-order-routing", label: "Smart order routing" },
  },
  {
    id: "administrative",
    title: "Administrative workflow automation",
    summary: "Reduce the copying, filing and updating that fills an administrative day.",
    items: [
      "Saving form entries to the right records",
      "Filing documents automatically",
      "Confirmation messages",
    ],
    project: { id: "resume-screening", label: "Resume screening" },
  },
  {
    id: "crm-leads",
    title: "CRM and lead management automation",
    summary: "Capture every enquiry, add it to your CRM and make sure someone follows up.",
    items: [
      "Lead capture from forms and webhooks",
      "CRM records created and updated",
      "Enquiries summarised and prioritised",
    ],
    project: {
      id: "lead-capture-enquiry-management",
      label: "Lead capture and enquiry management",
    },
  },
  {
    id: "email-follow-up",
    title: "Email and follow-up automation",
    summary:
      "Send confirmations, reminders and follow-ups on schedule, without someone remembering to do it.",
    items: ["Scheduled reminders", "Acknowledgement emails", "Follow-ups on outstanding items"],
    project: { id: "payment-follow-up", label: "Payment follow-up" },
  },
  {
    id: "scheduling",
    title: "Appointment scheduling automation",
    summary: "Take a booking from request to calendar invite, meeting link and reminder.",
    items: [
      "Calendar events and meeting links",
      "Booking confirmations",
      "Reminders before the meeting",
    ],
    project: { id: "appointment-booking", label: "Appointment booking" },
  },
  {
    id: "ai-agents",
    title: "AI agents and assistants",
    summary:
      "Assistants that answer common questions, draft content or prepare information for a person to review.",
    items: [
      "Enquiry and booking assistants",
      "Drafts that wait for your approval",
      "Summaries and scoring",
    ],
    project: {
      id: "luxenest-customer-support-consultation-agent",
      label: "Support and booking agent",
    },
  },
  {
    id: "data-integration",
    title: "Data management and workflow integration",
    summary: "Keep information consistent across your tools so nobody has to enter it twice.",
    items: [
      "Google Sheets and Airtable kept in sync",
      "Connections through APIs and webhooks",
      "Clean, organised records",
    ],
    project: {
      id: "lead-capture-enquiry-management",
      label: "Lead capture and enquiry management",
    },
  },
];

/** Automation platforms she builds with. */
export const technicalSkills = ["n8n", "Zapier", "Make.com", "GoHighLevel"];

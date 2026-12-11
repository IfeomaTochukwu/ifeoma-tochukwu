import { createFileRoute } from "@tanstack/react-router";
import { Braces, Globe, Hash, Webhook } from "lucide-react";
import { ClosingCTA, PageHero, Section, SectionHeading } from "@/components/ui-bits";
import gohighlevelLogo from "@/assets/gohighlevel-logo.png.asset.json";
import slackLogo from "@/assets/slack-logo.png.asset.json";
import openaiLogo from "@/assets/openai-logo.png.asset.json";
import salesforceLogo from "@/assets/salesforce-logo.png.asset.json";
import mondayLogo from "@/assets/monday-logo.png.asset.json";
import pipedriveLogo from "@/assets/pipedrive-logo.png.asset.json";

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/tech-stack")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Automation Tools: n8n, Zapier, Make.com | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "The automation tools Ifeoma Ossai Tochukwu builds with: n8n, Zapier, Make.com, GoHighLevel, Airtable, Google Workspace, AI tools, APIs and webhooks.",
      },
      {
        property: "og:title",
        content: "Automation Tools: n8n, Zapier, Make.com | Ifeoma Ossai Tochukwu",
      },
      {
        property: "og:description",
        content:
          "Automation platforms, data tools, AI models, APIs and webhooks used in her workflow automation projects.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/tech-stack" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/tech-stack" }],
  }),
  component: TechStack,
});

type Tool = {
  name: string;
  note: string;
  slug?: string;
  logoUrl?: string;
  darkBg?: boolean;
  icon?: typeof Webhook;
};

const groups: { label: string; intro?: string; items: Tool[] }[] = [
  {
    label: "Automation platforms",
    items: [
      {
        name: "Make.com",
        note: "Complex, multi-branch scenarios with visible logic",
        slug: "make",
      },
      { name: "n8n", note: "Custom logic and self-hosted control over data", slug: "n8n" },
      { name: "Zapier", note: "Fast, reliable connections between everyday tools", slug: "zapier" },
      {
        name: "GoHighLevel",
        note: "All-in-one CRM, funnel and follow-up automation for agencies",
        logoUrl: gohighlevelLogo.url,
        darkBg: true,
      },
    ],
  },
  {
    label: "Data & workspace",
    items: [
      { name: "Airtable", note: "Structured operational data teams enjoy using", slug: "airtable" },
      {
        name: "Google Workspace",
        note: "Documents, calendars and identity, connected",
        slug: "google",
      },
      {
        name: "Google Sheets",
        note: "Reporting, reconciliation and lightweight databases",
        slug: "googlesheets",
      },
      {
        name: "Google Drive",
        note: "Automated folder structures and file handling",
        slug: "googledrive",
      },
      { name: "Gmail", note: "Triggered sending, parsing and inbox triage", slug: "gmail" },
      {
        name: "Slack",
        note: "Alerts, approvals and workflow notifications",
        logoUrl: slackLogo.url,
      },
    ],
  },
  {
    label: "Project management",
    intro: "Tools a workflow can create tasks in, update or read from.",
    items: [
      {
        name: "Asana",
        note: "Auto-created tasks, owners and due dates from real triggers",
        slug: "asana",
      },
      {
        name: "ClickUp",
        note: "Status syncing and progress updates without manual chasing",
        slug: "clickup",
      },
      {
        name: "Trello",
        note: "Card movement driven by form entries and approvals",
        slug: "trello",
      },
      {
        name: "Notion",
        note: "Living databases that update themselves as work happens",
        slug: "notion",
      },
      {
        name: "Monday.com",
        note: "Board automation for pipelines, onboarding and delivery",
        logoUrl: mondayLogo.url,
      },
      { name: "Jira", note: "Ticket creation and hand-offs between tools and teams", slug: "jira" },
    ],
  },
  {
    label: "CRM & customer tools",
    intro: "Tools a workflow can connect to for leads, bookings, payments and messages.",
    items: [
      {
        name: "HubSpot",
        note: "Lead capture, deal stages and follow-up sequences",
        slug: "hubspot",
      },
      {
        name: "Salesforce",
        note: "Record syncing and pipeline updates across systems",
        logoUrl: salesforceLogo.url,
      },
      {
        name: "Pipedrive",
        note: "Deal creation and activity logging straight from workflows",
        logoUrl: pipedriveLogo.url,
      },
      {
        name: "Zoho",
        note: "CRM and business apps wired into the rest of the stack",
        slug: "zoho",
      },
      {
        name: "Calendly",
        note: "Bookings that trigger reminders, records and prep work",
        slug: "calendly",
      },
      {
        name: "Stripe",
        note: "Payment events driving invoices, follow-ups and reporting",
        slug: "stripe",
      },
      {
        name: "Typeform",
        note: "Clean intake forms feeding structured data downstream",
        slug: "typeform",
      },
      {
        name: "Telegram",
        note: "Instant alerts and lightweight internal notifications",
        slug: "telegram",
      },
      {
        name: "WhatsApp Business",
        note: "Automated replies, follow-ups and lead conversations",
        slug: "whatsapp",
      },
    ],
  },
  {
    label: "AI tools, APIs and webhooks",
    items: [
      {
        name: "Google Gemini",
        note: "Summarising, scoring and drafting inside workflows",
        slug: "googlegemini",
      },
      {
        name: "OpenAI",
        note: "Classifying, answering and drafting inside workflows",
        logoUrl: openaiLogo.url,
      },
      {
        name: "JavaScript",
        note: "Custom code steps for logic no built-in node covers",
        slug: "javascript",
      },
      { name: "Webhooks", note: "Real-time triggers between systems", icon: Webhook },
      { name: "REST APIs", note: "Custom connections where no integration exists", icon: Globe },
      { name: "JSON", note: "Clean, predictable data shapes across every step", icon: Braces },
      { name: "HTTP Requests", note: "Direct calls for anything off the beaten path", icon: Hash },
    ],
  },
];

function ToolMark({ tool }: { tool: Tool }) {
  if (tool.logoUrl) {
    return (
      <img src={tool.logoUrl} alt={tool.name} loading="lazy" className="size-8 object-contain" />
    );
  }
  if (tool.slug) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${tool.slug}`}
        alt={tool.name}
        loading="lazy"
        className="size-8 object-contain"
      />
    );
  }
  const Icon = tool.icon ?? Globe;
  return <Icon className="size-7 text-primary" aria-hidden="true" />;
}

function TechStack() {
  return (
    <>
      <PageHero
        eyebrow="Tools"
        title={
          <>
            The tools behind <span className="text-primary">my automation work</span>
          </>
        }
        intro="I build with n8n, Zapier, Make.com and GoHighLevel, and connect them to Airtable, Google Workspace, AI tools, APIs and webhooks."
      />

      {[groups[0], groups[1], groups[4], groups[3], groups[2]].map((g, i) => (
        <Section key={g.label} className={i % 2 === 1 ? "bg-sand/50" : ""}>
          <SectionHeading eyebrow={`0${i + 1}`} title={g.label} intro={g.intro} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((t) => (
              <div key={t.name} className="card-premium reveal flex items-start gap-5 p-7">
                <div
                  className={`flex size-14 shrink-0 items-center justify-center rounded-xl border ${t.darkBg ? "border-transparent bg-secondary" : "border-border bg-background"}`}
                >
                  <ToolMark tool={t} />
                </div>
                <div>
                  <h3 className="text-xl">{t.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ))}

      <ClosingCTA
        title={
          <>
            Already using <span className="text-primary">some of these</span>?
          </>
        }
        body="Then most of the groundwork is done. Tell me what's in place and I'll show you what could be connected."
      />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Braces, Globe, Hash, MessageSquare, Sparkles, Webhook } from "lucide-react";
import { ClosingCTA, PageHero, Section, SectionHeading } from "@/components/ui-bits";

export const Route = createFileRoute("/tech-stack")({
  head: () => ({
    meta: [
      { title: "Tech Stack — Automation Tools I Build With | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Make.com, n8n, Zapier, Airtable, Google Workspace, Slack, OpenAI, webhooks and REST APIs — the tools behind the automation systems I build.",
      },
      { property: "og:title", content: "Tech Stack — Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "The automation platforms, data tools and APIs I use to connect the systems businesses already rely on.",
      },
    ],
  }),
  component: TechStack,
});

const groups = [
  {
    label: "Automation platforms",
    items: [
      { name: "Make.com", note: "Complex, multi-branch scenarios with visible logic" },
      { name: "n8n", note: "Custom logic and self-hosted control over data" },
      { name: "Zapier", note: "Fast, reliable connections between everyday tools" },
    ],
  },
  {
    label: "Data & workspace",
    items: [
      { name: "Airtable", note: "Structured operational data teams enjoy using" },
      { name: "Google Workspace", note: "Documents, calendars and identity, connected" },
      { name: "Google Sheets", note: "Reporting, reconciliation and lightweight databases" },
      { name: "Google Drive", note: "Automated folder structures and file handling" },
      { name: "Gmail", note: "Triggered sending, parsing and inbox triage" },
      { name: "Slack", note: "Alerts, approvals and workflow notifications" },
    ],
  },
  {
    label: "Intelligence & interfaces",
    items: [
      { name: "OpenAI", note: "Summarising, classifying and drafting inside workflows" },
      { name: "Webhooks", note: "Real-time triggers between systems" },
      { name: "REST APIs", note: "Custom connections where no integration exists" },
      { name: "JSON", note: "Clean, predictable data shapes across every step" },
      { name: "HTTP Requests", note: "Direct calls for anything off the beaten path" },
    ],
  },
];

function TechStack() {
  return (
    <>
      <PageHero
        eyebrow="Tech stack"
        title="The tools behind the systems"
        intro="I choose platforms based on what your workflow needs and what your team can maintain — not on preference. Here's what I work with most."
      />

      {groups.map((g, i) => (
        <Section key={g.label} className={i % 2 === 1 ? "bg-sand/60" : ""}>
          <SectionHeading eyebrow={`0${i + 1}`} title={g.label} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((t) => (
              <div key={t.name} className="card-premium reveal flex items-start gap-5 p-7">
                <div className="placeholder-frame size-14 shrink-0 rounded-xl text-[0.55rem]">
                  <span>Logo</span>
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
        title="Already using some of these?"
        body="Then most of the groundwork is done. Tell me what's in place and I'll show you what could be connected."
      />
    </>
  );
}

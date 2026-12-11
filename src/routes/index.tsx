import { createFileRoute, Link } from "@tanstack/react-router";
import { discoveryCallHref } from "@/lib/site-config";
import { automationServices } from "@/data/services";
import { externalLinkProps } from "@/lib/external-links";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  Compass,
  Handshake,
  Layers,
  LineChart,
  MailCheck,
  Plug,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import enquiryShot from "@/assets/enquiry-management-workflow.jpg.asset.json";
import resumeShot from "@/assets/resume-screening-workflow.jpg.asset.json";

import portraitImg from "@/assets/portrait-ifeoma.jpg.asset.json";
import { CTAButton, ClosingCTA, Section, SectionHeading } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { title: "Ifeoma Ossai Tochukwu | AI & Workflow Automation Portfolio" },
      {
        name: "description",
        content:
          "Explore AI and workflow automation projects by Ifeoma Ossai Tochukwu, including business process automation, CRM integration, automated follow-ups and administrative workflows.",
      },
      {
        property: "og:title",
        content: "Ifeoma Ossai Tochukwu | AI & Workflow Automation Portfolio",
      },
      {
        property: "og:description",
        content:
          "Explore AI and workflow automation projects by Ifeoma Ossai Tochukwu, including business process automation, CRM integration, automated follow-ups and administrative workflows.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/" }],
  }),
  component: Home,
});

const projects: {
  name: string;
  result: string;
  summary: string;
  tools: string;
  image: string;
  imageAlt?: string;
}[] = [
  {
    name: "Lead Capture & Enquiry Management",
    result: "Every enquiry is captured, triaged and followed up automatically",
    summary:
      "An enquiry submitted via webhook is saved to Google Sheets, added to Airtable, acknowledged by email, summarised and scored by Gemini, and urgent requests trigger an instant alert.",
    tools: "n8n · Google Sheets · Airtable · Gmail · Google Gemini · JavaScript",
    image: enquiryShot.url,
    imageAlt:
      "n8n workflow canvas: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert email",
  },
  {
    name: "AI recruitment assistant",
    result: "Stage 1 screening runs before a recruiter opens the inbox",
    summary:
      "Candidate details are saved to Airtable, the resume is stored in Google Drive, Gemini scores the fit against the hiring criteria, and the candidate receives an automatic confirmation email.",
    tools: "n8n · Airtable · Google Drive · Google Gemini · Gmail",
    image: resumeShot.url,
    imageAlt:
      "n8n workflow for AI resume screening: form submission, upload resume to Google Drive, share resume link, create an Airtable record, Google Gemini message a model, code in JavaScript, update record and send a Gmail message",
  },
];

const serviceIcons = {
  "business-process": Workflow,
  administrative: Layers,
  "crm-leads": LineChart,
  "email-follow-up": MailCheck,
  scheduling: CalendarClock,
  "ai-agents": Bot,
  "data-integration": Plug,
} as const;

const reasons = [
  {
    icon: Compass,
    title: "I start with how the work is done",
    body: "My background is in executive and administrative support, so I look at the process and the people involved before choosing a tool.",
  },
  {
    icon: ShieldCheck,
    title: "Tested before handover",
    body: "I test each workflow with realistic data and add alerts, so a problem is noticed instead of failing quietly.",
  },
  {
    icon: Handshake,
    title: "Clear documentation",
    body: "You receive a written guide and a short walkthrough, so your team can run and adjust the workflow.",
  },
  {
    icon: LineChart,
    title: "Built around the tools you have",
    body: "Most of my work connects tools you already use, such as Google Workspace, Airtable and your CRM.",
  },
];

const stack = [
  "n8n",
  "Zapier",
  "Make.com",
  "GoHighLevel",
  "Airtable",
  "Google Workspace",
  "Google Gemini",
  "OpenAI",
  "Slack",
  "Webhooks",
  "REST APIs",
  "JavaScript",
];

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
        <img
          src={portraitImg.url}
          alt="Ifeoma Ossai Tochukwu, AI and Workflow Automation Specialist"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-top opacity-20 lg:object-contain lg:object-right lg:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-hero-portrait)]" />
        <div className="shell relative py-10 md:py-16 lg:py-20">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="font-display text-lg font-semibold text-secondary-foreground md:text-xl">
              Ifeoma Ossai Tochukwu
            </p>
            <p className="mt-3 font-display text-sm font-semibold text-primary-bright md:text-base">
              AI &amp; Workflow Automation Specialist
            </p>
            <h1 className="mt-6 text-[2rem] leading-[1.12] md:text-[2.9rem] lg:text-[3.25rem]">
              Practical Automation for{" "}
              <span className="text-primary-bright">Everyday Business Operations</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-secondary-foreground/80">
              I build automation workflows that help businesses reduce repetitive tasks, manage
              information, improve follow-ups and simplify daily operations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                className="h-auto whitespace-normal px-6 py-3.5 font-display font-semibold"
              >
                <Link to="/portfolio">
                  Explore My Automation Projects <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto whitespace-normal border-secondary-foreground/30 bg-transparent px-6 py-3.5 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
              >
                <a href={discoveryCallHref} {...externalLinkProps(discoveryCallHref)}>
                  Book a Discovery Call <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-secondary-foreground/15 pt-5 text-sm text-secondary-foreground/70">
              <span>Business process automation</span>
              <span>CRM and follow-ups</span>
              <span>AI agents and assistants</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <Section>
        <SectionHeading
          eyebrow="Featured automation projects"
          title={
            <>
              Workflows built for <span className="text-primary">real business tasks</span>
            </>
          }
          intro="Each project explains the business problem, the workflow I built and the tools involved. The two below are demonstration projects."
        />
        <div className="mt-6 flex justify-center">
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
          >
            View all case studies
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8">
          {projects.map((p) => (
            <article key={p.name} className="card-premium reveal overflow-hidden p-0">
              <WorkflowImage src={p.image} alt={p.imageAlt ?? p.name} caption={p.name}>
                <div className="flex items-center justify-center overflow-hidden border-b border-border bg-secondary p-4 sm:p-6 lg:p-8">
                  <img
                    src={p.image}
                    alt={p.imageAlt ?? p.name}
                    loading="lazy"
                    className="w-full rounded-lg object-contain"
                  />
                </div>
              </WorkflowImage>
              <div className="p-7 sm:p-9 lg:p-10">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Demonstration project
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.14em] text-primary">{p.result}</p>
                <h3 className="mt-3 text-2xl sm:text-3xl">{p.name}</h3>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.summary}
                </p>
                <p className="mt-6 border-t border-border pt-5 text-xs text-muted-foreground sm:text-sm">
                  {p.tools}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Services */}
      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="My services"
            title={
              <>
                Automation services for <span className="text-primary">daily operations</span>
              </>
            }
            intro="Seven areas where I can help, each one supported by a project in my portfolio."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {automationServices.map((s) => {
              const Icon = serviceIcons[s.id];
              return (
                <div key={s.id} className="card-premium reveal p-8">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/8">
                    <Icon className="size-6 text-primary" strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-6 text-xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <CTAButton to="/services" variant="ghost">
              See all services
            </CTAButton>
            <CTAButton to="/contact">Get in touch</CTAButton>
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <Section>
        <div className="grid gap-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Why work with me"
              title={
                <>
                  Automation that fits <span className="text-primary">how you work</span>
                </>
              }
              intro="I am an Executive and Administrative Virtual Assistant with additional expertise in automation, so I know the daily tasks these workflows replace."
            />
            <div className="card-premium reveal mt-12 overflow-hidden rounded-[1.5rem] border border-border p-0 shadow-[var(--shadow-soft)]">
              <img
                src={portraitImg.url}
                alt="Portrait of Ifeoma Ossai Tochukwu, AI and Workflow Automation Specialist"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="card-premium reveal p-8">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/8">
                  <r.icon className="size-5 text-primary" strokeWidth={1.4} />
                </div>
                <h3 className="mt-6 text-lg">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Tech */}
      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Tools I use"
            title={
              <>
                Automation tools, <span className="text-primary">working together</span>
              </>
            }
            intro="I build with n8n, Zapier, Make.com and GoHighLevel, and connect them to Airtable, Google Workspace, AI tools, APIs and webhooks."
          />
          <div>
            <div className="flex flex-wrap gap-3">
              {stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-foreground hover:shadow-[var(--shadow-soft)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <CTAButton to="/tech-stack" variant="ghost">
                Explore my tools
              </CTAButton>
              <CTAButton to="/faq" variant="ghost">
                Read the FAQ
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}

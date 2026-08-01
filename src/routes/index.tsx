import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Compass,
  GitBranch,
  Handshake,
  Layers,
  LineChart,
  MailCheck,
  Plug,
  ShieldCheck,
  Timer,
  Workflow,
} from "lucide-react";
import enquiryShot from "@/assets/enquiry-management-workflow.jpg.asset.json";
import appointmentShot from "@/assets/appointment-booking-workflow.jpg.asset.json";

import dashboardArt from "@/assets/dashboard-abstract.jpg";
import { CTAButton, ClosingCTA, Section, SectionHeading } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ifeoma Ossai Tochukwu — AI Automation Specialist & Workflow Consultant" },
      {
        name: "description",
        content:
          "I help founders, agencies and operations teams replace repetitive manual work with dependable automated workflows built in Make.com, n8n, Zapier and the tools you already use.",
      },
      {
        property: "og:title",
        content: "Ifeoma Ossai Tochukwu — AI Automation Specialist",
      },
      {
        property: "og:description",
        content:
          "Automation systems that quietly handle the repetitive work, so your team spends its hours on the work that grows the business.",
      },
    ],
  }),
  component: Home,
});

const projects: {
  name: string;
  result: string;
  summary: string;
  tools: string;
  image?: string;
  imageAlt?: string;
}[] = [
  {
    name: "Appointment booking & client scheduling automation",
    result: "One booking triggers every admin step that followed it",
    summary:
      "A coaching client books, and the workflow saves the booking to Airtable, creates the Google Calendar event and Meet link, confirms the record, emails the client with an invitation and notifies the coach in Slack.",
    tools: "n8n · Airtable · Google Calendar · Google Meet · Gmail · Slack",
    image: appointmentShot.url,
    imageAlt:
      "Appointment booking automation canvas: Airtable records, filter, Google Calendar event, Gmail confirmation and Slack notification",
  },

  {
    name: "AI-Powered Enquiry Management",
    result: "Every enquiry is tracked, scored and routed automatically",
    summary:
      "When enquiries start coming in regularly, keeping up with every message, updating records, and identifying urgent requests can quickly become difficult to manage manually. This workflow automates that process from the moment an enquiry is submitted.",
    tools: "n8n · Google Sheets · Airtable · Gmail · Google Gemini · JavaScript",
    image: enquiryShot.url,
    imageAlt:
      "n8n workflow canvas: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation email sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert",
  },
  {
    name: "Inbound lead routing",
    result: "Response time down from 9 hours to 4 minutes",
    summary:
      "Every enquiry is enriched, scored and routed to the right person with context attached, so nothing waits in a shared inbox overnight.",
    tools: "n8n · OpenAI · Slack · CRM",
  },
  {
    name: "Operations reporting",
    result: "One weekly report instead of five spreadsheets",
    summary:
      "Data pulled from four systems, reconciled, summarised in plain language and delivered every Monday morning without anyone touching it.",
    tools: "Zapier · Google Sheets · REST APIs",
  },
];

const services = [
  {
    icon: Workflow,
    title: "AI workflow automation",
    body: "Systems that read, sort, draft and route work the way a careful assistant would — with rules you can inspect.",
  },
  {
    icon: Layers,
    title: "Business process automation",
    body: "Onboarding, approvals, handovers and reporting mapped end to end, then rebuilt to run themselves.",
  },
  {
    icon: Plug,
    title: "Integrations & data flow",
    body: "Your CRM, spreadsheets, forms and inbox finally holding the same version of the truth.",
  },
  {
    icon: MailCheck,
    title: "Lead & email automation",
    body: "Faster follow-up, cleaner pipelines, and conversations that never fall through the cracks.",
  },
];

const reasons = [
  {
    icon: Compass,
    title: "I start with your process, not a tool",
    body: "Before anything is built I map how work actually moves through your business — including the shortcuts people take.",
  },
  {
    icon: ShieldCheck,
    title: "Built to survive real conditions",
    body: "Error handling, fallbacks and alerts are part of the build, not an afterthought. You'll know if something needs attention.",
  },
  {
    icon: Handshake,
    title: "Documented and handed over properly",
    body: "Every workflow comes with a plain-language walkthrough so your team can run it without calling me first.",
  },
  {
    icon: LineChart,
    title: "Measured in hours returned",
    body: "We agree on what success looks like up front, usually in time saved and errors avoided — then we check.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    body: "A focused conversation about where the friction is, what it costs you, and which processes are worth automating first.",
  },
  {
    step: "02",
    title: "Process mapping",
    body: "I document the workflow as it exists today, including edge cases, and design the version that runs without manual steps.",
  },
  {
    step: "03",
    title: "Build & test",
    body: "The automation is built in stages and tested against real data until it behaves correctly, including when things go wrong.",
  },
  {
    step: "04",
    title: "Handover & support",
    body: "Documentation, a walkthrough with your team, and a support window while the system settles into daily use.",
  },
];

const stack = [
  "Make.com",
  "n8n",
  "Zapier",
  "Airtable",
  "OpenAI",
  "Google Workspace",
  "Slack",
  "Webhooks",
  "REST APIs",
  "JSON",
];

const faqs = [
  {
    q: "How do I know which processes are worth automating?",
    a: "That's the first thing we work out together. Generally, anything repetitive, rule-based and done more than a few times a week is a strong candidate. If a process is still changing week to week, I'll usually recommend stabilising it before we automate it.",
  },
  {
    q: "Do I need to change the tools my team already uses?",
    a: "Almost never. Most of my work connects the tools you have. If something genuinely can't do what you need, I'll say so and explain the trade-offs before anything is replaced.",
  },
  {
    q: "How long does a project usually take?",
    a: "A single focused workflow typically takes one to two weeks. A larger operations overhaul across several departments runs four to eight weeks, delivered in stages so you see value early.",
  },
  {
    q: "What happens if an automation breaks?",
    a: "Every build includes error handling and alerts, so failures surface immediately rather than silently. After handover there's a support window, and ongoing maintenance is available if you'd prefer someone watching it for you.",
  },
  {
    q: "Is my business data safe?",
    a: "Automations run inside your own accounts and workspaces wherever possible, with access scoped to only what a workflow needs. I document every connection so you always know what talks to what.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-sand/60">
        <div className="shell relative pb-16 pt-20 md:pt-28">
          <div className="max-w-3xl">
            <p className="eyebrow">AI Automation Specialist · Workflow Consultant</p>
            <h1 className="mt-6 text-4xl leading-[1.03] md:text-6xl lg:text-[4.2rem]">
              Helping Businesses Work Smarter Through AI-Powered Automation
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I'm Ifeoma Ossai Tochukwu, an AI Automation Specialist. I work with businesses to
              simplify the way they operate by replacing repetitive processes with intelligent
              automation. Whether it's capturing leads, managing client onboarding, or connecting
              everyday business tools, I build reliable systems that save time and keep operations
              running smoothly.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CTAButton to="/portfolio">Explore my work</CTAButton>
              <CTAButton to="/services" variant="ghost">
                See how I help
              </CTAButton>
            </div>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {[
              ["15+", "Workflows Built"],
              ["10+", "Business Systems Integrated"],
              ["100%", "Custom Solutions"],
            ].map(([n, l]) => (
              <div key={l} className="bg-background px-5 py-6 sm:px-7 sm:py-7">
                <dt className="font-display text-3xl leading-none text-clay md:text-4xl lg:text-5xl">
                  {n}
                </dt>
                <dd className="mt-3 text-[0.7rem] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
                  {l}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 lg:mt-20">
            <div className="overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-lift)] sm:p-7 lg:p-8">
              <WorkflowImage
                src={enquiryShot.url}
                alt="Live n8n workflow: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert"
                caption="The live workflow, as built"
              >
                <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-white p-2 sm:p-3">
                  <img
                    src={enquiryShot.url}
                    alt="Live n8n workflow: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert"
                    width={1256}
                    height={291}
                    className="w-full rounded-xl object-contain"
                  />
                </div>
              </WorkflowImage>
              <div className="mt-5 flex flex-col justify-between gap-4 px-1 sm:mt-6 sm:flex-row sm:items-start">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    AI-Powered Enquiry Management
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Webhook → Google Sheets + Airtable → confirmation email → Gemini summarises and scores priority → urgent enquiries trigger an immediate alert.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                  <Timer className="size-3.5 text-primary" />
                  Enquiry management automation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured automation projects"
            title="Systems already running in real businesses"
            intro="A short look at recent builds. The full case studies walk through the challenge, the workflow and the measured outcome."
          />
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 text-sm text-primary"
          >
            View all case studies
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6">
          {/* Featured case study — full width for large workflow image */}
          <article className="card-premium reveal overflow-hidden p-0">
            <div className="grid lg:grid-cols-[1.5fr_1fr]">
              {projects[0].image ? (
                <WorkflowImage
                  src={projects[0].image}
                  alt={projects[0].imageAlt ?? projects[0].name}
                  caption={projects[0].name}
                >
                  <div className="flex h-full min-h-[240px] items-center justify-center overflow-hidden bg-white p-4 sm:min-h-[320px] sm:p-6 lg:min-h-[380px]">
                    <img
                      src={projects[0].image}
                      alt={projects[0].imageAlt ?? projects[0].name}
                      loading="lazy"
                      className="max-h-full w-full rounded-lg object-contain"
                    />
                  </div>
                </WorkflowImage>
              ) : (
                <div className="placeholder-frame flex h-full min-h-[240px] items-center justify-center sm:min-h-[320px] lg:min-h-[380px]">
                  <span className="px-6">Project cover image</span>
                </div>
              )}
              <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
                <p className="text-xs uppercase tracking-[0.14em] text-primary">
                  {projects[0].result}
                </p>
                <h3 className="mt-3 text-2xl sm:text-3xl">{projects[0].name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {projects[0].summary}
                </p>
                <p className="mt-6 border-t border-border pt-5 text-xs text-muted-foreground sm:text-sm">
                  {projects[0].tools}
                </p>
              </div>
            </div>
          </article>

          {/* Remaining featured projects */}
          <div className="grid gap-6 md:grid-cols-3">
            {projects.slice(1).map((p) => (
              <article key={p.name} className="card-premium reveal flex flex-col p-7">
                {p.image ? (
                  <WorkflowImage
                    src={p.image}
                    alt={p.imageAlt ?? p.name}
                    caption={p.name}
                  >
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-3">
                      <img
                        src={p.image}
                        alt={p.imageAlt ?? p.name}
                        loading="lazy"
                        className="max-h-full w-full rounded-lg object-contain"
                      />
                    </div>
                  </WorkflowImage>
                ) : (
                  <div className="placeholder-frame aspect-[4/3]">
                    <span className="px-6">Project cover image</span>
                  </div>
                )}
                <p className="mt-6 text-xs uppercase tracking-[0.14em] text-primary">{p.result}</p>
                <h3 className="mt-3 text-xl">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>
                <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
                  {p.tools}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <section className="bg-sand/60 py-24 md:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="My services"
            title="Practical automation, built around how your business actually runs"
            intro="Every engagement starts the same way: understand the process, remove the manual steps, leave behind something your team can trust."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="card-premium reveal p-8">
                <s.icon className="size-6 text-primary" strokeWidth={1.4} />
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <CTAButton to="/services" variant="ghost">
              See all services
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <Section>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Why work with me"
              title="Careful systems, clearly explained"
              intro="Automation only helps when people trust it. That trust comes from work that is documented, tested and honest about its limits."
            />
            <div className="mt-10 overflow-hidden rounded-3xl border border-border">
              <img
                src={dashboardArt}
                alt="Abstract dashboard illustration showing charts and connected nodes"
                loading="lazy"
                width={1408}
                height={912}
                className="w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="card-premium reveal p-7">
                <r.icon className="size-5 text-primary" strokeWidth={1.4} />
                <h3 className="mt-5 text-lg">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Process */}
      <section className="bg-secondary py-24 text-secondary-foreground md:py-32">
        <div className="shell">
          <p className="eyebrow">My process</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight md:text-5xl">
            Four steps, no surprises along the way
          </h2>
          <div className="mt-16 grid gap-10 md:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="reveal border-t border-secondary-foreground/20 pt-6">
                <span className="font-display text-sm text-primary">{p.step}</span>
                <h3 className="mt-4 text-xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/70">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech */}
      <Section>
        <SectionHeading
          eyebrow="Technologies I use"
          title="Tools chosen for the job, not for the logo"
          intro="I work across the automation platforms and APIs most businesses already touch, and pick whichever keeps your system simplest to maintain."
        />
        <div className="mt-12 flex flex-wrap gap-3">
          {stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <CTAButton to="/tech-stack" variant="ghost">
            Explore the full stack
          </CTAButton>
        </div>
      </Section>

      {/* FAQ */}
      <section className="bg-sand/60 py-24 md:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="The things founders usually ask first"
          />
          <div className="divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                  <span className="font-display">{f.q}</span>
                  <GitBranch className="mt-1 size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-90" />
                </summary>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}

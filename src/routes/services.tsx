import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  Layers,
  LineChart,
  MailCheck,
  Plug,
  Workflow,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { automationServices, technicalSkills } from "@/data/services";
import { discoveryCallHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { ClosingCTA, PageHero, Section, SectionHeading } from "@/components/ui-bits";

import { PERSON_ID, shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "AI & Workflow Automation Services | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Business process automation, CRM and lead management, email follow-ups, appointment scheduling, AI agents and workflow integration by Ifeoma Ossai Tochukwu.",
      },
      {
        property: "og:title",
        content: "AI & Workflow Automation Services | Ifeoma Ossai Tochukwu",
      },
      {
        property: "og:description",
        content:
          "Seven automation services for everyday business operations, each supported by a project in the portfolio.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "AI and workflow automation",
          provider: { "@id": PERSON_ID },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Automation services",
            itemListElement: automationServices.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.summary },
            })),
          },
          areaServed: "Worldwide",
          url: "https://ifeoma-tochukwu.lovable.app/services",
          description:
            "Business process automation, administrative workflow automation, CRM and lead management automation, email and follow-up automation, appointment scheduling automation, AI agents and assistants, and data management and workflow integration.",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/services" }],
  }),
  component: Services,
});

const serviceIcons = {
  "business-process": Workflow,
  administrative: Layers,
  "crm-leads": LineChart,
  "email-follow-up": MailCheck,
  scheduling: CalendarClock,
  "ai-agents": Bot,
  "data-integration": Plug,
} as const;

const engagements = [
  {
    name: "A single workflow",
    fit: "One task or process",
    body: "One repetitive task automated from start to finish, such as a booking confirmation, a reminder or a form that fills in your records.",
  },
  {
    name: "A connected system",
    fit: "Several steps and tools",
    body: "A multi-step workflow that links several tools, for example lead capture, CRM updates, emails and team alerts working together.",
  },
  {
    name: "An AI agent or assistant",
    fit: "Enquiries, drafts and summaries",
    body: "An assistant that answers common questions, drafts content or summarises information, with a person approving the important steps.",
  },
];

const process = [
  {
    step: "01",
    title: "Understand",
    body: "We go through how the process works today and which steps are worth automating.",
  },
  {
    step: "02",
    title: "Design",
    body: "I plan the trigger, the logic, your business rules and what happens when something fails.",
  },
  {
    step: "03",
    title: "Build and test",
    body: "I connect the tools, add any custom logic and test the workflow with realistic data.",
  },
  {
    step: "04",
    title: "Hand over",
    body: "You receive the working workflow, a written guide and a short walkthrough.",
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Automation services"
        title={
          <>
            AI &amp; workflow automation for{" "}
            <span className="text-primary">everyday business tasks</span>
          </>
        }
        intro="I build workflows that take repetitive steps off your team, keep your records up to date and make sure follow-ups happen. Each service below is supported by a project in my portfolio."
      />

      <Section>
        <SectionHeading
          eyebrow="My services"
          title="Seven ways automation can help"
          intro="Start with the task that takes the most time. We can add more once the first workflow is running well."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {automationServices.map((service, index) => {
            const Icon = serviceIcons[service.id];
            return (
              <article key={service.id} className="card-premium reveal flex flex-col p-8">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/8">
                    <Icon className="size-6 text-primary" strokeWidth={1.4} />
                  </div>
                  <span className="font-display text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl leading-snug">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/portfolio"
                  hash={service.project.id}
                  className="mt-6 inline-flex items-center gap-2 pt-2 font-display text-sm font-semibold text-primary"
                >
                  See project: {service.project.label}
                  <ArrowUpRight className="size-4 shrink-0" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="card-premium reveal mt-6 grid gap-6 p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-9">
          <div className="min-w-0">
            <p className="eyebrow">Automation platforms</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              I choose the platform that suits your process and the tools you already use.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {technicalSkills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <Link
            to="/portfolio"
            hash="workflow-automation"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
          >
            See automation projects
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={discoveryCallHref}
            {...externalLinkProps(discoveryCallHref)}
            className="shimmer inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:brightness-[1.06]"
          >
            Book a Discovery Call
            <ArrowUpRight className="size-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 font-display text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            Send a message
          </Link>
        </div>
      </Section>

      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="Ways to work together"
            title={
              <>
                Three shapes of <span className="text-primary">engagement</span>
              </>
            }
            intro="We agree on the scope, the tools and the handover before work begins."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {engagements.map((e) => (
              <div key={e.name} className="card-premium reveal p-8">
                <p className="eyebrow">{e.fit}</p>
                <h3 className="mt-4 text-2xl">{e.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[image:var(--gradient-ink-deep)] py-20 text-secondary-foreground md:py-28">
        <div className="shell">
          <p className="eyebrow">
            <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>
              My process
            </span>
          </p>
          <h2 className="mt-4 max-w-2xl text-[1.75rem] leading-[1.12] md:text-[2.25rem]">
            Four steps, <span className="text-primary">no surprises</span> along the way
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="reveal border-t border-secondary-foreground/12 pt-7">
                <span className="font-display text-sm font-bold text-primary">{p.step}</span>
                <h3 className="mt-5 text-xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/60">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA
        title={
          <>
            Not sure <span className="text-primary">what to automate first</span>?
          </>
        }
        body="Describe the task in your own words. I will tell you whether automation is a good fit, or whether something simpler would solve it."
      />
    </>
  );
}

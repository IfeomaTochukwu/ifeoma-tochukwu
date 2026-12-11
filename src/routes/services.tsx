import { createFileRoute } from "@tanstack/react-router";
import {
  Bot,
  Braces,
  Building2,
  Inbox,
  Mail,
  MessagesSquare,
  Network,
  Repeat,
  Route as RouteIcon,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { ClosingCTA, PageHero, Section, SectionHeading } from "@/components/ui-bits";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Virtual Assistant Services | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Executive and administrative virtual assistant services: inbox and calendar management, meeting support, research, task coordination and optional workflow automation.",
      },
      { property: "og:title", content: "Virtual Assistant Services | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Practical executive and administrative support for international founders, CEOs and business owners, with workflow automation as an additional skill.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Executive and administrative virtual assistance",
          provider: {
            "@type": "Person",
            name: "Ifeoma Ossai Tochukwu",
            url: "https://ifeoma-tochukwu.lovable.app",
          },
          areaServed: "Worldwide",
          url: "https://ifeoma-tochukwu.lovable.app/services",
          description:
            "Executive assistance, administrative support, inbox and calendar management, research, task coordination and workflow automation.",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/services" }],
  }),
  component: Services,
});

const supportServices = [
  {
    icon: Inbox,
    title: "Inbox & correspondence",
    outcome: "Important messages kept in view",
    body: "Organising your inbox, drafting correspondence and tracking follow-ups according to your preferences.",
  },
  {
    icon: Users,
    title: "Calendar & meeting support",
    outcome: "A clearer, better coordinated schedule",
    body: "Coordinating appointments, preparing agendas and keeping meeting notes and action items organised.",
  },
  {
    icon: Building2,
    title: "Executive assistance",
    outcome: "Support around your daily priorities",
    body: "Helping manage the details behind a busy working day, from preparation and reminders to coordinating requests.",
  },
  {
    icon: Braces,
    title: "Documents & records",
    outcome: "Information you can find and use",
    body: "Preparing documents, updating spreadsheets and organising business records with attention to detail.",
  },
  {
    icon: MessagesSquare,
    title: "Research & reporting",
    outcome: "Useful information, clearly presented",
    body: "Gathering information, summarising findings and preparing updates that help you make informed decisions.",
  },
  {
    icon: RouteIcon,
    title: "Task & project coordination",
    outcome: "Next steps that stay on your radar",
    body: "Maintaining task lists, tracking progress and following up on action items so work keeps moving.",
  },
];

const services = [
  {
    icon: Sparkles,
    title: "AI workflow automation",
    outcome: "Judgement-style tasks handled at machine speed",
    body: "Sorting enquiries, summarising documents, drafting replies, tagging records. The reading-and-deciding work that used to need a person, now handled consistently with a human approving the output.",
  },
  {
    icon: Workflow,
    title: "Business process automation",
    outcome: "Whole processes that complete without chasing",
    body: "Onboarding, approvals, handovers and renewals mapped end to end and rebuilt so each step triggers the next automatically, with clear ownership when something needs a human.",
  },
  {
    icon: Network,
    title: "Make.com automation",
    outcome: "Complex, multi-branch scenarios built to last",
    body: "For processes with real conditions and exceptions. I build visually clear scenarios with error handling, so your team can see exactly what happens and when.",
  },
  {
    icon: Repeat,
    title: "Zapier automation",
    outcome: "Fast wins between the tools you already pay for",
    body: "Ideal for straightforward connections that need to work reliably from day one, set up cleanly rather than stacked into an unmaintainable pile of Zaps.",
  },
  {
    icon: Bot,
    title: "n8n automation",
    outcome: "Advanced logic with full control over your data",
    body: "When you need custom logic, self-hosting, or workflows that go beyond what off-the-shelf connectors allow, without giving up maintainability.",
  },
  {
    icon: Building2,
    title: "CRM automation",
    outcome: "A pipeline that reflects reality without manual updates",
    body: "Records created, enriched, updated and moved by the work itself. No more end-of-week tidying to make the CRM match what actually happened.",
  },
  {
    icon: Users,
    title: "Lead management automation",
    outcome: "Every enquiry captured, scored and owned",
    body: "Leads from every source funnelled into one prioritised queue with context attached, routed to the right person and escalated if nobody responds.",
  },
  {
    icon: Mail,
    title: "Email automation",
    outcome: "Timely follow-up that still sounds like you",
    body: "Sequences triggered by behaviour rather than guesswork, with personalisation pulled from your real data and clear rules for when a human takes over.",
  },
  {
    icon: RouteIcon,
    title: "Workflow optimisation",
    outcome: "Fewer steps before anything gets automated",
    body: "A review of an existing process or automation to remove duplication, tighten hand-offs and fix the parts that quietly fail. Often the cheapest improvement available.",
  },
  {
    icon: Braces,
    title: "API integrations",
    outcome: "Systems that share the same version of the truth",
    body: "Custom connections between tools that don't natively talk, built with webhooks, REST APIs and clean data handling, documented so future changes are simple.",
  },
  {
    icon: MessagesSquare,
    title: "Automation consulting",
    outcome: "A clear plan before you spend on building",
    body: "An audit of where your time goes, what's worth automating, in what order, and what it would realistically cost and return. Useful even if you build it yourself.",
  },
  {
    icon: Inbox,
    title: "Ongoing support & maintenance",
    outcome: "Someone watching the systems you depend on",
    body: "Monitoring, adjustments as your process changes, and quick fixes when a connected tool updates. Optional, and easy to stop when you no longer need it.",
  },
];

const engagements = [
  {
    name: "Ongoing support",
    fit: "Regular executive & administrative assistance",
    body: "Support for recurring responsibilities, with priorities, communication and availability agreed around your needs.",
  },
  {
    name: "Focused administrative project",
    fit: "A defined task or short-term need",
    body: "Help organising records, preparing documents, researching a topic or coordinating a specific piece of work.",
  },
  {
    name: "Workflow automation",
    fit: "An additional skill for repetitive tasks",
    body: "A scoped automation project to simplify a recurring process. We agree on the tools, timing and handover before work begins.",
  },
];

const process = [
  {
    step: "01",
    title: "Understand",
    body: "We discuss your responsibilities, priorities and the tasks you want to delegate.",
  },
  {
    step: "02",
    title: "Agree",
    body: "We clarify the scope, preferred tools, communication and expectations.",
  },
  {
    step: "03",
    title: "Support",
    body: "I work through the agreed priorities, keep information organised and share progress updates.",
  },
  {
    step: "04",
    title: "Review",
    body: "We check what is working and adjust the support as your needs change.",
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="What I do"
        title={
          <>
            Executive &amp; administrative support for{" "}
            <span className="text-primary">your working day</span>
          </>
        }
        intro="From managing your inbox and calendar to organising documents and coordinating tasks, I provide reliable support that helps you focus on leading your business. Workflow automation is an additional service for recurring administrative tasks that can be simplified."
      />

      <Section>
        <SectionHeading
          eyebrow="My primary services"
          title="Executive & administrative assistance"
          intro="Practical support tailored to founders, CEOs, executives, entrepreneurs and business owners."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {supportServices.map((service) => (
            <article key={service.title} className="card-premium reveal flex flex-col p-8">
              <service.icon className="size-6 text-primary" strokeWidth={1.4} />
              <h2 className="mt-6 text-2xl leading-snug">{service.title}</h2>
              <p className="mt-3 text-sm text-clay">{service.outcome}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 border-t border-border pt-12">
          <SectionHeading
            eyebrow="An additional skill"
            title="Workflow automation & connected tools"
            intro="These services complement my executive and administrative support by reducing repetitive work."
          />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="card-premium reveal flex flex-col p-8">
              <s.icon className="size-6 text-primary" strokeWidth={1.4} />
              <h2 className="mt-6 text-2xl leading-snug">{s.title}</h2>
              <p className="mt-3 text-sm text-clay">{s.outcome}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </article>
          ))}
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
            intro="We agree on the responsibilities, priorities and expectations before work begins."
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
            Not sure <span className="text-primary">which of these you need</span>?
          </>
        }
        body="Describe the problem in your own words. I'll tell you which service fits, or whether something simpler would solve it."
      />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ogImageUrl } from "@/lib/site-config";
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
      { title: "Automation Services | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Workflow automation, CRM and lead management, email automation, API integrations and consulting, presented as business outcomes, not feature lists.",
      },
      { property: "og:title", content: "Automation Services | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "From a single connected workflow to a full operations rebuild, delivered in stages with documentation your team can use.",
      },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:image", content: ogImageUrl },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "AI workflow automation and integration consulting",
          provider: {
            "@type": "Person",
            name: "Ifeoma Ossai Tochukwu",
            url: "https://ifeoma-tochukwu.lovable.app",
          },
          areaServed: "Worldwide",
          url: "https://ifeoma-tochukwu.lovable.app/services",
          description:
            "Workflow automation, CRM and lead management, email automation, API integrations and automation consulting.",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/services" }],
  }),
  component: Services,
});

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
    name: "Focused build",
    fit: "One process, one workflow",
    body: "Best when you know exactly which task is costing you time. Discovery, build, test and handover, usually live in one to three days for a simple flow, four to seven days if it spans several tools.",
  },
  {
    name: "Operations rebuild",
    fit: "Several connected processes",
    body: "A staged programme across onboarding, sales and reporting. Delivered in phases so value arrives before the whole thing is finished.",
  },
  {
    name: "Consulting & audit",
    fit: "You need direction first",
    body: "A structured review of your operations with a prioritised automation roadmap, effort estimates and expected returns.",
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

function Services() {
  return (
    <>
      <PageHero
        eyebrow="What I do"
        title={<>Custom workflows and AI agents that run your business <span className="text-primary">on autopilot</span></>}
        intro="Most small teams lose ten to twenty hours a week to work a system could be doing: copying data between tools, retyping the same details, chasing people for replies, sending the follow up that everyone forgot. I build the workflows and AI agents that take that off your plate, connect the tools you already pay for, and keep running while you sleep. Every build is tested before handover, documented in plain English, and comes with error alerts so you know the moment something needs a look. Not sure what to automate first? Tell me what your week looks like and I'll point at the highest impact place to start, free."
      />


      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
            title={<>Three shapes of <span className="text-primary">engagement</span></>}
            intro="Whichever route you take, you'll know the scope, the sequence and what success looks like before anything is built."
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
            <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>My process</span>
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
        title={<>Not sure <span className="text-primary">which of these you need</span>?</>}
        body="Describe the problem in your own words. I'll tell you which service fits, or whether something simpler would solve it."
      />
    </>
  );
}

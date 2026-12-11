import { createFileRoute, Link } from "@tanstack/react-router";
import { discoveryCallHref } from "@/lib/site-config";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";

const profileFaqs = [
  {
    q: "What does Ifeoma Ossai Tochukwu do?",
    a: "Ifeoma Ossai Tochukwu is an AI and Workflow Automation Specialist and an Executive and Administrative Virtual Assistant. On this website she presents her automation work: workflows that reduce repetitive tasks, manage information, improve follow-ups and simplify daily operations.",
  },
  {
    q: "What automation services does she offer?",
    a: "Business process automation, administrative workflow automation, CRM and lead management automation, email and follow-up automation, appointment scheduling automation, AI agents and assistants, and data management and workflow integration.",
  },
  {
    q: "Which automation tools does she use?",
    a: "She builds with n8n, Zapier, Make.com and GoHighLevel, and connects them to tools such as Airtable, Google Workspace, Slack, AI models, APIs and webhooks. The full list is on the Tools page.",
  },
  {
    q: "What kinds of automation projects has she built?",
    a: "Her portfolio includes an AI customer support and consultation booking agent, an AI content generator with human approval, lead capture and enquiry management, resume screening, appointment booking, payment follow-up and smart order routing. Each project is labelled as a demonstration project or client work.",
  },
  {
    q: "How does her administrative background help with automation?",
    a: "She has done the daily work that automation replaces, such as inbox and calendar management, data entry and client follow-ups. That helps her understand a business process and identify the steps worth automating.",
  },
  {
    q: "Does she also offer executive and administrative support?",
    a: "Yes. Executive and administrative virtual assistance is her primary career. That work is presented in a separate portfolio at https://gamma.app/docs/Ifeoma-Ossai-Tochukwu-Portfolio-1muksoyw3njjslz",
  },
  {
    q: "Does she work with international clients remotely?",
    a: "Yes. Ifeoma is based in Nigeria and works with clients remotely. You can reach her by email, WhatsApp, LinkedIn, Upwork or a scheduled discovery call.",
  },
  {
    q: "How can a business owner hire her?",
    a: "Book a free discovery call, send a message through the contact form, email ifeomaossai01@gmail.com or hire her through her Upwork profile. The discovery call covers the process you want to automate and the tools you use before any work starts.",
  },
];

const workingFaqs = [
  {
    q: "How do we get started?",
    a: "We start with a discovery call to go through the process you want to automate and the tools you use. We agree on the scope, timing and handover before I build anything.",
  },
  {
    q: "How long does an automation project usually take?",
    a: "A simple two-app workflow is usually delivered in 1 to 3 days. A multi-step workflow connecting several tools with AI steps and error handling takes 4 to 7 days. A larger operations build across several departments runs 2 to 4 weeks, delivered in stages so you see value early.",
  },
  {
    q: "What do you need for an automation project?",
    a: "A clear picture of the outcome you want, a quick walkthrough of how the process runs today, and access to the tools involved. If you are not sure what you need, just describe the problem in plain English and I will map the workflow for you before anything is built.",
  },
  {
    q: "I have never used n8n or automation tools before. Is that a problem?",
    a: "Not at all. I build, test and hand everything over with documentation and a short video walkthrough, so you can run, monitor and adjust it without a technical background.",
  },
  {
    q: "How do I know which processes are worth automating?",
    a: "That is the first thing we work out together. Anything repetitive, rule-based and done more than a few times a week is a strong candidate. If a process is still changing week to week, I will usually recommend stabilising it before we automate it.",
  },
  {
    q: "Can you connect a tool that is not on your list?",
    a: "Usually yes. If a platform has an API or webhook, it can be connected, even without a native integration. Send me the tools you use and I will confirm before we start.",
  },
  {
    q: "Do I need to change the tools my team already uses?",
    a: "Almost never. Most of my work connects the tools you have. If something genuinely cannot do what you need, I will say so and explain the trade-offs before anything is replaced.",
  },
  {
    q: "Do you include revisions and support after delivery?",
    a: "Yes. Every build includes revisions until the workflow behaves the way we agreed, plus a support window after handover. Ongoing maintenance is available if you would rather someone kept watch on it for you.",
  },
  {
    q: "What happens if an automation breaks?",
    a: "Every build includes error handling, retries and alerts, so failures surface immediately rather than silently. You will know something needs attention before your customers do.",
  },
  {
    q: "Are there ongoing costs after the build?",
    a: "The build itself is a one-off. Any running costs come from the platforms you use, such as your n8n plan or hosting and any AI usage. I will always flag those before we start so there are no surprises.",
  },
  {
    q: "Is my business data safe?",
    a: "Automations run inside your own accounts and workspaces wherever possible, with access scoped to only what a workflow needs. I document every connection so you always know what talks to what.",
  },
  {
    q: "What does an automation project cost?",
    a: "Pricing depends on the scope and complexity of what you need automated. After our discovery call, I send a clear proposal with a fixed quote. Smaller single-workflow projects start lower than a full multi-department operations build.",
  },
  {
    q: "Can you work with my existing team?",
    a: "Absolutely. I can hand over fully documented workflows your team can maintain, or stay on for ongoing support. Whatever level of involvement works best for you.",
  },
];

const faqGroups = [
  { id: "about-ifeoma", heading: "About Ifeoma and her automation services", items: profileFaqs },
  {
    id: "working-together",
    heading: "Working together on an automation project",
    items: workingFaqs,
  },
];

const faqs = [...profileFaqs, ...workingFaqs];

const relatedPages = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/tech-stack", label: "Tools" },
  { to: "/about", label: "About Ifeoma" },
  { to: "/contact", label: "Contact" },
] as const;

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { title: "Workflow Automation FAQ | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Answers about the automation services Ifeoma Ossai Tochukwu offers, the tools she uses, timelines, costs, data safety and how to hire her.",
      },
      { property: "og:title", content: "Workflow Automation FAQ | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Questions about AI and workflow automation projects, tools, timelines, support after delivery and getting started.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/faq" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title={
          <>
            Questions about <span className="text-primary">workflow automation</span>
          </>
        }
        intro="Everything you need to know before we start working together. Still have a question? Send an enquiry and I'll get back to you within one business day."
      />

      <Section className="bg-sand/50">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-14">
            {faqGroups.map((group) => (
              <section key={group.id} aria-labelledby={group.id}>
                <h2 id={group.id} className="text-[1.5rem] leading-[1.15] md:text-[1.85rem]">
                  {group.heading}
                </h2>
                <div className="mt-4 divide-y divide-border">
                  {group.items.map((f) => (
                    <details key={f.q} className="group py-6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                        <h3 className="font-display text-lg">{f.q}</h3>
                        <ChevronDown
                          aria-hidden="true"
                          className="mt-1 size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                        />
                      </summary>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <nav aria-label="Related pages" className="mt-12">
            <p className="text-sm font-semibold text-foreground">Read more</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {relatedPages.map((p) => (
                <li key={p.to}>
                  <Link
                    to={p.to}
                    className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-14 rounded-2xl border border-border bg-card p-8 text-center">
            <MessagesSquare className="mx-auto size-7 text-primary" />
            <h2 className="mt-4 font-display text-xl">Still have a question?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Reach out and I'll respond within one business day.
            </p>
            <a
              href={discoveryCallHref}
              target="_blank"
              rel="noopener noreferrer external"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-display text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110"
            >
              Book a free discovery call
            </a>
          </div>
        </div>
      </Section>

      <ClosingCTA />
    </>
  );
}

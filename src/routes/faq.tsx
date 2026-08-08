import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { ogImageUrl } from "@/lib/site-config";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";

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
    a: "A simple single workflow can be live in two to seven days. A multi-step workflow connecting several tools takes two to four weeks. A larger operations overhaul across several departments runs four to eight weeks, delivered in stages so you see value early.",
  },
  {
    q: "What happens if an automation breaks?",
    a: "Every build includes error handling and alerts, so failures surface immediately rather than silently. After handover there's a support window, and ongoing maintenance is available if you'd prefer someone watching it for you.",
  },
  {
    q: "Is my business data safe?",
    a: "Automations run inside your own accounts and workspaces wherever possible, with access scoped to only what a workflow needs. I document every connection so you always know what talks to what.",
  },
  {
    q: "What does it cost to work with you?",
    a: "Pricing depends on the scope and complexity of what you need automated. After our discovery call, I send a clear proposal with a fixed quote, so there are no surprises. Smaller single-workflow projects start lower than a full multi-department operations build.",
  },
  {
    q: "Can you work with my existing team?",
    a: "Absolutely. I can hand over fully documented workflows your team can maintain, or stay on for ongoing support. Whatever level of involvement works best for you.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Answers to the most common questions about workflow automation, timelines, tooling, data safety and working with Ifeoma Ossai Tochukwu.",
      },
      { property: "og:title", content: "FAQ | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Answers to common questions about workflow automation, project timelines, tooling and data safety.",
      },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:image", content: ogImageUrl },
      { property: "og:url", content: "https://efficiency-elegance.lovable.app/faq" },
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
    links: [{ rel: "canonical", href: "https://efficiency-elegance.lovable.app/faq" }],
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
            The things founders usually{" "}
            <span className="text-primary">ask first</span>
          </>
        }
        intro="Everything you need to know before we start working together. Still have a question? Send an enquiry and I'll get back to you within one business day."
      />

      <Section className="bg-sand/60">
        <div className="mx-auto max-w-3xl">
          <div className="divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                  <span className="font-display">{f.q}</span>
                  <ChevronDown className="mt-1 size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-card p-8 text-center">
            <MessagesSquare className="mx-auto size-7 text-primary" />
            <h3 className="mt-4 font-display text-xl">Still have a question?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Reach out and I'll respond within one business day.
            </p>
            <a
              href="https://calendly.com/ifeomaossai01/free-ai-automation-discovery-call"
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

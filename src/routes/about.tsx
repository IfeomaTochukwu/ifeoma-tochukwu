import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA, PageHero, Section, ImagePlaceholder } from "@/components/ui-bits";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ifeoma Ossai Tochukwu — Automation & Workflow Consultant" },
      {
        name: "description",
        content:
          "How I got into automation, how I approach problems, and why I care so much about giving business owners their time back.",
      },
      { property: "og:title", content: "About Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "A workflow consultant who starts with your process, not a tool — and leaves behind systems your team can actually run.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    title: "Clarity before cleverness",
    body: "A simple workflow that everyone understands beats an elegant one only I can maintain. I optimise for the version your team can explain to a new hire.",
  },
  {
    title: "Honest scoping",
    body: "If automation isn't the right fix, I'll tell you. Sometimes the answer is a cleaner form, a changed handover, or removing a step entirely.",
  },
  {
    title: "Ownership stays with you",
    body: "Your accounts, your data, your documentation. I build systems you keep, not dependencies you rent.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="I build quiet systems that give people their time back"
        intro="I'm Ifeoma Ossai Tochukwu — an AI automation specialist working with founders, agencies and operations teams who know their business is running on too much manual effort."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-7 text-lg leading-relaxed text-muted-foreground">
            <p>
              My interest in automation started with frustration rather than technology. I kept
              watching capable people spend their best hours copying information between tools,
              chasing updates, and rebuilding the same report every week. The work mattered. The
              way it was being done didn't have to be that heavy.
            </p>
            <p>
              So I started taking those processes apart. First for teams I worked with, then for
              clients who'd heard I could make a messy operation behave. What I found is that most
              businesses don't have a software problem — they have a hand-off problem. Information
              stops moving, and someone becomes the human bridge between two systems that were
              never introduced properly.
            </p>
            <p>
              That's the work I do now: mapping how things actually move through a business,
              finding where they stall, and building automations that carry the load reliably.
              Sometimes that's a single connection between a form and a CRM. Sometimes it's an
              entire onboarding pipeline with AI handling the drafting and sorting in between.
            </p>
            <p>
              I approach every problem the same way — understand it deeply before touching a tool.
              I ask uncomfortable questions about edge cases, because edge cases are what break
              automations three weeks after launch. I test against real data rather than tidy
              examples. And I write things down, so the system outlives my involvement.
            </p>
            <p>
              What I genuinely enjoy is the moment a client tells me they forgot a process existed
              because it stopped needing them. That's the goal: work that continues, quietly and
              correctly, while the people in the business get on with the things only people can
              do.
            </p>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-card aspect-[4/5]">
              <img
                src={portraitAsset.url}
                alt="Ifeoma Ossai Tochukwu — AI Automation Specialist and Workflow Consultant"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="card-premium p-7">
              <p className="eyebrow">Currently</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Working with a small number of clients at a time on automation builds and
                operations reviews. Available for consulting engagements and long-term
                maintenance.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-sand/60 py-24 md:py-32">
        <div className="shell grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="card-premium reveal p-8">
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCTA
        title="If your operations feel heavier than they should, let's talk."
        body="Tell me what your week looks like and where the time goes. I'll point out what can be automated and what shouldn't be."
      />
    </>
  );
}

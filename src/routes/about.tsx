import { createFileRoute } from "@tanstack/react-router";
import { ogImageUrl } from "@/lib/site-config";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ifeoma Ossai Tochukwu | Workflow Consultant" },
      {
        name: "description",
        content:
          "How I got into automation, how I approach problems, and why I care so much about giving business owners their time back.",
      },
      { property: "og:title", content: "About Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "A workflow consultant who starts with your process, not a tool, and leaves behind systems your team can actually run.",
      },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:image", content: ogImageUrl },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/about" }],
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
        title={<>I help teams replace manual work with systems that <span className="text-primary">actually hold up</span></>}
        intro="I'm Ifeoma Ossai Tochukwu, an AI automation specialist. I build n8n, Make and Zapier workflows and AI agents for founders, agencies and operations teams who are losing ten to twenty hours a week to work a system should be doing."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] md:text-[2.25rem]">
              Designing <span className="text-primary">Smarter Ways</span> To Work
            </h2>
            <div className="mt-8 space-y-7 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm Ifeoma, an AI Automation Specialist. I help small businesses and busy teams
                spend less time on repetitive work and more time on the things that actually need
                their attention.
              </p>
              <p>
                When I work with a business, I don't come in assuming everything needs to be
                automated. I first want to understand how you currently do things. What takes up
                the most time? What do you keep forgetting to follow up on? What do you have to
                check yourself every single time?
              </p>
              <p>
                Then we look at what's taking up your time and what can be made easier. If
                something keeps eating up your time for no good reason, I want to find a better
                way to handle it.
              </p>
              <p>
                The best part for me is seeing a client realise, "Wait, I don't have to do this
                anymore?" When the repetitive stuff is taken care of, they can focus on running
                their business instead of constantly stopping to deal with things that could have
                been handled automatically.
              </p>
              <p>
                If your week feels heavier than it should, I can almost guarantee there is at
                least one task on your plate that does not need to be there. Let's find it and
                remove it, so you can get back to the work you actually started this business to
                do.
              </p>
            </div>
          </div>


          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-card aspect-[3/4]">
              <img
                src={portraitAsset.url}
                alt="Ifeoma Ossai Tochukwu, AI Automation Specialist and Workflow Consultant"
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

      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <h2 className="text-[1.75rem] md:text-[2.25rem]">How I <span className="text-primary">work</span></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="card-premium reveal p-8">
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
          </div>
        </div>
      </section>

      <ClosingCTA
        title={<>If your operations feel heavier than they should, <span className="text-primary">let's talk</span>.</>}
        body="Tell me what your week looks like and where the time goes. I'll point out what can be automated and what shouldn't be."
      />
    </>
  );
}

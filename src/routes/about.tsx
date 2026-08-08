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
      { property: "og:url", content: "https://efficiency-elegance.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://efficiency-elegance.lovable.app/about" }],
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
        title={<>I build quiet systems that give people their <span className="text-primary">time back</span></>}
        intro="I'm Ifeoma Ossai Tochukwu, an AI automation specialist working with founders, agencies and operations teams who know their business is running on too much manual effort."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-7 text-lg leading-relaxed text-muted-foreground">
            <p>
              It started with a spreadsheet. I was spending an entire afternoon moving customer names
              from one sheet to another, and at some point I caught myself thinking, "I'm really
              spending my Tuesday doing this?" The work needed to be done, but I couldn't shake the
              feeling that there had to be a better use of my time. That made me start paying attention to
              all the little things we do over and over again, simply because that's how we've always done
              them. And that's what first pulled me into automation.
            </p>
            <p>
              I'm Ifeoma, an AI Automation Specialist. I help small businesses and busy teams build
              systems that handle the repetitive stuff so the people can focus on the parts that
              actually need a human brain. Lead enquiries, booking confirmations, follow-up emails,
              candidate screening, order updates. The kind of work that quietly eats your afternoon if
              nobody stops to ask why.
            </p>
            <p>
              My approach is pretty simple. I start by watching how work actually happens in your
              business, not by throwing tools at the problem. I ask questions that might make you
              pause: "Why does this email need a person to send it?" "How many times a week does
              someone retype the same information?" "What breaks when you're on holiday?" Then I build
              something that removes the friction without removing the human touch.
            </p>
            <p>
              I don't believe in automating everything for the sake of it. Some conversations need a
              real voice. Some decisions need a real brain. Some clients need to feel like you actually
              showed up for them, not like a robot did. But the scheduling, sorting, reminding, and
              copying? That stuff is usually better handled by a calm, reliable system that never
              forgets, never gets moody, and never needs a second cup of coffee.
            </p>
            <p>
              What I love most is the moment a client realises they have their time back. They stop
              checking the same inbox thread at 10pm. They stop chasing people for updates. They stop
              doing work that a machine could have handled while they slept. That is the part that
              makes me smile.
            </p>
            <p>
              If your week feels heavier than it should, I can almost guarantee there is at least one
              task on your plate that does not need to be there. Let's find it and remove it, so you
              can get back to the work you actually started this business to do.
            </p>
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

      <section className="bg-sand/60 py-24 md:py-32">
        <div className="shell">
          <h2 className="text-[2rem] md:text-[2.5rem]">How I <span className="text-primary">work</span></h2>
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

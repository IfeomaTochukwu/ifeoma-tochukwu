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
        title={<>I help teams replace manual work with systems that <span className="text-primary">actually hold up</span></>}
        intro="I'm Ifeoma Ossai Tochukwu, an AI automation specialist. I build n8n, Make and Zapier workflows and AI agents for founders, agencies and operations teams who are losing ten to twenty hours a week to work a system should be doing."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-7 text-lg leading-relaxed text-muted-foreground">
            <p>
              I build automated workflows and AI agents for small teams that are still running on
              copy and paste. Enquiries answered while you sleep, bookings confirmed without anyone
              touching a calendar, invoices chased politely until they get paid, applications sorted
              before you open your laptop. If a task happens more than twice a week and follows a
              pattern, it usually doesn't need a person.
            </p>
            <p>
              I got into this the ordinary way, by being the person the admin kept landing on. Sheets
              to update, reminders to send, the same information moved from one place to another
              because that's how it had always been done. Once I saw how much of a week that quietly
              eats, I couldn't unsee it. I started building small systems to take those tasks off my
              own plate, and I liked the work far more than the work it replaced.
            </p>
            <p>
              So I went all in on it. I trained properly, built workflow after workflow, broke them
              on purpose to learn how they fail, and rebuilt them until they held. The projects on my
              portfolio page are real, working builds: customer enquiry response, appointment
              booking, resume screening, payment follow-up, smart order routing. You can open them
              and see exactly how each one is wired.
            </p>
            <p>
              I work in n8n, Make and Zapier, with OpenAI and Claude for the parts that need
              judgement, and I connect whatever you already pay for: your CRM, your inbox, your
              sheets, your forms, your payment tool. When something has no native integration, I
              build the connection with APIs and webhooks rather than telling you it can't be done.
            </p>
            <p>
              How I work is simple. We start with a short call about your week, not your tools. I map
              the process, tell you honestly which parts are worth automating and which are not, then
              build, test it against real data, and hand it over with documentation and a short video
              walkthrough. Every build ships with error handling and alerts, so if something breaks
              you hear it from the system, not from an angry customer.
            </p>
            <p>
              I won't automate everything for the sake of it. Some conversations need a real voice.
              Some decisions need a real brain. But the scheduling, sorting, reminding and copying is
              better handled by something calm and reliable that never forgets and never needs a
              second cup of coffee.
            </p>
            <p>
              I'm early in this career and I treat that as an advantage for you. You get my full
              attention, quick turnaround, and someone who genuinely wants your build to work,
              because my reputation is being written right now. If your week feels heavier than it
              should, tell me what it looks like and I'll show you where to start.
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

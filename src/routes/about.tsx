import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Ifeoma Ossai Tochukwu | Executive Virtual Assistant" },
      {
        name: "description",
        content:
          "Meet Ifeoma Ossai Tochukwu, an executive and administrative virtual assistant supporting international founders, CEOs and business owners.",
      },
      { property: "og:title", content: "About Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Thoughtful executive and administrative support, clear communication and workflow automation as an additional skill.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/about" }],
  }),
  component: About,
});

const values = [
  {
    title: "Clarity and organisation",
    body: "I keep priorities, documents and next steps clear so you spend less time searching for information and more time making decisions.",
  },
  {
    title: "Thoughtful communication",
    body: "I clarify expectations, share useful updates and ask questions when needed, so you know where things stand.",
  },
  {
    title: "Care with your information",
    body: "I work carefully with business information and follow your preferences for access, documentation and confidentiality.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Reliable support for the people{" "}
            <span className="text-primary">leading the business</span>
          </>
        }
        intro="I'm Ifeoma Ossai Tochukwu, an Executive & Administrative Virtual Assistant. I help international founders, CEOs, executives and business owners stay organised and keep daily responsibilities moving."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] md:text-[2.25rem]">
              Support that brings <span className="text-primary">clarity to your day</span>
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                When you are leading a business, the small responsibilities can take up a surprising
                amount of your day. Messages need replies, calendars need attention, documents need
                organising and someone needs to follow up. I help you manage those details so you
                can give your attention to the bigger picture.
              </p>
              <p>
                My primary work is executive and administrative support. From inbox and calendar
                management to meeting preparation, research, record keeping and task coordination, I
                provide practical assistance shaped around your priorities and working style.
              </p>
              <p>
                I start by understanding how you work, what you want to delegate and how you prefer
                to communicate. That helps us build a working relationship with clear expectations,
                organised information and dependable follow-through.
              </p>
              <p>
                Workflow automation is an additional skill I bring to that support. When a recurring
                administrative task can be simplified, I can use tools such as n8n, Make and Zapier
                to reduce repetitive steps. My portfolio includes examples across enquiries,
                scheduling, recruitment and follow-ups.
              </p>
              <p>
                Whether you need help managing a busy week or ongoing support behind the scenes, my
                focus is on making your daily responsibilities more manageable so you can
                concentrate on growing your business.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-card aspect-[3/4]">
              <img
                src={portraitAsset.url}
                alt="Ifeoma Ossai Tochukwu, Executive and Administrative Virtual Assistant"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="card-premium p-7">
              <p className="eyebrow">Currently</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Supporting founders, executives and business owners with daily administration,
                organisation and task coordination. Workflow automation is available as an
                additional service.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <h2 className="text-[1.75rem] md:text-[2.25rem]">
            How I <span className="text-primary">work</span>
          </h2>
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
        title={
          <>
            If your operations feel heavier than they should,{" "}
            <span className="text-primary">let's talk</span>.
          </>
        }
        body="Tell me what your week looks like and which responsibilities you would like to delegate. Let's find the right support for you."
      />
    </>
  );
}

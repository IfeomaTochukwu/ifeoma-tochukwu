import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";
import { ArrowUpRight } from "lucide-react";
import { discoveryCallHref } from "@/lib/site-config";
import { PERSON_ID, SITE_URL, WEBSITE_ID, shareImageMeta } from "@/lib/seo";
import { externalLinkProps } from "@/lib/external-links";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Ifeoma Ossai Tochukwu | Remote Executive Assistant" },
      {
        name: "description",
        content:
          "Meet Ifeoma Ossai Tochukwu, an Executive and Administrative Virtual Assistant based in Nigeria, supporting international founders, CEOs and business owners remotely.",
      },
      { property: "og:title", content: "About Ifeoma Ossai Tochukwu | Remote Executive Assistant" },
      {
        property: "og:description",
        content:
          "Remote executive and administrative support from Nigeria, with workflow automation as an additional skill.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/about" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/about#profilepage`,
          url: `${SITE_URL}/about`,
          name: "About Ifeoma Ossai Tochukwu",
          inLanguage: "en",
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Ifeoma Ossai Tochukwu",
            jobTitle: "Executive & Administrative Virtual Assistant",
            image: `${SITE_URL}${portraitAsset.url}`,
            address: { "@type": "PostalAddress", addressCountry: "NG" },
            sameAs: [
              "https://www.linkedin.com/in/ifeoma-ossai",
              "https://www.upwork.com/freelancers/~01874046ed11a95a09",
            ],
          },
        }),
      },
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
        intro="I'm Ifeoma Ossai Tochukwu, an Executive and Administrative Virtual Assistant based in Nigeria. I support international founders, CEOs and business owners remotely."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] md:text-[2.25rem]">
              Support that brings <span className="text-primary">clarity to your day</span>
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Running a business comes with a long list of small tasks. Emails need replies,
                meetings need scheduling, documents need organising and someone has to follow up. I
                take care of those details so you can give your time to the work only you can do.
              </p>
              <p>
                My main work is executive and administrative support. That includes calendar and
                inbox management, meeting coordination, travel planning, document preparation, data
                entry, research and keeping tasks on track.
              </p>
              <p>
                I also help with day-to-day operations, such as lead generation, database and CRM
                updates, client onboarding and follow-ups.
              </p>
              <p>
                I work remotely from Nigeria with clients in different time zones. Before we start,
                I learn how you like to work, what you want to hand over and how you prefer to
                communicate. From there, I keep things organised and keep you updated.
              </p>
              <p>
                Workflow automation is an additional skill. When a task repeats often, I can set it
                up to run on its own using n8n, Zapier, Make.com or GoHighLevel. You can see
                examples in my portfolio.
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
              <p className="eyebrow">Based in Nigeria, working remotely</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Available for executive and administrative support for founders, CEOs and business
                owners in different time zones. Workflow automation is available as an additional
                service.
              </p>
              <a
                href={discoveryCallHref}
                {...externalLinkProps(discoveryCallHref)}
                className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
              >
                Book a Discovery Call <ArrowUpRight className="size-4" />
              </a>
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
            If your week feels heavier than it should,{" "}
            <span className="text-primary">let's talk</span>.
          </>
        }
        body="Tell me what your week looks like and which responsibilities you would like to delegate. Let's find the right support for you."
      />
    </>
  );
}

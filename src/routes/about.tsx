import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA, PageHero, Section } from "@/components/ui-bits";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";
import { ArrowUpRight } from "lucide-react";
import { adminPortfolioHref, discoveryCallHref } from "@/lib/site-config";
import {
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
  jobTitles,
  profileLinks,
  shareImageMeta,
} from "@/lib/seo";
import { externalLinkProps } from "@/lib/external-links";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Ifeoma Ossai Tochukwu | AI & Workflow Automation" },
      {
        name: "description",
        content:
          "Meet Ifeoma Ossai Tochukwu, an Executive and Administrative Virtual Assistant based in Nigeria with additional expertise in AI and workflow automation.",
      },
      { property: "og:title", content: "About Ifeoma Ossai Tochukwu | AI & Workflow Automation" },
      {
        property: "og:description",
        content:
          "How a background in executive and administrative support shapes the automation workflows Ifeoma Ossai Tochukwu builds.",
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
            jobTitle: jobTitles,
            image: `${SITE_URL}${portraitAsset.url}`,
            address: { "@type": "PostalAddress", addressCountry: "NG" },
            sameAs: profileLinks,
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
    title: "Process first, tools second",
    body: "I map how the task is done today before building anything, so the workflow fits the way your team already works.",
  },
  {
    title: "Simple, clear communication",
    body: "I explain what a workflow does in plain English, share progress and ask questions when something is unclear.",
  },
  {
    title: "Care with your information",
    body: "Workflows run inside your own accounts where possible, and I only ask for the access a workflow needs.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Automation built by someone who{" "}
            <span className="text-primary">knows the admin work</span>
          </>
        }
        intro="I'm Ifeoma Ossai Tochukwu, an Executive and Administrative Virtual Assistant with additional expertise in AI and workflow automation. I am based in Nigeria and work with clients remotely."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] md:text-[2.25rem]">
              From doing the tasks to <span className="text-primary">automating them</span>
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                My work started with executive and administrative support: managing inboxes and
                calendars, booking meetings, updating records, preparing documents and following up
                with clients.
              </p>
              <p>
                Doing that work every day showed me where time goes. The same details get copied
                from a form into a spreadsheet. The same reminder gets written again each week. A
                follow-up is missed because everyone is busy.
              </p>
              <p>
                That is why I learned automation. I now build workflows that handle those repeated
                steps, using n8n, Zapier, Make.com and GoHighLevel, connected to tools such as
                Airtable, Google Workspace and AI models.
              </p>
              <p>
                My administrative background helps me understand a business process before I
                automate it. I ask how the task is done today, who is involved and what should
                happen when something goes wrong. Then I build a workflow that is simple to follow
                and easy to hand over.
              </p>
              <p>
                This website is my automation portfolio. You can see the projects I have built,
                including lead capture, appointment booking, payment follow-ups and AI assistants.
                My executive and administrative support work has{" "}
                <a
                  href={adminPortfolioHref}
                  {...externalLinkProps(adminPortfolioHref)}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  its own portfolio
                </a>
                .
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-card aspect-[3/4]">
              <img
                src={portraitAsset.url}
                alt="Ifeoma Ossai Tochukwu, AI and Workflow Automation Specialist"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="card-premium p-7">
              <p className="eyebrow">Based in Nigeria, working remotely</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Available for automation projects with businesses in different time zones, from a
                single workflow to a connected system.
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
            If the same tasks keep filling your week,{" "}
            <span className="text-primary">let's talk</span>.
          </>
        }
        body="Tell me which tasks repeat most often and which tools you use. We can work out what is worth automating."
      />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Inbox, Route as RouteIcon, Workflow } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { serviceCategories, technicalSkills } from "@/data/services";
import { discoveryCallHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { ClosingCTA, PageHero, Section, SectionHeading } from "@/components/ui-bits";

import { PERSON_ID, shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Executive Virtual Assistant Services | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Email management, calendar management, appointment scheduling, project coordination, database management and workflow automation for founders and CEOs.",
      },
      {
        property: "og:title",
        content: "Executive Virtual Assistant Services | Ifeoma Ossai Tochukwu",
      },
      {
        property: "og:description",
        content:
          "Practical executive and administrative support for international founders, CEOs and business owners, with workflow automation as an additional skill.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Executive and administrative virtual assistance",
          provider: { "@id": PERSON_ID },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Virtual assistant services",
            itemListElement: serviceCategories.map((c) => ({
              "@type": "OfferCatalog",
              name: c.title,
              itemListElement: c.items.map((item) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: item },
              })),
            })),
          },
          areaServed: "Worldwide",
          url: "https://ifeoma-tochukwu.lovable.app/services",
          description:
            "Executive support, administrative support, business and operations support and workflow automation.",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/services" }],
  }),
  component: Services,
});

const categoryIcons = {
  executive: Building2,
  administrative: Inbox,
  operations: RouteIcon,
  automation: Workflow,
} as const;

const engagements = [
  {
    name: "Ongoing support",
    fit: "Regular executive & administrative assistance",
    body: "Support for recurring responsibilities, with priorities, communication and availability agreed around your needs.",
  },
  {
    name: "Focused administrative project",
    fit: "A defined task or short-term need",
    body: "Help organising records, preparing documents, researching a topic or coordinating a specific piece of work.",
  },
  {
    name: "Workflow automation",
    fit: "An additional skill for repetitive tasks",
    body: "A scoped automation project to simplify a recurring process. We agree on the tools, timing and handover before work begins.",
  },
];

const process = [
  {
    step: "01",
    title: "Understand",
    body: "We discuss your responsibilities, priorities and the tasks you want to delegate.",
  },
  {
    step: "02",
    title: "Agree",
    body: "We clarify the scope, preferred tools, communication and expectations.",
  },
  {
    step: "03",
    title: "Support",
    body: "I work through the agreed priorities, keep information organised and share progress updates.",
  },
  {
    step: "04",
    title: "Review",
    body: "We check what is working and adjust the support as your needs change.",
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="What I do"
        title={
          <>
            Executive &amp; administrative support for{" "}
            <span className="text-primary">your working day</span>
          </>
        }
        intro="I help with your calendar, inbox, documents, tasks and follow-ups so you can focus on leading your business. Workflow automation is an additional skill for tasks that repeat often."
      />

      <Section>
        <SectionHeading
          eyebrow="My services"
          title="Four ways I can support you"
          intro="Choose the support you need now. We can adjust it as your business and priorities change."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {serviceCategories.map((category, index) => {
            const Icon = categoryIcons[category.id];
            return (
              <article key={category.id} className="card-premium reveal flex flex-col p-8 md:p-9">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/8">
                    <Icon className="size-6 text-primary" strokeWidth={1.4} />
                  </div>
                  <span className="font-display text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl leading-snug">{category.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {category.summary}
                </p>
                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                  {category.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="card-premium reveal mt-6 grid gap-6 p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-9">
          <div className="min-w-0">
            <p className="eyebrow">Additional technical skills</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              I use these tools when a repetitive administrative task can be set up to run on its
              own.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {technicalSkills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <Link
            to="/portfolio"
            hash="workflow-automation"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
          >
            See automation projects
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={discoveryCallHref}
            {...externalLinkProps(discoveryCallHref)}
            className="shimmer inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:brightness-[1.06]"
          >
            Book a Discovery Call
            <ArrowUpRight className="size-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 font-display text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            Send a message
          </Link>
        </div>
      </Section>

      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="Ways to work together"
            title={
              <>
                Three shapes of <span className="text-primary">engagement</span>
              </>
            }
            intro="We agree on the responsibilities, priorities and expectations before work begins."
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
            <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>
              My process
            </span>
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
        title={
          <>
            Not sure <span className="text-primary">which of these you need</span>?
          </>
        }
        body="Describe the problem in your own words. I'll tell you which service fits, or whether something simpler would solve it."
      />
    </>
  );
}

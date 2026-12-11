import { createFileRoute, Link } from "@tanstack/react-router";
import { discoveryCallHref } from "@/lib/site-config";
import { serviceCategories } from "@/data/services";
import { externalLinkProps } from "@/lib/external-links";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Compass,
  Handshake,
  Layers,
  LineChart,
  MailCheck,
  Plug,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import enquiryShot from "@/assets/enquiry-management-workflow.jpg.asset.json";
import resumeShot from "@/assets/resume-screening-workflow.jpg.asset.json";

import portraitImg from "@/assets/portrait-ifeoma.jpg.asset.json";
import { CTAButton, ClosingCTA, Section, SectionHeading } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

import { shareImageMeta } from "@/lib/seo";

import ogPreview from "@/assets/og-preview.mp4.asset.json";

const ogVideoUrl = `https://ifeoma-tochukwu.lovable.app${ogPreview.url}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:video", content: ogVideoUrl },
      { property: "og:video:secure_url", content: ogVideoUrl },
      { property: "og:video:type", content: "video/mp4" },
      { property: "og:video:width", content: "1200" },
      { property: "og:video:height", content: "630" },
      { title: "Ifeoma Ossai Tochukwu | Executive & Administrative Virtual Assistant" },
      {
        name: "description",
        content:
          "Executive and Administrative Virtual Assistant based in Nigeria, providing remote email management, calendar management, executive support and workflow automation for international businesses.",
      },
      {
        property: "og:title",
        content: "Ifeoma Ossai Tochukwu | Executive & Administrative Virtual Assistant",
      },
      {
        property: "og:description",
        content:
          "Executive and Administrative Virtual Assistant based in Nigeria, providing remote email management, calendar management, executive support and workflow automation for international businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/" }],
  }),
  component: Home,
});

const projects: {
  name: string;
  result: string;
  summary: string;
  tools: string;
  image: string;
  imageAlt?: string;
}[] = [
  {
    name: "Lead Capture & Enquiry Management",
    result: "Every enquiry is captured, triaged and followed up automatically",
    summary:
      "An enquiry submitted via webhook is saved to Google Sheets, added to Airtable, acknowledged by email, summarised and scored by Gemini, and urgent requests trigger an instant alert.",
    tools: "n8n · Google Sheets · Airtable · Gmail · Google Gemini · JavaScript",
    image: enquiryShot.url,
    imageAlt:
      "n8n workflow canvas: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert email",
  },
  {
    name: "AI recruitment assistant",
    result: "Stage 1 screening runs before a recruiter opens the inbox",
    summary:
      "Candidate details are saved to Airtable, the resume is stored in Google Drive, Gemini scores the fit against the hiring criteria, and the candidate receives an automatic confirmation email.",
    tools: "n8n · Airtable · Google Drive · Google Gemini · Gmail",
    image: resumeShot.url,
    imageAlt:
      "n8n workflow for AI resume screening: form submission, upload resume to Google Drive, share resume link, create an Airtable record, Google Gemini message a model, code in JavaScript, update record and send a Gmail message",
  },
];

const serviceIcons = {
  executive: Layers,
  administrative: MailCheck,
  operations: Plug,
  automation: Workflow,
} as const;

const reasons = [
  {
    icon: Compass,
    title: "Support shaped around your priorities",
    body: "I take time to understand your responsibilities, preferred tools and working style before we agree on the support you need.",
  },
  {
    icon: ShieldCheck,
    title: "Careful, dependable follow-through",
    body: "I keep track of details, follow-ups and deadlines, and communicate clearly when something needs your attention.",
  },
  {
    icon: Handshake,
    title: "Clear communication and organisation",
    body: "Tasks, notes and records stay organised so you and your team can find the information you need.",
  },
  {
    icon: LineChart,
    title: "More focus for your business",
    body: "We agree on priorities and expectations so your support stays focused on the responsibilities you want to delegate.",
  },
];

const stack = [
  "Google Workspace",
  "Calendly",
  "Notion",
  "Trello",
  "Make.com",
  "n8n",
  "Zapier",
  "GoHighLevel",
  "Airtable",
  "OpenAI",
  "Slack",
  "Webhooks",
  "REST APIs",
  "JSON",
];

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
        <img
          src={portraitImg.url}
          alt="Ifeoma Ossai Tochukwu, Executive and Administrative Virtual Assistant"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-top opacity-20 lg:object-contain lg:object-right lg:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-hero-portrait)]" />
        <div className="shell relative py-10 md:py-16 lg:py-20">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="font-display text-lg font-semibold text-secondary-foreground md:text-xl">
              Ifeoma Ossai Tochukwu
            </p>
            <p className="mt-3 font-display text-sm font-semibold text-primary-bright md:text-base">
              Executive &amp; Administrative Virtual Assistant
            </p>
            <h1 className="mt-6 text-[2rem] leading-[1.12] md:text-[2.9rem] lg:text-[3.25rem]">
              Reliable Support for{" "}
              <span className="text-primary-bright">Busy Founders &amp; Executives</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-secondary-foreground/80">
              I help founders, CEOs and business owners manage their daily responsibilities, stay
              organized and focus on growing their businesses. I also use workflow automation to
              reduce repetitive administrative tasks.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                className="h-auto whitespace-normal px-6 py-3.5 font-display font-semibold"
              >
                <a href={discoveryCallHref} {...externalLinkProps(discoveryCallHref)}>
                  Book a Discovery Call <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto whitespace-normal border-secondary-foreground/30 bg-transparent px-6 py-3.5 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
              >
                <Link to="/portfolio">
                  Explore My Portfolio <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-secondary-foreground/15 pt-5 text-sm text-secondary-foreground/70">
              <span>Executive support</span>
              <span>Administrative assistance</span>
              <span>Workflow automation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <Section>
        <SectionHeading
          eyebrow="Featured automation projects"
          title={
            <>
              Practical projects that support{" "}
              <span className="text-primary">better operations</span>
            </>
          }
          intro="Alongside executive and administrative support, I build workflows that simplify enquiries, scheduling and other recurring tasks. These are demonstration projects that show this additional skill."
        />
        <div className="mt-6 flex justify-center">
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
          >
            View all case studies
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8">
          {projects.map((p) => (
            <article key={p.name} className="card-premium reveal overflow-hidden p-0">
              <WorkflowImage src={p.image} alt={p.imageAlt ?? p.name} caption={p.name}>
                <div className="flex items-center justify-center overflow-hidden border-b border-border bg-secondary p-4 sm:p-6 lg:p-8">
                  <img
                    src={p.image}
                    alt={p.imageAlt ?? p.name}
                    loading="lazy"
                    className="w-full rounded-lg object-contain"
                  />
                </div>
              </WorkflowImage>
              <div className="p-7 sm:p-9 lg:p-10">
                <p className="text-xs uppercase tracking-[0.14em] text-primary">{p.result}</p>
                <h3 className="mt-3 text-2xl sm:text-3xl">{p.name}</h3>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.summary}
                </p>
                <p className="mt-6 border-t border-border pt-5 text-xs text-muted-foreground sm:text-sm">
                  {p.tools}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Services */}
      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="My services"
            title={
              <>
                Reliable support, built around{" "}
                <span className="text-primary">how your business actually runs</span>
              </>
            }
            intro="Practical assistance for international founders, CEOs, executives, entrepreneurs and business owners, with automation available where it helps."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {serviceCategories.map((s) => {
              const Icon = serviceIcons[s.id];
              return (
                <div key={s.id} className="card-premium reveal p-9">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/8">
                    <Icon className="size-6 text-primary" strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-7 text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                  <ul className="mt-5 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <CTAButton to="/services" variant="ghost">
              See all services
            </CTAButton>
            <CTAButton to="/contact">Get in touch</CTAButton>
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <Section>
        <div className="grid gap-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Why work with me"
              title={
                <>
                  Thoughtful support, <span className="text-primary">clearly explained</span>
                </>
              }
              intro="Good support starts with trust, attention to detail and an understanding of how you prefer to work."
            />
            <div className="card-premium reveal mt-12 overflow-hidden rounded-[1.5rem] border border-border p-0 shadow-[var(--shadow-soft)]">
              <img
                src={portraitImg.url}
                alt="Portrait of Ifeoma Ossai Tochukwu, Executive and Administrative Virtual Assistant"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="card-premium reveal p-8">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/8">
                  <r.icon className="size-5 text-primary" strokeWidth={1.4} />
                </div>
                <h3 className="mt-6 text-lg">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Tech */}
      <section className="bg-sand/50 py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Tools I use"
            title={
              <>
                Everyday tools, <span className="text-primary">working together</span>
              </>
            }
            intro="I work with communication, scheduling, project management and workspace tools, alongside automation platforms when repetitive tasks can be simplified."
          />
          <div>
            <div className="flex flex-wrap gap-3">
              {stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-foreground hover:shadow-[var(--shadow-soft)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <CTAButton to="/tech-stack" variant="ghost">
                Explore my tools
              </CTAButton>
              <CTAButton to="/faq" variant="ghost">
                Read the FAQ
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}

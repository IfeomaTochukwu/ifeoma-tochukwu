import { createFileRoute, Link } from "@tanstack/react-router";
import { ogImageUrl } from "@/lib/site-config";
import {
  ArrowUpRight,
  Compass,
  GitBranch,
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

import dashboardArt from "@/assets/dashboard-abstract.jpg";
import portraitImg from "@/assets/portrait-ifeoma.jpg.asset.json";
import { CTAButton, ClosingCTA, Section, SectionHeading } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ifeoma Ossai Tochukwu | AI Automation Specialist" },
      {
        name: "description",
        content:
          "I help founders and operations teams replace repetitive manual work with dependable automated workflows in Make.com, n8n and Zapier.",
      },
      {
        property: "og:title",
        content: "Ifeoma Ossai Tochukwu | AI Automation Specialist",
      },
      {
        property: "og:description",
        content:
          "Automation systems that quietly handle the repetitive work, so your team spends its hours on the work that grows the business.",
      },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:image", content: ogImageUrl },
      { property: "og:url", content: "https://efficiency-elegance.lovable.app/" },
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
    links: [{ rel: "canonical", href: "https://efficiency-elegance.lovable.app/" }],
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

const services = [
  {
    icon: Workflow,
    title: "AI workflow automation",
    body: "Systems that read, sort, draft and route work the way a careful assistant would, with rules you can inspect.",
  },
  {
    icon: Layers,
    title: "Business process automation",
    body: "Onboarding, approvals, handovers and reporting mapped end to end, then rebuilt to run themselves.",
  },
  {
    icon: Plug,
    title: "Integrations & data flow",
    body: "Your CRM, spreadsheets, forms and inbox finally holding the same version of the truth.",
  },
  {
    icon: MailCheck,
    title: "Lead & email automation",
    body: "Faster follow-up, cleaner pipelines, and conversations that never fall through the cracks.",
  },
];

const reasons = [
  {
    icon: Compass,
    title: "I start with your process, not a tool",
    body: "Before anything is built I map how work actually moves through your business, including the shortcuts people take.",
  },
  {
    icon: ShieldCheck,
    title: "Built to survive real conditions",
    body: "Error handling, fallbacks and alerts are part of the build, not an afterthought. You'll know if something needs attention.",
  },
  {
    icon: Handshake,
    title: "Documented and handed over properly",
    body: "Every workflow comes with a plain-language walkthrough so your team can run it without calling me first.",
  },
  {
    icon: LineChart,
    title: "Measured in hours returned",
    body: "We agree on what success looks like up front, usually in time saved and errors avoided, then we check.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    body: "A focused conversation about where the friction is, what it costs you, and which processes are worth automating first.",
  },
  {
    step: "02",
    title: "Process mapping",
    body: "I document the workflow as it exists today, including edge cases, and design the version that runs without manual steps.",
  },
  {
    step: "03",
    title: "Build & test",
    body: "The automation is built in stages and tested against real data until it behaves correctly, including when things go wrong.",
  },
  {
    step: "04",
    title: "Handover & support",
    body: "Documentation, a walkthrough with your team, and a support window while the system settles into daily use.",
  },
];

const stack = [
  "Make.com",
  "n8n",
  "Zapier",
  "Airtable",
  "OpenAI",
  "Google Workspace",
  "Slack",
  "Webhooks",
  "REST APIs",
  "JSON",
];

const faqs = [
  {
    q: "How long does a project usually take?",
    a: "A simple two-app workflow is usually delivered in 1 to 3 days. A multi-step workflow connecting several tools with AI steps and error handling takes 4 to 7 days. A larger operations build across several departments runs 2 to 4 weeks, delivered in stages so you see value early.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A clear picture of the outcome you want, a quick walkthrough of how the process runs today, and access to the tools involved. If you are not sure what you need, just describe the problem in plain English and I will map the workflow for you before anything is built.",
  },
  {
    q: "I have never used n8n or automation tools before. Is that a problem?",
    a: "Not at all. I build, test and hand everything over with documentation and a short video walkthrough, so you can run, monitor and adjust it without a technical background.",
  },
  {
    q: "Do I need to change the tools my team already uses?",
    a: "Almost never. Most of my work connects the tools you have. If something genuinely cannot do what you need, I will say so and explain the trade-offs before anything is replaced.",
  },
  {
    q: "What happens if an automation breaks?",
    a: "Every build includes error handling, retries and alerts, so failures surface immediately rather than silently. You will know something needs attention before your customers do.",
  },
  {
    q: "Is my business data safe?",
    a: "Automations run inside your own accounts and workspaces wherever possible, with access scoped to only what a workflow needs. I document every connection so you always know what talks to what.",
  },
];


function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[image:var(--gradient-ink-deep)] text-secondary-foreground">
        <img
          src={dashboardArt}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-[0.12]"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--secondary)_42%,transparent_100%)]" />
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[38rem] rounded-full bg-primary/15 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/3 -z-10 size-[28rem] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="shell relative pb-24 pt-24 md:pb-32 md:pt-32">
          <div className="max-w-3xl">
            <p className="eyebrow">
              <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>
                AI Automation Specialist · Workflow Consultant
              </span>
            </p>
            <h1 className="mt-7 max-w-2xl text-[2.4rem] leading-[1.02] md:text-[3.5rem] lg:text-[4rem]">
              Helping Businesses Work Smarter Through{" "}
              <span className="block bg-gradient-to-r from-primary to-primary-bright bg-clip-text text-transparent">
                AI-Powered Automation
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-[1.8] text-secondary-foreground/55 md:text-lg">
              I'm Ifeoma Ossai Tochukwu, an AI Automation Specialist. I work with businesses to
              simplify the way they operate by replacing repetitive processes with{" "}
              <span className="text-primary">intelligent automation</span>. Whether it's capturing
              leads, managing client onboarding, or connecting everyday business tools, I build
              reliable systems that save time and keep operations running smoothly.
            </p>
            <p className="mt-8 font-display text-lg font-extrabold uppercase tracking-[0.04em] text-primary md:text-xl">
              Automation that runs your busywork.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <CTAButton to="/portfolio">Explore my work</CTAButton>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-xl border border-secondary-foreground/20 px-7 py-4 font-display text-sm font-semibold text-secondary-foreground/90 transition-all duration-400 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                See how I help
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-secondary-foreground/10 bg-secondary-foreground/8">
            {[
              ["15+", "Workflows Built"],
              ["10+", "Business Systems Integrated"],
              ["100%", "Custom Solutions"],
            ].map(([n, l]) => (
              <div key={l} className="bg-secondary/80 px-6 py-7 backdrop-blur-sm sm:px-8 sm:py-8">
                <dt className="font-display text-3xl leading-none text-primary md:text-4xl lg:text-5xl">
                  {n}
                </dt>
                <dd className="mt-3 text-[0.7rem] uppercase leading-relaxed tracking-[0.14em] text-secondary-foreground/50">
                  {l}
                </dd>
              </div>
            ))}
          </dl>

        </div>
      </section>


      {/* Featured projects */}
      <Section>
        <SectionHeading
          eyebrow="Featured automation projects"
          title={<>Systems already running in <span className="text-primary">real businesses</span></>}
          intro="A short look at recent builds. The full case studies walk through the challenge, the workflow and the measured outcome."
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

        <div className="mt-14 grid gap-8">
          {projects.map((p) => (
            <article key={p.name} className="card-premium reveal overflow-hidden p-0">
              <WorkflowImage
                src={p.image}
                alt={p.imageAlt ?? p.name}
                caption={p.name}
              >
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
                <p className="text-xs uppercase tracking-[0.14em] text-primary">
                  {p.result}
                </p>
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
      <section className="bg-sand/50 py-28 md:py-40">
        <div className="shell">
          <SectionHeading
            eyebrow="My services"
            title={<>Practical automation, built around <span className="text-primary">how your business actually runs</span></>}
            intro="Every engagement starts the same way: understand the process, remove the manual steps, leave behind something your team can trust."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="card-premium reveal p-9">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/8">
                  <s.icon className="size-6 text-primary" strokeWidth={1.4} />
                </div>
                <h3 className="mt-7 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <CTAButton to="/services" variant="ghost">
              See all services
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <Section>
        <div className="grid gap-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Why work with me"
              title={<>Careful systems, <span className="text-primary">clearly explained</span></>}
              intro="Automation only helps when people trust it. That trust comes from work that is documented, tested and honest about its limits."
            />
            <div className="card-premium reveal mt-12 overflow-hidden rounded-[1.5rem] border border-border p-0 shadow-[var(--shadow-soft)]">
              <img
                src={portraitImg.url}
                alt="Portrait of Ifeoma Ossai Tochukwu, AI Automation Specialist"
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

      {/* Process */}
      <section className="bg-[image:var(--gradient-ink-deep)] py-28 text-secondary-foreground md:py-40">
        <div className="shell">
          <p className="eyebrow">
            <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>My process</span>
          </p>
          <h2 className="mt-5 max-w-2xl text-[2.1rem] leading-[1.05] md:text-[2.9rem]">
            Four steps, <span className="text-primary">no surprises</span> along the way
          </h2>
          <div className="mt-20 grid gap-10 md:grid-cols-4">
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

      {/* Tech */}
      <Section>
        <SectionHeading
          eyebrow="Technologies I use"
          title={<>Tools chosen for the job, <span className="text-primary">not for the logo</span></>}
          intro="I work across the automation platforms and APIs most businesses already touch, and pick whichever keeps your system simplest to maintain."
        />
        <div className="mt-14 flex flex-wrap gap-3">
          {stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-foreground hover:shadow-[var(--shadow-soft)]"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-12">
          <CTAButton to="/tech-stack" variant="ghost">
            Explore the full stack
          </CTAButton>
        </div>
      </Section>

      {/* FAQ */}
      <section className="bg-sand/50 py-28 md:py-40">
        <div className="shell grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title={<>The things founders usually <span className="text-primary">ask first</span></>}
          />
          <div className="divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-7">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg transition-colors group-hover:text-primary">
                  <span className="font-display font-semibold">{f.q}</span>
                  <GitBranch className="mt-1 size-4 shrink-0 text-primary transition-transform duration-400 group-open:rotate-90" />
                </summary>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}

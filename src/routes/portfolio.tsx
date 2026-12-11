import { createFileRoute } from "@tanstack/react-router";
import { caseStudies } from "@/data/case-studies";
import { caseStudyKind, projectKindLabels, type ProjectKind } from "@/data/portfolio";
import { technicalSkills } from "@/data/services";
import { ClosingCTA, ImagePlaceholder, PageHero, Section } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "AI & Workflow Automation Projects | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "AI and workflow automation projects by Ifeoma Ossai Tochukwu: lead capture, appointment booking, payment follow-ups, resume screening, order routing and AI agents.",
      },
      {
        property: "og:title",
        content: "AI & Workflow Automation Projects | Ifeoma Ossai Tochukwu",
      },
      {
        property: "og:description",
        content:
          "Automation case studies with the business problem, the workflow, the tools used and the expected benefits.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/portfolio" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AI and workflow automation projects by Ifeoma Ossai Tochukwu",
          url: "https://ifeoma-tochukwu.lovable.app/portfolio",
          description:
            "AI and workflow automation projects by Ifeoma Ossai Tochukwu: lead capture, appointment booking, payment follow-ups, resume screening, order routing and AI agents.",
          hasPart: caseStudies.map((c) => ({
            "@type": "Article",
            headline: c.title,
            description: c.summary,
            author: {
              "@type": "Person",
              "@id": "https://ifeoma-tochukwu.lovable.app/#person",
              name: "Ifeoma Ossai Tochukwu",
            },
          })),
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/portfolio" }],
  }),
  component: Portfolio,
});

function KindBadge({ kind }: { kind: ProjectKind }) {
  const styles =
    kind === "client"
      ? "border-primary bg-primary text-primary-foreground"
      : "border-primary/40 bg-primary/8 text-primary";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${styles}`}
    >
      {projectKindLabels[kind]}
    </span>
  );
}

function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            AI &amp; workflow <span className="text-primary">automation projects</span>
          </>
        }
        intro="Each project explains the business problem, the automation solution, how the workflow works, the tools used and the expected business benefits. Every project is labelled as a demonstration project or client work."
      />

      <section
        id="workflow-automation"
        className="scroll-mt-24 border-b border-border/60 bg-sand/50 py-10"
      >
        <div className="shell">
          <nav aria-label="Automation projects" className="flex flex-wrap gap-3">
            {caseStudies.map((cs) => (
              <a
                key={cs.id}
                href={`#${cs.id}`}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                {cs.title}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-3">
              <KindBadge kind="demonstration" /> Built to show how I work
            </span>
            <span className="flex items-center gap-3">
              <KindBadge kind="client" /> Completed for a real client
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Built with {technicalSkills.join(", ")} and connected tools. The benefits listed for
            demonstration projects are what the workflow is designed to deliver, not measured client
            results.
          </p>
        </div>
      </section>

      {caseStudies.map((cs, i) => (
        <Section
          key={cs.id}
          id={cs.id}
          className={`scroll-mt-24 ${i % 2 === 1 ? "border-y border-border/60 bg-sand" : ""}`}
        >
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-5">
              <span className="index-badge">{String(i + 1).padStart(2, "0")}</span>
              <KindBadge kind={caseStudyKind(cs.id)} />
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
                {caseStudyKind(cs.id) === "client" ? cs.client : `Scenario: ${cs.client}`}
              </span>
            </div>
            <h2 className="mt-5 max-w-4xl text-[1.85rem] leading-[1.1] md:text-[2.6rem]">
              {cs.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-muted-foreground">
              {cs.summary}
            </p>

            {!cs.image && (
              <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-[var(--shadow-soft)]">
                <ImagePlaceholder label="Project cover image" className="aspect-[21/9]" />
              </div>
            )}

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="card-premium p-8">
                <p className="eyebrow">The business problem</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cs.challenge}</p>
              </div>
              <div className="card-premium p-8">
                <p className="eyebrow">The automation solution</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cs.solution}</p>
              </div>
            </div>

            <div className={`mt-6 grid gap-6 ${cs.image ? "" : "lg:grid-cols-[1.1fr_0.9fr]"}`}>
              <div className="card-premium p-8">
                <p className="eyebrow">How the workflow works</p>
                <ol className="mt-6 grid gap-4 md:grid-cols-2 md:gap-x-10">
                  {cs.overview.map((s, idx) => (
                    <li key={s} className="flex gap-4 text-sm leading-relaxed">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[0.7rem] font-medium text-primary ring-1 ring-primary/20">
                        {idx + 1}
                      </span>
                      <span className="text-muted-foreground">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              {cs.image ? (
                <figure className="overflow-hidden rounded-3xl border border-secondary/15 bg-[image:var(--gradient-ink)] p-4 shadow-[var(--shadow-lift)]">
                  <WorkflowImage
                    src={cs.image}
                    alt={cs.imageAlt ?? `${cs.title} workflow`}
                    caption="The live workflow, as built"
                  >
                    <img
                      src={cs.image}
                      alt={cs.imageAlt ?? `${cs.title} workflow`}
                      loading="lazy"
                      className="w-full rounded-2xl object-contain"
                    />
                  </WorkflowImage>
                  <figcaption className="mt-4 text-center text-[0.7rem] uppercase tracking-[0.2em] text-secondary-foreground/50">
                    The live workflow, as built
                  </figcaption>
                </figure>
              ) : (
                <div className="space-y-6">
                  <ImagePlaceholder label="Workflow screenshot" className="aspect-[4/3]" />
                  <ImagePlaceholder label="Workflow diagram" className="aspect-[4/3]" />
                </div>
              )}
            </div>

            {cs.extraImage && (
              <figure className="mt-6 overflow-hidden rounded-3xl border border-secondary/15 bg-[image:var(--gradient-ink)] p-4 shadow-[var(--shadow-lift)]">
                <WorkflowImage
                  src={cs.extraImage}
                  alt={cs.extraImageAlt ?? `${cs.title} workflow, second view`}
                  caption="The same workflow, full canvas view"
                >
                  <img
                    src={cs.extraImage}
                    alt={cs.extraImageAlt ?? `${cs.title} workflow, second view`}
                    loading="lazy"
                    className="w-full rounded-2xl object-contain"
                  />
                </WorkflowImage>
                <figcaption className="mt-4 text-center text-[0.7rem] uppercase tracking-[0.2em] text-secondary-foreground/50">
                  The same workflow, full canvas view
                </figcaption>
              </figure>
            )}

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {cs.impact.map((m) => (
                <div key={m.label} className="card-premium p-8">
                  <p className="text-gradient-warm font-display text-[clamp(1.6rem,2.4vw,2.5rem)] leading-[1.1]">
                    {m.value}
                  </p>
                  <p className="mt-4 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="card-premium p-8">
                <p className="eyebrow">Key features</p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {cs.features.map((f) => (
                    <li
                      key={f}
                      className="border-l-2 border-primary/30 pl-4 leading-relaxed transition-colors hover:border-primary"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-premium p-8">
                <p className="eyebrow">Expected business benefits</p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {cs.results.map((r) => (
                    <li
                      key={r}
                      className="border-l-2 border-primary/30 pl-4 leading-relaxed transition-colors hover:border-primary"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-premium p-8">
                <p className="eyebrow">Tools used</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.tools.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {cs.gallery && cs.gallery.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {cs.gallery.map((g) => (
                  <figure
                    key={g.src}
                    className="overflow-hidden rounded-3xl border border-secondary/15 bg-[image:var(--gradient-ink)] p-4 shadow-[var(--shadow-lift)]"
                  >
                    <WorkflowImage src={g.src} alt={g.alt} caption={g.alt}>
                      <img
                        src={g.src}
                        alt={g.alt}
                        loading="lazy"
                        className="w-full rounded-2xl object-contain"
                      />
                    </WorkflowImage>
                  </figure>
                ))}
              </div>
            )}

            {!cs.image && (
              <div className="mt-6">
                <p className="eyebrow">Gallery</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <ImagePlaceholder label="Gallery image 1" className="aspect-[4/3]" />
                  <ImagePlaceholder label="Gallery image 2" className="aspect-[4/3]" />
                  <ImagePlaceholder label="Gallery image 3" className="aspect-[4/3]" />
                </div>
              </div>
            )}
          </div>
        </Section>
      ))}

      <ClosingCTA
        title="Have a process like one of these?"
        body="Tell me how it works today and which tools you use. We can discuss what a workflow for your business would involve."
      />
    </>
  );
}

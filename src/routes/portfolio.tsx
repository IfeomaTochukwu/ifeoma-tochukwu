import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import {
  caseStudyKind,
  portfolioCategories,
  projectKindLabels,
  workSamples,
  type ProjectKind,
} from "@/data/portfolio";
import { discoveryCallHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { ClosingCTA, ImagePlaceholder, PageHero, Section } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Virtual Assistant Portfolio | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Work samples across executive and administrative support, project and task management, database and CRM management, and workflow automation.",
      },
      { property: "og:title", content: "Virtual Assistant Portfolio | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Work samples in four categories, with demonstration projects and client work clearly labelled.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/portfolio" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Portfolio of Ifeoma Ossai Tochukwu",
          url: "https://ifeoma-tochukwu.lovable.app/portfolio",
          description:
            "Work samples across executive and administrative support, project and task management, database and CRM management, and workflow automation.",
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

const supportCategories = portfolioCategories.filter((c) => c.id !== "workflow-automation");
const automationCategory = portfolioCategories.find((c) => c.id === "workflow-automation");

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
            Work samples, <span className="text-primary">organised by category</span>
          </>
        }
        intro="My portfolio covers four areas of work. Each sample is labelled as a demonstration project or client work, so you always know what you are looking at."
      />

      <section className="border-b border-border/60 bg-sand/50 py-10">
        <div className="shell">
          <nav aria-label="Portfolio categories" className="flex flex-wrap gap-3">
            {portfolioCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                {category.title}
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
        </div>
      </section>

      {supportCategories.map((category, index) => {
        const samples = workSamples.filter((sample) => sample.category === category.id);
        return (
          <Section key={category.id} id={category.id} className="scroll-mt-24 !py-16 md:!py-20">
            <div className="reveal">
              <p className="eyebrow">Category {String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-[1.75rem] leading-[1.12] md:text-[2.25rem]">
                {category.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-muted-foreground">
                {category.description}
              </p>

              {samples.length > 0 ? (
                <div className={`mt-10 grid gap-6 ${samples.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {samples.map((sample) => (
                    <article key={sample.id} className="card-premium overflow-hidden p-0">
                      <div
                        className={`grid gap-4 border-b border-border bg-secondary p-4 ${
                          sample.images.length > 1 && samples.length === 1 ? "md:grid-cols-2" : ""
                        }`}
                      >
                        {sample.images.map((image) => (
                          <WorkflowImage
                            key={image.src}
                            src={image.src}
                            alt={image.alt}
                            caption={sample.title}
                          >
                            <img
                              src={image.src}
                              alt={image.alt}
                              loading="lazy"
                              className="w-full rounded-lg border border-border object-contain"
                            />
                          </WorkflowImage>
                        ))}
                      </div>
                      <div className="p-8">
                        <KindBadge kind={sample.kind} />
                        <h3 className="mt-4 text-2xl">{sample.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {sample.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {sample.tools.map((tool) => (
                            <span key={tool} className="chip">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-10 rounded-3xl border border-dashed border-border bg-sand/40 p-8 md:p-10">
                  <p className="font-display text-lg font-semibold">Samples are being added</p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    Work samples for this category will appear here soon. If you would like to see
                    how I handle this kind of work, book a call and I will walk you through it.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.tools.map((tool) => (
                      <span key={tool} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <a
                    href={discoveryCallHref}
                    {...externalLinkProps(discoveryCallHref)}
                    className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
                  >
                    Book a Discovery Call <ArrowUpRight className="size-4" />
                  </a>
                </div>
              )}
            </div>
          </Section>
        );
      })}

      {automationCategory && (
        <section
          id={automationCategory.id}
          className="scroll-mt-24 bg-[image:var(--gradient-ink-deep)] py-16 text-secondary-foreground md:py-20"
        >
          <div className="shell">
            <p className="eyebrow">Category 04</p>
            <h2 className="mt-4 text-[1.75rem] leading-[1.12] md:text-[2.25rem]">
              {automationCategory.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-secondary-foreground/65">
              {automationCategory.description} Automation is an additional skill alongside my
              executive and administrative support.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {automationCategory.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-secondary-foreground/20 px-4 py-1.5 text-sm text-secondary-foreground/80"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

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
                {cs.client}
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
                <p className="eyebrow">Business challenge</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cs.challenge}</p>
              </div>
              <div className="card-premium p-8">
                <p className="eyebrow">Solution</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cs.solution}</p>
              </div>
            </div>

            <div className={`mt-6 grid gap-6 ${cs.image ? "" : "lg:grid-cols-[1.1fr_0.9fr]"}`}>
              <div className="card-premium p-8">
                <p className="eyebrow">Workflow overview</p>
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
                <p className="eyebrow">Results</p>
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
        title="Need support with your daily operations?"
        body="Tell me which responsibilities you want to delegate. We can discuss executive and administrative support, with automation where it is useful."
      />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { caseStudies } from "@/data/case-studies";
import { ClosingCTA, ImagePlaceholder, PageHero, Section } from "@/components/ui-bits";
import { WorkflowImage } from "@/components/workflow-lightbox";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Portfolio & Automation Projects | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Automation case studies: the business challenge, the workflow design, the tools used and the measured impact on hours and response time.",
      },
      { property: "og:title", content: "Portfolio & Automation Projects | Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Client onboarding, lead routing and operations reporting rebuilt as automated workflows, with the results.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/portfolio" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Automation case studies",
          url: "https://ifeoma-tochukwu.lovable.app/portfolio",
          description:
            "Automation case studies covering the business challenge, workflow design, tools used and measured impact.",
          hasPart: caseStudies.map((c) => ({
            "@type": "Article",
            headline: c.title,
            description: c.summary,
            author: { "@type": "Person", name: "Ifeoma Ossai Tochukwu" },
          })),
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Projects that simplify <span className="text-primary">everyday operations</span>
          </>
        }
        intro="Workflow automation is an additional skill alongside my executive and administrative support. These existing projects show how I simplify recurring tasks across enquiries, bookings, follow-ups, recruitment and sales."
      />

      {caseStudies.map((cs, i) => (
        <Section
          key={cs.id}
          id={cs.id}
          className={i % 2 === 1 ? "border-y border-border/60 bg-sand" : ""}
        >
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-5">
              <span className="index-badge">{String(i + 1).padStart(2, "0")}</span>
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

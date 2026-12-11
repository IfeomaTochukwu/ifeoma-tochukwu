import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { adminPortfolioHref, contactChannels } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-[image:var(--gradient-ink-deep)] text-secondary-foreground">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <section
        aria-labelledby="admin-support-heading"
        className="border-b border-secondary-foreground/8"
      >
        <div className="shell grid gap-6 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <h2 id="admin-support-heading" className="text-xl md:text-2xl">
              Looking for Executive or Administrative Support?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary-foreground/60">
              This website covers my automation work. My executive and administrative virtual
              assistant services have their own portfolio.
            </p>
          </div>
          <a
            href={adminPortfolioHref}
            {...externalLinkProps(adminPortfolioHref)}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-secondary-foreground/30 px-6 py-3.5 font-display text-sm font-semibold text-secondary-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            View My Administrative Portfolio
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-bright font-display text-base font-extrabold text-primary-foreground shadow-[var(--shadow-glow)]">
              IO
            </span>
            <p className="font-display text-2xl font-bold tracking-[-0.025em]">
              Ifeoma Ossai Tochukwu
            </p>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-secondary-foreground/55">
            AI & Workflow Automation Specialist. Practical automation for everyday business
            operations, built on a background in executive and administrative support.
          </p>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-secondary-foreground/40">
            Pages
          </p>
          <div className="mt-6 flex flex-col gap-3.5 text-sm">
            {[
              { to: "/about", label: "About" },
              { to: "/portfolio", label: "Portfolio" },
              { to: "/services", label: "Services" },
              { to: "/tech-stack", label: "Tools" },
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="w-fit text-secondary-foreground/60 transition-colors duration-300 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-secondary-foreground/40">
            Elsewhere
          </p>
          <div className="mt-6 flex flex-col gap-3.5 text-sm">
            {contactChannels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...externalLinkProps(c.href)}
                className="w-fit text-secondary-foreground/60 transition-colors duration-300 hover:text-primary"
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/8">
        <div className="shell flex flex-col gap-2 py-7 text-xs text-secondary-foreground/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ifeoma Ossai Tochukwu. All rights reserved.</p>
          <p>Built for businesses that value their time.</p>
        </div>
      </div>
    </footer>
  );
}

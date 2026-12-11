import { Link } from "@tanstack/react-router";
import { contactChannels } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-[image:var(--gradient-ink-deep)] text-secondary-foreground">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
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
            Executive & Administrative Virtual Assistant. Reliable support for founders, executives
            and business owners, with workflow automation as an additional skill.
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

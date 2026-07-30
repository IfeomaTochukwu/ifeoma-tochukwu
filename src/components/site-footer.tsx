import { Link } from "@tanstack/react-router";
import { openExternalLink } from "@/lib/external-links";
import { contactChannels } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-secondary text-secondary-foreground">
      <div className="shell grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">Ifeoma Ossai Tochukwu</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary-foreground/70">
            AI automation specialist and workflow consultant. I design the quiet systems that keep
            growing businesses running without the manual busywork.
          </p>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-secondary-foreground/50">
            Pages
          </p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            {[
              { to: "/about", label: "About" },
              { to: "/portfolio", label: "Portfolio" },
              { to: "/services", label: "Services" },
              { to: "/tech-stack", label: "Tech Stack" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="w-fit text-secondary-foreground/75 transition-colors hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-secondary-foreground/50">
            Elsewhere
          </p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            {contactChannels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.target}
                rel="noopener noreferrer"
                onClick={(event) => openExternalLink(event, c.href)}
                className="w-fit text-secondary-foreground/75 transition-colors hover:text-primary"
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-secondary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ifeoma Ossai Tochukwu. All rights reserved.</p>
          <p>Built for businesses that value their time.</p>
        </div>
      </div>
    </footer>
  );
}

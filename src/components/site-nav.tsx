import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { discoveryCallHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/tech-stack", label: "Tools" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-secondary text-secondary-foreground transition-all duration-500 ${
        scrolled
          ? "border-b border-secondary-foreground/8 bg-secondary/85 backdrop-blur-2xl shadow-[0_8px_32px_-16px_oklch(0_0_0/0.3)]"
          : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex h-[4.5rem] items-center justify-between gap-6 md:h-[5rem]">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-bright font-display text-sm font-extrabold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform duration-400 group-hover:scale-105">
            IO
          </span>
          <span className="font-display text-base font-bold tracking-normal">
            Ifeoma Ossai Tochukwu
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex lg:gap-7">
          {links.slice(1, 6).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative text-[0.9rem] font-medium text-secondary-foreground/60 transition-colors duration-300 hover:text-secondary-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-400 after:content-[''] hover:after:origin-left hover:after:scale-x-100"
              activeProps={{
                className: "text-secondary-foreground after:origin-left after:scale-x-100",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild className="h-auto">
            <a
              href={discoveryCallHref}
              {...externalLinkProps(discoveryCallHref)}
              className="shimmer rounded-xl bg-gradient-to-br from-primary to-primary-bright px-6 py-3 font-display text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-lg)]"
            >
              Book a Discovery Call
            </a>
          </Button>
        </div>

        <Button
          variant="outline"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 rounded-xl border border-secondary-foreground/20 bg-transparent p-2.5 text-secondary-foreground transition-colors hover:bg-secondary-foreground/10 hover:text-secondary-foreground lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>
      </nav>

      {open && (
        <div className="border-t border-secondary-foreground/8 bg-secondary/95 backdrop-blur-2xl lg:hidden">
          <div id="mobile-navigation" className="shell flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-secondary-foreground/8 py-4 text-base text-secondary-foreground/65 transition-colors hover:text-primary last:border-0"
                activeProps={{ className: "text-primary" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

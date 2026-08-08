import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/tech-stack", label: "Tech Stack" },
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
        scrolled ? "border-b border-secondary-foreground/10 bg-secondary/95 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex size-8 items-center justify-center rounded-md bg-primary font-display text-sm font-extrabold text-primary-foreground">
            IO
          </span>
          <span className="font-display text-base font-bold tracking-[-0.02em]">
            Ifeoma Ossai
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.slice(1, 5).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative text-[0.9rem] text-secondary-foreground/70 transition-colors hover:text-secondary-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
              activeProps={{ className: "text-secondary-foreground" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="rounded-lg bg-primary px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110"
          >
            Start a conversation
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-secondary-foreground/25 p-2.5 text-secondary-foreground transition-colors hover:bg-secondary-foreground/10 md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>


      {open && (
        <div className="border-t border-secondary-foreground/10 bg-secondary md:hidden">
          <div className="shell flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-secondary-foreground/10 py-3.5 text-base text-secondary-foreground/70 last:border-0"
                activeProps={{ className: "text-secondary-foreground" }}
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

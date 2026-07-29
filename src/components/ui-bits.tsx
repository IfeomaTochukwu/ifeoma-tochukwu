import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 text-3xl leading-[1.1] md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function CTAButton({
  to,
  children,
  variant = "solid",
}: {
  to: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm transition-all duration-300";
  const styles =
    variant === "solid"
      ? "bg-primary text-primary-foreground hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5"
      : "border border-border text-foreground hover:border-primary hover:text-primary";
  return (
    <Link to={to} className={`${base} ${styles}`}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function ImagePlaceholder({
  label,
  className = "aspect-[16/9]",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`placeholder-frame ${className}`}>
      <span className="px-6">{label}</span>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-border bg-sand/60">
      <div className="shell py-24 md:py-32">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

export function ClosingCTA({
  title = "Let's look at what your business is doing manually.",
  body = "Send over a short description of the process that keeps eating your team's hours. I'll tell you honestly whether automation is the right answer — and what it would take.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-24 md:py-32">
      <div className="shell">
        <div className="reveal relative overflow-hidden rounded-3xl bg-secondary px-8 py-20 text-secondary-foreground md:px-20">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-primary/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl leading-tight md:text-5xl">{title}</h2>
            <p className="mt-6 text-base leading-relaxed text-secondary-foreground/75">{body}</p>
            <div className="mt-10">
              <CTAButton to="/contact">Start a conversation</CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

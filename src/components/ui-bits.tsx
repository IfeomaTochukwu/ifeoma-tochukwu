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
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
          <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>{eyebrow}</span>
        </p>
      )}
      <h2 className="mt-5 text-[2.1rem] leading-[1.05] md:text-[2.9rem]">{title}</h2>
      {intro && (
        <p className="mt-7 text-[1.0625rem] leading-[1.75] text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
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
    "group inline-flex items-center gap-2 rounded-xl px-7 py-4 font-display text-sm font-semibold tracking-[-0.01em] transition-all duration-400";
  const styles =
    variant === "solid"
      ? "shimmer bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-lg)] hover:brightness-[1.06]"
      : "border border-border bg-transparent text-foreground hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[var(--shadow-soft)]";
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
  title: ReactNode;
  intro: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[image:var(--gradient-ink-deep)] text-secondary-foreground">
      <div className="pointer-events-none absolute -right-32 -top-40 size-[38rem] rounded-full bg-primary/15 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-24 size-[28rem] rounded-full bg-primary/8 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[image:var(--gradient-warm)] opacity-40" />
      <div className="shell relative py-20 md:py-24">
        <p className="eyebrow">
          <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>{eyebrow}</span>
        </p>
        <h1 className="mt-6 max-w-3xl text-[2.4rem] leading-[1.02] md:text-[3.5rem]">{title}</h1>
        <p className="mt-7 max-w-2xl text-base leading-[1.75] text-secondary-foreground/60 md:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function ClosingCTA({
  title = "Let's look at what your business is doing manually.",
  body = "Send over a short description of the process that keeps eating your team's hours. I'll tell you honestly whether automation is the right answer, and what it would take.",
}: {
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="shell">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-primary/12 bg-[image:var(--gradient-ink-deep)] px-8 py-16 text-secondary-foreground shadow-[var(--shadow-lift)] md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 size-[30rem] rounded-full bg-primary/20 blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-[24rem] rounded-full bg-primary/8 blur-[110px]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[image:var(--gradient-warm)] opacity-60" />
          <div className="relative max-w-2xl">
            <h2 className="text-[2.1rem] leading-[1.05] md:text-[3.1rem]">{title}</h2>
            <p className="mt-7 text-[1.0625rem] leading-[1.75] text-secondary-foreground/65">
              {body}
            </p>
            <div className="mt-12">
              <CTAButton to="/contact">Start a conversation</CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

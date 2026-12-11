import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { discoveryCallHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";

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
    <div className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
          <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>
            {eyebrow}
          </span>
        </p>
      )}
      <h2 className="mt-4 text-[1.75rem] leading-[1.12] md:text-[2.25rem]">{title}</h2>
      {intro && <p className="mt-5 text-base leading-[1.7] text-muted-foreground">{intro}</p>}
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
    "group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-semibold tracking-[-0.01em] transition-all duration-400";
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
          <span className="eyebrow-dot" style={{ color: "var(--primary)" }}>
            {eyebrow}
          </span>
        </p>
        <h1 className="mt-5 max-w-3xl text-[2rem] leading-[1.06] md:text-[2.9rem]">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-[1.7] text-secondary-foreground/60">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function ClosingCTA({
  title = "Have a repetitive task you would like to automate?",
  body = "Tell me how the process works today and which steps take the most time. We can discuss whether automation is a good fit and what it would involve.",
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
            <h2 className="text-[1.85rem] leading-[1.1] md:text-[2.5rem]">{title}</h2>
            <p className="mt-5 text-base leading-[1.7] text-secondary-foreground/65">{body}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={discoveryCallHref}
                {...externalLinkProps(discoveryCallHref)}
                className="shimmer group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-semibold tracking-[-0.01em] text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-lg)] hover:brightness-[1.06]"
              >
                Book a Discovery Call
                <ArrowUpRight className="size-4" />
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-secondary-foreground/30 px-6 py-3.5 font-display text-sm font-semibold tracking-[-0.01em] text-secondary-foreground transition-all duration-400 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                Send a message
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

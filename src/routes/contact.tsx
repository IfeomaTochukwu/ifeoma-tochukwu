import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { PageHero, Section } from "@/components/ui-bits";
import { submitContactForm } from "@/lib/contact.functions";
import { contactChannels } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

import { shareImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      ...shareImageMeta(),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Hire a Virtual Assistant in Nigeria | Ifeoma Ossai Tochukwu" },
      {
        name: "description",
        content:
          "Contact Ifeoma Ossai Tochukwu, a remote executive assistant based in Nigeria. Send a message, email, WhatsApp or book a discovery call.",
      },
      {
        property: "og:title",
        content: "Hire a Virtual Assistant in Nigeria | Ifeoma Ossai Tochukwu",
      },
      {
        property: "og:description",
        content:
          "Share the responsibilities you want to delegate and discuss practical support for your working day.",
      },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = useServerFn(submitContactForm);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's make your day <span className="text-primary">more manageable</span>
          </>
        }
        intro="Share a few details about the executive or administrative support you need, and I'll be in touch within one business day."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Form */}
          <div className="card-premium p-8 md:p-10">
            {sent ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center">
                <Check className="size-8 text-primary" strokeWidth={1.5} />
                <h2 className="mt-6 text-3xl">Thank you!</h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Your enquiry has been submitted successfully. I'll review it and be in touch soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 text-sm text-primary underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="space-y-6"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const fd = new FormData(form);
                  setSubmitting(true);
                  setError(null);
                  try {
                    await submit({
                      data: {
                        name: String(fd.get("name") ?? ""),
                        email: String(fd.get("email") ?? ""),
                        company: String(fd.get("company") ?? ""),
                        budget: String(fd.get("budget") ?? ""),
                        message: String(fd.get("message") ?? ""),
                      },
                    });
                    form.reset();
                    setSent(true);
                  } catch (err) {
                    setError(
                      err instanceof Error
                        ? "Something went wrong sending your message. Please email me directly."
                        : "Something went wrong. Please try again.",
                    );
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                <h2 className="text-3xl">Start a conversation</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Your name" name="name" placeholder="Ifeoma Ossai" required />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Company" name="company" placeholder="Company name" />
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="budget"
                      className="text-xs uppercase tracking-[0.14em] text-muted-foreground"
                    >
                      Budget range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      defaultValue=""
                      className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    >
                      <option>Under $1,000</option>
                      <option>$1,000 - $3,000</option>
                      <option>$3,000 - $8,000</option>
                      <option>$8,000+</option>
                      <option value="">Not sure yet</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-xs uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    What would you like help with?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me which responsibilities you would like to delegate, your priorities and any relevant timing."
                    className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </div>
                {error && (
                  <p className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Sending…" : "Send message"}
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </button>
                <p className="text-xs text-muted-foreground">
                  Your details stay between us and are only used to reply to this enquiry.
                </p>
              </form>
            )}
          </div>

          {/* Channels */}
          <div className="space-y-6">
            {contactChannels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...externalLinkProps(c.href)}
                className="card-premium flex items-center justify-between gap-6 p-7"
              >
                <div className="flex items-center gap-4">
                  {c.label === "WhatsApp" && <WhatsAppIcon className="size-7 text-primary" />}
                  <div>
                    <p className="eyebrow">{c.label}</p>
                    <p className="mt-2 text-lg">{c.handle}</p>
                  </div>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-primary" />
              </a>
            ))}

            <div className="rounded-2xl border border-dashed border-border p-6 text-xs leading-relaxed text-muted-foreground">
              Prefer email? Write to{" "}
              <a href="mailto:ifeomaossai01@gmail.com" className="font-semibold text-primary">
                ifeomaossai01@gmail.com
              </a>{" "}
              and I will reply within one business day.
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  );
}

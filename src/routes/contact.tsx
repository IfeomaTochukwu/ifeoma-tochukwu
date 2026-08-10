import { createFileRoute } from "@tanstack/react-router";
import { ogImageUrl } from "@/lib/site-config";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { PageHero, Section } from "@/components/ui-bits";
import { submitContactForm } from "@/lib/contact.functions";
import { contactChannels } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { WhatsAppIcon } from "@/components/whatsapp-icon";



export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ifeoma Ossai Tochukwu | Automation Consulting" },
      {
        name: "description",
        content:
          "Start a conversation about automating your workflows. Reach out by email, LinkedIn or Upwork, or book a call to talk through your process.",
      },
      { property: "og:title", content: "Contact Ifeoma Ossai Tochukwu" },
      {
        property: "og:description",
        content:
          "Tell me which process is costing your team the most time and I'll tell you honestly whether automation is the right fix.",
      },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:image", content: ogImageUrl },
      { property: "og:url", content: "https://ifeoma-tochukwu.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://ifeoma-tochukwu.lovable.app/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's build a <span className="text-primary">smarter workflow</span></>}
        intro="Share a few details about what you'd like to automate, and I'll be in touch within one business day."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Embedded Google Form */}
          <div className="card-premium overflow-hidden p-0">
            <h2 className="px-8 pt-8 text-3xl md:px-10 md:pt-10">Start a conversation</h2>
            <div className="px-4 pb-4 pt-6 md:px-6 md:pb-6">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSdUO0Z6F6T-crzm0nOnn5rK_pYyAmoT-VyUYFFAlz6XJ3xhYg/viewform?embedded=true"
                title="Start a conversation - Ifeoma Ossai Tochukwu contact form"
                className="h-[760px] w-full"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                loading="lazy"
              >
                Loading…
              </iframe>
            </div>
          </div>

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
              Prefer email? Send a quick note and I will reply within one business day.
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

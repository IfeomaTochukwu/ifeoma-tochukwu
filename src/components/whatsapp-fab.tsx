import { whatsappHref } from "@/lib/site-config";
import { externalLinkProps } from "@/lib/external-links";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref}
      {...externalLinkProps(whatsappHref)}
      aria-label="Chat with Ifeoma on WhatsApp"
      className="fixed bottom-5 right-24 z-[60] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-0.5 md:bottom-8 md:right-28"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

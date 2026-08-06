export const phoneNumber = "+2348101791759";
export const whatsappNumber = "2348101791759";

/** Pre-filled first message so every new WhatsApp lead starts the chat the same way. */
export const whatsappGreeting =
  "Hi Ifeoma, I found your website and I'd like to talk about automating a process in my business.";

export const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappGreeting,
)}`;

export const contactChannels = [
  {
    label: "WhatsApp",
    handle: "Chat on WhatsApp",
    href: whatsappHref,
    target: "_blank",
  },
  {
    label: "Phone",
    handle: phoneNumber,
    href: `tel:${phoneNumber}`,
    target: "_self",
  },
  {
    label: "LinkedIn",
    handle: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/ifeoma-ossai",
    target: "_blank",
  },
  {
    label: "Upwork",
    handle: "Hire me on Upwork",
    href: "https://www.upwork.com/freelancers/~01874046ed11a95a09",
    target: "_blank",
  },
  {
    label: "Email",
    handle: "ifeomaossai01@gmail.com",
    href: "mailto:ifeomaossai01@gmail.com",
    target: "_self",
  },
  {
    label: "Calendly",
    handle: "Book a 30-minute call",
    href: "https://calendly.com/ifeomaossai01/free-ai-automation-discovery-call",
    target: "_blank",
  },
] as const;


// Absolute URL for social share previews (crawlers require absolute URLs).
export const ogImageUrl =
  "https://project--c928643b-1919-4bf2-9a8f-231251938334.lovable.app/__l5e/assets-v1/1cc07a5b-b8cf-48ed-b400-605876eb48bd/og-share.jpg";

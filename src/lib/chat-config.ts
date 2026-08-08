// Production n8n webhook for the chat widget.
export const N8N_WEBHOOK_URL =
  (import.meta.env["VITE_N8N_WEBHOOK_URL"] as string | undefined) ||
  "https://ifeomaautomate.duckdns.org/webhook/website-chat";

export const CHAT_SESSION_STORAGE_KEY = "ifeoma-chat-session-id";

export const CHAT_EMPTY_REPLY_FALLBACK =
  "Sorry, I didn't quite catch that one. Could you rephrase it? If you'd like to talk with Ifeoma directly, you can fill the enquiry form at /contact or book a free discovery call at https://calendly.com/ifeomaossai01/free-ai-automation-discovery-call";

export const CHAT_WELCOME_MESSAGE =
  "Hi, I'm Zoe, Ifeoma's automation assistant. I'm here to answer your questions about workflow automation and help you decide your next step — book a free discovery call or send an enquiry through the contact form. What would you like to know?";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = window.sessionStorage.getItem(CHAT_SESSION_STORAGE_KEY);
  if (!id) {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `sess-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(CHAT_SESSION_STORAGE_KEY, id);
  }
  return id;
}

export type ChatRequest = {
  sessionId: string;
  chatInput: string;
  page: string;
};

function extractReply(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim() || undefined;
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = extractReply(item);
      if (found) return found;
    }
    return undefined;
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    for (const key of ["reply", "output", "text", "message", "answer", "response", "content"]) {
      const found = extractReply(obj[key]);
      if (found) return found;
    }
    if ("json" in obj) return extractReply(obj["json"]);
  }
  return undefined;
}

export async function sendChatMessage(payload: ChatRequest): Promise<string> {
  const res = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionId: payload.sessionId,
      chatInput: payload.chatInput,
      page: payload.page,
    }),
  });

  if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);

  const raw = (await res.text()).trim();
  if (!raw) {
    console.warn("[chat] webhook returned an empty body");
    return CHAT_EMPTY_REPLY_FALLBACK;
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return raw;
  }

  const reply = extractReply(data);
  if (!reply) {
    console.warn("[chat] empty reply from webhook:", raw.slice(0, 200));
    return CHAT_EMPTY_REPLY_FALLBACK;
  }
  return reply;
}


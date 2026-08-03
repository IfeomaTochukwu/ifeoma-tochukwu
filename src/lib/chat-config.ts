// Swap this for the final secure HTTPS n8n webhook URL when it is ready.
// It can also be provided at build time via VITE_N8N_WEBHOOK_URL.
export const N8N_WEBHOOK_URL =
  (import.meta.env["VITE_N8N_WEBHOOK_URL"] as string | undefined) ?? "N8N_WEBHOOK_URL";

export const CHAT_SESSION_STORAGE_KEY = "ifeoma-chat-session-id";

export const CHAT_WELCOME_MESSAGE =
  "Hi, I'm Ifeoma's automation assistant. Tell me what part of your work still runs on manual steps and I'll point you in the right direction.";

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
  message: string;
  page: string;
};

export async function sendChatMessage(payload: ChatRequest): Promise<string> {
  const res = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);

  const data = (await res.json()) as { reply?: string } | Array<{ reply?: string }>;
  const reply = Array.isArray(data) ? data[0]?.reply : data?.reply;
  if (!reply) throw new Error("No reply in response");
  return reply;
}

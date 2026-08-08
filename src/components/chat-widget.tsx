import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, ArrowUp } from "lucide-react";

import {
  CHAT_WELCOME_MESSAGE,
  getSessionId,
  sendChatMessage,
} from "@/lib/chat-config";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: CHAT_WELCOME_MESSAGE },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) getSessionId();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function handleSend() {
    const text = input.trim();
    if (!text || sending) return;

    setInput("");
    setMessages((prev) => [...prev, { id: newId(), role: "user", content: text }]);
    setSending(true);

    try {
      const reply = await sendChatMessage({
        sessionId: getSessionId(),
        chatInput: text,
        page: typeof window !== "undefined" ? window.location.pathname : "/",
      });
      setMessages((prev) => [...prev, { id: newId(), role: "assistant", content: reply }]);
    } catch (err) {
      console.error("[chat-widget] send failed:", err);

      setMessages((prev) => [
        ...prev,
        {
          id: newId(),
          role: "assistant",
          content:
            "I'm having trouble connecting right now. You can fill the enquiry form at /contact and Ifeoma will reach out to you, or book a free discovery call at https://calendly.com/ifeomaossai01/free-ai-automation-discovery-call",
        },
      ]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Chat with Ifeoma's assistant"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-5 right-5 z-[60] flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-[var(--shadow-lift)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary md:bottom-8 md:right-8 ${
          open ? "scale-90 opacity-0 pointer-events-none md:scale-100 md:opacity-100 md:pointer-events-auto" : ""
        }`}
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Ifeoma's automation assistant"
          className="fixed inset-x-0 bottom-0 top-0 z-[61] flex flex-col overflow-hidden border border-border bg-background shadow-[var(--shadow-lift)] sm:inset-x-auto sm:inset-y-auto sm:bottom-24 sm:right-5 sm:top-auto sm:h-[32rem] sm:w-[24rem] sm:rounded-3xl md:bottom-28 md:right-8"
        >
          <header className="flex items-start justify-between gap-4 border-b border-border bg-sand/60 px-5 py-4">
            <div>
              <p className="eyebrow">Automation assistant</p>
              <h3 className="mt-1 text-base leading-tight">Ask about workflows</h3>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground">
                    {m.content}
                  </p>
                </div>
              ) : (
                <p
                  key={m.id}
                  className="max-w-[92%] whitespace-pre-wrap text-sm leading-relaxed text-foreground"
                >
                  {m.content}
                </p>
              ),
            )}

            {sending && (
              <div className="flex items-center gap-1.5" aria-live="polite">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.2s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.1s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className="border-t border-border bg-background px-4 py-3"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-border bg-card px-3 py-2 transition-colors focus-within:border-primary">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder="What would you like to automate?"
                aria-label="Message"
                className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send message"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-primary disabled:opacity-40"
              >
                <ArrowUp className="size-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

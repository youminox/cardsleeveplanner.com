"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

const DEFAULT_WELCOME =
  "Hi! Tell me your card game, board game edition, or collection count—and I will recommend the exact millimeter sleeve fit, number of packs needed, and compatible binders or deck boxes.";

const QUICK_PROMPTS = [
  "What sleeves fit US Catan 5th Edition + Cities & Knights?",
  "Dragon Shield Dual Matte vs. Ultimate Guard Katana for Commander",
  "Which deck box fits 100 double-sleeved cards with Sealable inners?",
];

function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  const key = "csp_visitor_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = "v_" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
    localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggestedOptions: QUICK_PROMPTS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.config) return;
        if (data.config.is_enabled === false) setEnabled(false);
        if (data.config.welcome_message) {
          setMessages((prev) =>
            prev.length === 1 && prev[0].id === "welcome"
              ? [{ ...prev[0], content: data.config.welcome_message, suggestedOptions: QUICK_PROMPTS }]
              : prev
          );
        }
      })
      .catch(() => {
        // Keep English default welcome if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  if (!enabled) return null;

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: getOrCreateVisitorId(),
          session_id: sessionId,
          page_url: window.location.href,
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      const replyText =
        data?.reply ||
        "For exact millimeter sleeve sizing and pack counts, try our interactive Card Sleeve Planner at the top of the page or ask me for any TCG or board game title.";
      setMessages((prev) => [
        ...prev,
        {
          id: "a_" + Date.now(),
          role: "assistant",
          content: replyText,
          suggestedOptions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + Date.now(),
          role: "assistant",
          content:
            "I could not reach the live advisor right now. You can use the interactive Card Sleeve Planner tool above for instant millimeter specs and pack calculations.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div
          role="dialog"
          aria-label="CardSleevePlanner Sleeve Advisor Chat"
          className="flex h-[510px] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-[#DFE4EE] bg-white shadow-[0_28px_70px_-18px_rgba(7,11,22,0.55)]"
        >
          <div className="flex items-center justify-between bg-[#070B16] px-5 py-4 text-white">
            <div>
              <p className="font-spec text-[0.65rem] uppercase tracking-[0.18em] text-[#6B8BFF]">
                Live Sleeve Advisor
              </p>
              <p className="font-editorial text-2xl leading-none">
                CardSleevePlanner<span className="text-[#1B43FF]">.</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close sleeve advisor chat"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-sm text-white transition hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F4F6FA] p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#0D33F2] text-white"
                      : "border border-[#DFE4EE] bg-white text-[#0C1328]"
                  }`}
                >
                  {m.content}
                </div>
                {m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#0D33F2]/25 bg-white px-3 py-1 text-left text-xs font-medium text-[#0D33F2] transition hover:bg-[#0D33F2] hover:text-white"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#DFE4EE] bg-white px-4 py-2 text-xs text-[#4B5565]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D33F2]" />
                Checking millimeter fit & pack specs…
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#DFE4EE] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any game or sleeve size…"
              className="flex-1 rounded-full border border-[#DFE4EE] bg-[#F4F6FA] px-4 py-2.5 text-sm text-[#0C1328] outline-none focus:border-[#0D33F2]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0D33F2] text-sm font-bold text-white transition hover:bg-[#1B43FF] disabled:opacity-45"
              aria-label="Send message"
            >
              →
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#070B16] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-10px_rgba(13,51,242,0.65)] ring-2 ring-[#0D33F2]/70 transition hover:scale-[1.03] hover:bg-[#0D33F2]"
          aria-label="Open Sleeve Advisor Live Chat"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
          <span>Sleeve Advisor</span>
        </button>
      )}
    </div>
  );
}

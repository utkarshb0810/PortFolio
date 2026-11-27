"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "What’s your LeetCode rating?",
  "Tell me about Intervio",
  "Have you used NestJS?",
  "Are you open to SDE-1 roles?",
];

const REQUEST_TIMEOUT_MS = 25_000;

export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi — I’m Utkarsh’s portfolio assistant. Ask about experience, projects, skills, or achievements.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  function stopGenerating() {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort("timeout"), REQUEST_TIMEOUT_MS);

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    // Reserve an empty assistant bubble for streaming tokens
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextMessages.filter((m, i) => !(i === 0 && m.role === "assistant")),
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setMessages((prev) => prev.slice(0, -1));
        setError(data?.error ?? "Something went wrong.");
        return;
      }

      if (!res.body) {
        setMessages((prev) => prev.slice(0, -1));
        setError("Empty response from server.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assembled = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assembled += decoder.decode(value, { stream: true });
        const snapshot = assembled;
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: snapshot };
          return copy;
        });
      }

      if (!assembled.trim()) {
        setMessages((prev) => prev.slice(0, -1));
        setError("No reply received. Try again.");
      }
    } catch (err) {
      const aborted =
        (err instanceof DOMException && err.name === "AbortError") ||
        controller.signal.aborted;

      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant" && !last.content.trim()) {
          return prev.slice(0, -1);
        }
        return prev;
      });

      if (aborted) {
        if (controller.signal.reason === "timeout") {
          setError("Timed out — Gemini took too long. Try a shorter question.");
        }
        // manual stop → no error toast
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      window.clearTimeout(timeout);
      if (abortRef.current === controller) abortRef.current = null;
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  const hasUserMessage = messages.some((m) => m.role === "user");

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
              <div>
                <p className="text-sm font-medium text-foreground">Ask Utkarsh</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  Gemini · portfolio Q&A
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopGenerating();
                  setOpen(false);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted transition hover:text-foreground"
                aria-label="Close chat"
              >
                ×
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
              {messages.map((message, index) => {
                const isStreamingEmpty =
                  loading &&
                  index === messages.length - 1 &&
                  message.role === "assistant" &&
                  !message.content;

                return (
                  <div
                    key={`${message.role}-${index}`}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-cyan-500 text-zinc-950"
                          : "border border-border bg-surface text-muted"
                      }`}
                    >
                      {isStreamingEmpty ? (
                        <span className="inline-flex items-center gap-2 text-subtle">
                          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-subtle/30 border-t-cyan-300" />
                          Thinking…
                        </span>
                      ) : (
                        message.content
                      )}
                    </div>
                  </div>
                );
              })}

              {error ? (
                <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              ) : null}

              <div ref={bottomRef} />
            </div>

            {!hasUserMessage ? (
              <div className="flex flex-wrap gap-1.5 border-t border-border/60 px-3 py-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(suggestion)}
                    className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] text-cyan-300 transition hover:bg-cyan-500/20 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}

            <form onSubmit={onSubmit} className="border-t border-border bg-surface p-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about experience, projects…"
                  maxLength={2000}
                  disabled={loading}
                  className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-subtle focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-60"
                />
                {loading ? (
                  <button
                    type="button"
                    onClick={stopGenerating}
                    className="rounded-md border border-red-500/40 bg-red-500/15 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/25"
                  >
                    Stop
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="rounded-md bg-cyan-500 px-3 py-2 text-sm font-medium text-zinc-950 transition hover:bg-cyan-400 disabled:opacity-50"
                  >
                    Send
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto inline-flex h-12 items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500 px-4 text-sm font-medium text-zinc-950 shadow-lg transition hover:bg-cyan-400"
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <span className="inline-block h-2 w-2 rounded-full bg-zinc-950/70" />
        {open ? "Close" : "Chat with Me"}
      </button>
    </div>
  );
}

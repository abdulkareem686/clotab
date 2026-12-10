"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: number;
  from: "visitor" | "clotab";
  text: string;
}

const welcome: ChatMessage[] = [
  {
    id: 1,
    from: "clotab",
    text: "Hello — welcome to Clotab. Tell us what you are planning and we will help you scope it.",
  },
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(welcome);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handoff = (text: string) => {
    const message =
      text.trim().length > 0
        ? text.trim()
        : `Hello Clotab, I would like to discuss a website project.`;
    const url = `${siteConfig.whatsapp.href}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const send = () => {
    const value = input.trim();
    if (!value) return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), from: "visitor", text: value },
      {
        id: Date.now() + 1,
        from: "clotab",
        text: "Thanks — this chat has no live agent connected, so we are opening WhatsApp with your message ready to send. Nothing is submitted until you press send there.",
      },
    ]);
    setInput("");
    handoff(value);
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {open ? (
            <motion.div
              ref={panelRef}
              id="chat-panel"
              role="dialog"
              aria-modal="false"
              aria-label="Chat with Clotab"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-[min(calc(100vw-2.5rem),380px)] flex-col overflow-hidden rounded-[26px] border border-brand-black/10 bg-brand-white shadow-lift"
            >
              <div className="flex items-start justify-between gap-3 bg-brand-black px-5 py-4 text-brand-white">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand-green text-brand-black">
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-semibold leading-tight">Clotab</p>
                    <p className="mt-0.5 text-[0.7rem] text-brand-white/55">
                      Replies by WhatsApp or email
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-full p-1.5 text-brand-white/60 transition-colors hover:bg-white/10 hover:text-brand-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                className="flex max-h-[300px] min-h-[180px] flex-col gap-3 overflow-y-auto bg-brand-white px-4 py-4"
                aria-live="polite"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[0.84rem] leading-relaxed",
                      message.from === "clotab"
                        ? "self-start rounded-bl-md bg-white text-brand-black shadow-sm ring-1 ring-brand-black/5"
                        : "self-end rounded-br-md bg-brand-black text-brand-white",
                    )}
                  >
                    {message.text}
                  </div>
                ))}
                <p className="self-center rounded-full bg-brand-lavender/50 px-3 py-1 text-center text-[0.66rem] leading-tight text-brand-gray">
                  No live agent connected — messages continue in WhatsApp.
                </p>
              </div>

              <form
                className="border-t border-brand-black/8 bg-white p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  send();
                }}
              >
                <label htmlFor="chat-message" className="sr-only">
                  Your message
                </label>
                <div className="flex items-end gap-2">
                  <textarea
                    id="chat-message"
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        send();
                      }
                    }}
                    rows={1}
                    placeholder="Tell us about your project…"
                    className="max-h-24 min-h-[44px] flex-1 resize-none rounded-2xl border border-brand-black/10 bg-brand-white px-3.5 py-3 text-[0.85rem] leading-snug outline-none focus:border-brand-black/30 focus:ring-4 focus:ring-brand-green/25"
                  />
                  <button
                    type="submit"
                    aria-label="Send message to WhatsApp"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green text-brand-black transition-transform hover:scale-105 active:scale-95"
                  >
                    <Send aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 px-1">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-brand-deep-green hover:underline"
                  >
                    Use the full inquiry form
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                  <span className="text-[0.66rem] text-brand-gray">{siteConfig.whatsapp.display}</span>
                </div>
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label={open ? "Close chat" : "Open chat"}
          className="group inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-brand-black shadow-[0_18px_40px_-16px_rgba(6,254,36,0.95)] transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-5 w-5" strokeWidth={2.4} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.4} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </>
  );
}

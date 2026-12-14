"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import type { ChatMessage } from "@/components/assistant/AssistantPanel";

// The chat panel and its animation library load only when someone opens the assistant.
const AssistantPanel = dynamic(
  () => import("@/components/assistant/AssistantPanel").then((m) => m.AssistantPanel),
  { ssr: false },
);

export const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hello. I'm the AC Solutions Dubai Assistant, an AI assistant. I can explain our services, help you make sense of an AC problem, or point you to the right page. I can't quote prices or confirm appointments, but I can show you how to reach the team.\n\nWhat is your AC doing?",
};

export function AssistantLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        data-assistant-launcher
        className={`fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex h-14 items-center gap-2.5 rounded-full bg-navy px-5 font-semibold tracking-[0.01em] text-white shadow-[var(--shadow-float)] ring-1 ring-gold/40 transition-colors duration-300 ease-[var(--ease-out-soft)] hover:bg-blue lg:right-6 lg:bottom-6 ${open ? "max-lg:hidden" : ""}`}
      >
        <MessageCircle size={22} strokeWidth={1.5} aria-hidden="true" className="text-gold" />
        <span className="max-lg:sr-only">Ask the AC Assistant</span>
      </button>

      {loaded && (
        <AssistantPanel
          open={open}
          messages={messages}
          setMessages={setMessages}
          onClose={close}
        />
      )}
    </>
  );
}

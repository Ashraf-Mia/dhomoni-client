"use client";

import { useEffect, useRef, useState } from "react";
import { Droplet, Eraser, Info, Send, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { ChatMessage, ChatState } from "@/hooks/use-chat";
import { cn } from "@/lib/utils";
import ChatBubble, { TypingBubble } from "./chat-bubble";

const MAX_LENGTH = 600;

const SUGGESTIONS = [
  "Who can donate blood?",
  "How should I prepare before donating?",
  "What happens during a donation?",
  "What should I do after donating?",
  "How do I find donors on Dhomoni?",
];

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I can answer basic questions about blood donation and help you use Dhomoni. What would you like to know?",
};

type Props = {
  chat: ChatState;
  onClose: () => void;
};

export default function ChatPanel({ chat, onClose }: Props) {
  const { messages, isSending, error, send, retry, reset } = chat;
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // খোলার সাথে সাথে লেখার ঘরে ফোকাস
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // নতুন বার্তা বা টাইপিং শুরু হলে নিচে স্ক্রল
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, isSending, error]);

  const submit = () => {
    if (!draft.trim() || isSending) return;
    send(draft);
    setDraft("");
  };

  const canRetry = messages[messages.length - 1]?.role === "user";

  return (
    <section
      role="dialog"
      aria-label="Dhomoni assistant"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
    >
      {/* হেডার */}
      <header className="flex items-center gap-3 bg-secondary px-4 py-3 text-secondary-foreground">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <Droplet className="size-5 fill-current" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-base font-semibold leading-tight">
            Dhomoni Assistant
          </h2>
          <p className="text-xs text-secondary-foreground/70">
            Blood donation questions
          </p>
        </div>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="icon"
            onClick={reset}
            aria-label="Clear chat"
            title="Clear chat"
            className="size-8 text-secondary-foreground hover:bg-white/10 hover:text-white"
          >
            <Eraser className="size-4" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close chat"
          className="size-8 text-secondary-foreground hover:bg-white/10 hover:text-white"
        >
          <X className="size-4" />
        </Button>
      </header>

      {/* সবসময় দেখা যাওয়া সতর্কবার্তা */}
      <p className="flex items-start gap-2 border-b bg-amber-50 px-4 py-2 text-xs text-amber-900">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span>
          General information only, not medical advice. For personal health
          questions, consult a doctor or your local blood bank.
        </span>
      </p>

      {/* বার্তার তালিকা */}
      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
        className="flex-1 space-y-4 overflow-y-auto p-4"
      >
        <ChatBubble message={WELCOME} />

        {messages.length === 0 && (
          <div className="space-y-2 pl-9">
            <p className="text-xs font-medium text-muted-foreground">
              Try asking
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => send(question)}
                  className="rounded-full border bg-background px-3 py-1.5 text-left text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}

        {isSending && <TypingBubble />}

        {error && (
          <div
            role="alert"
            className="space-y-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <p>{error}</p>
            {canRetry && (
              <Button
                size="sm"
                variant="outline"
                onClick={retry}
                disabled={isSending}
                className="border-current bg-transparent"
              >
                Try again
              </Button>
            )}
          </div>
        )}
      </div>

      {/* ইনপুট */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-2 border-t p-3"
      >
        <div className="flex items-end gap-2">
          <Textarea
            ref={inputRef}
            value={draft}
            rows={1}
            maxLength={MAX_LENGTH}
            placeholder="Ask about blood donation..."
            aria-label="Your message"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                submit();
              }
            }}
            className="max-h-28 min-h-10 resize-none"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!draft.trim() || isSending}
            aria-label="Send message"
            className="size-10 shrink-0"
          >
            <Send className="size-4" />
          </Button>
        </div>

        <div className="flex items-start justify-between gap-3 text-[11px] leading-snug text-muted-foreground">
          <p>
            Please don&apos;t share personal or medical details. Messages are
            processed by Google Gemini.
          </p>
          {draft.length > 500 && (
            <span
              className={cn(
                "shrink-0 tabular-nums",
                draft.length >= MAX_LENGTH && "text-destructive",
              )}
            >
              {draft.length}/{MAX_LENGTH}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

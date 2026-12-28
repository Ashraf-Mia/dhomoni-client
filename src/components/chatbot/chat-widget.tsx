"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { MessageCircle, X } from "lucide-react";

import { useChat } from "@/hooks/use-chat";
import ChatPanel from "./chat-panel";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  // চ্যাটের অবস্থা এখানে থাকে, তাই প্যানেল বন্ধ করে আবার খুললেও কথোপকথন থাকে
  const chat = useChat();

  const toggle = () => {
    setHintDismissed(true);
    setOpen((value) => !value);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            id="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-3 bottom-20 z-50 h-[min(36rem,calc(100dvh-7rem))] origin-bottom-right sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[26rem]"
          >
            <ChatPanel chat={chat} onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* কিছুক্ষণ পর পাশে ছোট ইঙ্গিত, খুললে চলে যায় */}
      <AnimatePresence>
        {!open && !hintDismissed && (
          <motion.div
            key="hint"
            aria-hidden
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ delay: 2.5, duration: 0.4 }}
            className="fixed bottom-7 right-24 z-50 hidden rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-lg sm:block"
          >
            Ask me about blood donation
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="fixed bottom-4 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:bottom-6 sm:right-6"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </MotionConfig>
  );
}

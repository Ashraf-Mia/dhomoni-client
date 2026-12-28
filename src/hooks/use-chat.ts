"use client";

import { useRef, useState } from "react";
import { ApiError, apiFetch, getErrorMessage } from "@/lib/api";
import type { ApiResponse } from "@/lib/types";

export type ChatRole = "user" | "assistant";
export type ChatMessage = { id: string; role: ChatRole; content: string };

type ChatReply = { reply: string; disclaimer: string };

// সার্ভার সর্বোচ্চ ১২টা বার্তা নেয়
const MAX_SENT = 12;

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const idRef = useRef(0);
  // "Clear chat" চাপার পর আগের অপেক্ষমাণ উত্তর যেন নতুন চ্যাটে না ঢোকে
  const sessionRef = useRef(0);

  const nextId = () => String(++idRef.current);

  const request = async (history: ChatMessage[]) => {
    const session = sessionRef.current;
    setIsSending(true);
    setError("");

    try {
      const res = await apiFetch<ApiResponse<ChatReply>>("/chatbot", {
        method: "POST",
        auth: false, // চ্যাটবট পাবলিক, টোকেন লাগে না
        body: JSON.stringify({
          messages: history
            .slice(-MAX_SENT)
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      if (session !== sessionRef.current) return;
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "assistant", content: res.data.reply },
      ]);
    } catch (err) {
      if (session !== sessionRef.current) return;
      setError(
        err instanceof ApiError
          ? getErrorMessage(err)
          : "Could not reach the assistant. Please check your connection and try again.",
      );
    } finally {
      if (session === sessionRef.current) setIsSending(false);
    }
  };

  const send = (text: string) => {
    const content = text.trim();
    if (!content || isSending) return;

    const history: ChatMessage[] = [
      ...messages,
      { id: nextId(), role: "user", content },
    ];
    setMessages(history);
    void request(history);
  };

  // শেষ বার্তা ব্যবহারকারীর হলে (মানে উত্তর আসেনি) আবার চেষ্টা
  const retry = () => {
    if (isSending || messages[messages.length - 1]?.role !== "user") return;
    void request(messages);
  };

  const reset = () => {
    sessionRef.current += 1;
    setMessages([]);
    setError("");
    setIsSending(false);
  };

  return { messages, isSending, error, send, retry, reset };
}

export type ChatState = ReturnType<typeof useChat>;

"use client";

import { openChat } from "@/lib/chat-constants";

export default function OpenChatButton({
  label = "Ask Sleeve Advisor",
  prompt = "",
  className = "btn-cobalt",
}: {
  label?: string;
  prompt?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openChat(prompt)}
      className={className}
      data-magnetic
    >
      {label}
    </button>
  );
}

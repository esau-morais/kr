"use client";

import { speak } from "@/lib/speak";

export function ProverbAudio({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text, { rate: 0.85 })}
      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-70"
      aria-label={`hear ${text}`}
    >
      <span aria-hidden>▸</span>
      <span>hear it</span>
    </button>
  );
}

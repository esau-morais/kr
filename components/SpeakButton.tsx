"use client";

import { speak } from "@/lib/speak";

export function SpeakButton({
  text,
  label,
  rate,
}: {
  text: string;
  label?: string;
  rate?: number;
}) {
  return (
    <button
      type="button"
      onClick={() => speak(text, { rate })}
      className="inline-flex items-baseline gap-1.5 align-baseline text-accent transition-opacity hover:opacity-70"
      aria-label={`hear ${label ?? text}`}
    >
      <span aria-hidden>▸</span>
      <span className="ko-serif text-ink">
        {label ?? text}
      </span>
    </button>
  );
}

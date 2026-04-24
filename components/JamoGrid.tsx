"use client";

import { useState } from "react";
import type { Jamo } from "@/data/letters";

export function JamoGrid({
  items,
  caption,
}: {
  items: Jamo[];
  caption?: string;
}) {
  const [hovered, setHovered] = useState<Jamo | null>(null);

  return (
    <figure className="my-10">
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 md:grid-cols-10">
        {items.map((j) => (
          <button
            key={j.glyph}
            type="button"
            onMouseEnter={() => setHovered(j)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(j)}
            onBlur={() => setHovered(null)}
            onClick={() => speak(j.glyph)}
            className="group relative flex aspect-square flex-col items-center justify-center bg-bg-raised transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
            style={{
              boxShadow: [
                "inset 0 0 0 1px var(--rule)",
                "0 1px 0 -0.5px var(--accent-soft)",
                "0 4px 10px -6px rgba(0, 0, 0, 0.08)",
              ].join(", "),
            }}
            aria-label={`${j.name}, sounds like ${j.sound}`}
          >
            <span className="ko-serif text-3xl text-ink">
              {j.glyph}
            </span>
            <span className="mt-1 text-[10px] tabular-nums text-ink-muted">
              {j.sound.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      <figcaption className="mt-4 min-h-6 text-sm text-ink-muted">
        {hovered ? (
          <>
            <span className="ko-serif text-ink">
              {hovered.glyph}
            </span>{" "}
            · <em className="text-ink">{hovered.name}</em>, sounds
            like <strong className="text-ink">{hovered.sound}</strong>
            {hovered.mnemonic && (
              <>
                . <span>{hovered.mnemonic}</span>
              </>
            )}
          </>
        ) : (
          (caption ?? "Hover or tap a letter to hear it and read its name.")
        )}
      </figcaption>
    </figure>
  );
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const voices = window.speechSynthesis.getVoices();
  const koVoice = voices.find((v) => v.lang.startsWith("ko"));
  const u = new SpeechSynthesisUtterance(text);
  if (koVoice) u.voice = koVoice;
  u.lang = "ko-KR";
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

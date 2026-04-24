"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import type { Jamo } from "@/data/letters";
import { speak } from "@/lib/speak";
import { cn } from "@/lib/utils";

type Stage = "prompt" | "correct" | "wrong";

export function RecognitionDrill({
  pool,
  onComplete,
}: {
  pool: Jamo[];
  onComplete: () => void;
}) {
  const [queue, setQueue] = useState<Jamo[]>([]);
  const [idx, setIdx] = useState(0);
  const [stage, setStage] = useState<Stage>("prompt");
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    setQueue(shuffle(pool));
  }, [pool]);

  const current = queue[idx];

  const options = useMemo(() => {
    if (!current) return [] as Jamo[];
    const distractors = pool.filter((j) => j.glyph !== current.glyph);
    const picked = shuffle(distractors).slice(0, 3);
    return shuffle([current, ...picked]);
  }, [current, pool]);

  useEffect(() => {
    if (!current) return;
    const t = setTimeout(() => speak(current.glyph), 250);
    return () => clearTimeout(t);
  }, [current]);

  function pick(j: Jamo) {
    if (!current || stage !== "prompt") return;
    if (j.glyph === current.glyph) {
      setStage("correct");
      setCorrectCount((c) => c + 1);
      setTimeout(next, 650);
    } else {
      setStage("wrong");
      setTimeout(() => {
        setQueue((q) => [...q, current]);
        next();
      }, 650);
    }
  }

  function next() {
    if (idx + 1 >= queue.length) {
      onComplete();
      return;
    }
    setIdx((i) => i + 1);
    setStage("prompt");
  }

  if (!current) return null;

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-12">
      <header className="text-center">
        <p className="eyebrow">Tap the letter you hear</p>
        <p className="mt-3 text-sm text-ink-muted">
          {correctCount} / {pool.length}
        </p>
      </header>

      <button
        type="button"
        onClick={() => speak(current.glyph)}
        className="flex size-28 items-center justify-center bg-bg-raised text-2xl text-accent transition-transform active:scale-95"
        style={{
          boxShadow: [
            "inset 0 0 0 1px var(--rule)",
            "0 2px 0 -1px var(--accent-soft)",
            "0 6px 16px -8px rgba(0, 0, 0, 0.10)",
          ].join(", "),
          borderRadius: "9999px",
        }}
        aria-label="replay audio"
      >
        ▸
      </button>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {options.map((j) => {
          const isTarget = j.glyph === current.glyph;
          const reveal = stage !== "prompt" && isTarget;
          const rejected = stage === "wrong" && !isTarget;
          return (
            <motion.button
              key={j.glyph}
              type="button"
              onClick={() => pick(j)}
              disabled={stage !== "prompt"}
              animate={
                reveal
                  ? { scale: [1, 1.08, 1] }
                  : rejected
                    ? { opacity: 0.4 }
                    : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.35 }}
              className={cn(
                "flex size-24 items-center justify-center transition-transform hover:-translate-y-0.5",
                reveal ? "bg-accent-soft" : "bg-bg-raised",
              )}
              style={{
                boxShadow: [
                  "inset 0 0 0 1px var(--rule)",
                  "0 2px 0 -1px var(--accent-soft)",
                  "0 6px 16px -8px rgba(0, 0, 0, 0.10)",
                ].join(", "),
              }}
              aria-label={j.name}
            >
              <span className="ko-serif text-4xl text-ink">
                {j.glyph}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="min-h-5 text-sm">
        {stage === "correct" ? (
          <p className="text-highlight">
            ♥ <span className="ko-serif">{current.glyph}</span> · {current.name}
          </p>
        ) : stage === "wrong" ? (
          <p className="text-accent">
            not this one. you'll see <span className="ko-serif">{current.glyph}</span> again.
          </p>
        ) : (
          <p className="text-ink-muted">
            listen, then pick. wrong answers come back later.
          </p>
        )}
      </div>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

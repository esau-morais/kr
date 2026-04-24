"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  composeHangul,
  isHorizontalVowel,
  type SyllableTarget,
} from "@/data/syllable-targets";
import { speak } from "@/lib/speak";
import { cn } from "@/lib/utils";

type Stage = "building" | "correct" | "wrong";

export function SyllableBuilder({
  target,
  onComplete,
}: {
  target: SyllableTarget;
  onComplete: () => void;
}) {
  const [placed, setPlaced] = useState<string[]>([]);
  const [stage, setStage] = useState<Stage>("building");
  const [shakeKey, setShakeKey] = useState(0);

  const baseTray = useMemo(() => {
    const pool = [...target.jamo, ...(target.distractors ?? [])];
    const seen = new Set<string>();
    return pool.filter((j) => (seen.has(j) ? false : seen.add(j)));
  }, [target]);

  const [tray, setTray] = useState<string[]>(baseTray);

  useEffect(() => {
    setTray(shuffle(baseTray));
  }, [baseTray]);

  const slots = target.jamo;
  const nextSlotIdx = placed.length;
  const done = placed.length === slots.length && stage === "correct";

  function attempt(glyph: string) {
    if (stage !== "building") return;
    const expected = slots[nextSlotIdx];
    if (glyph !== expected) {
      setShakeKey((k) => k + 1);
      setStage("wrong");
      setTimeout(() => setStage("building"), 350);
      return;
    }
    const nextPlaced = [...placed, glyph];
    setPlaced(nextPlaced);
    if (nextPlaced.length === slots.length) {
      setStage("correct");
      const word = composeHangul(target.jamo);
      setTimeout(() => speak(word), 200);
    }
  }

  function reset() {
    setPlaced([]);
    setStage("building");
  }

  const vertical = !isHorizontalVowel(slots[1]);
  const hasBatchim = slots.length === 3;

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-12">
      <header className="text-center">
        <p className="eyebrow">Build the block</p>
        <h2 className="display mt-2 text-3xl">
          <span className="tabular-nums text-ink-muted">
            /{target.romanization}/
          </span>{" "}
          <span className="text-ink-muted">·</span>{" "}
          <span className="text-ink">{target.gloss}</span>
        </h2>
      </header>

      <motion.div
        key={shakeKey}
        animate={
          stage === "wrong"
            ? { x: [0, -8, 8, -6, 6, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.35 }}
      >
        <Block
          slots={slots}
          placed={placed}
          vertical={vertical}
          hasBatchim={hasBatchim}
          correct={stage === "correct"}
        />
      </motion.div>

      <div className="flex min-h-5 items-center gap-3 text-sm">
        {stage === "correct" ? (
          <p className="text-highlight">
            ♥ that's{" "}
            <span className="ko-serif text-ink">
              {composeHangul(target.jamo)}
            </span>
          </p>
        ) : stage === "wrong" ? (
          <p className="text-accent">not quite. listen and try again.</p>
        ) : (
          <p className="text-ink-muted">
            tap the letters in order: first the consonant, then the vowel
            {hasBatchim ? ", then the batchim" : ""}.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {tray.map((g) => {
          const alreadyPlaced =
            slots.indexOf(g) >= 0 && slots.indexOf(g) < placed.length && placed.includes(g);
          return (
            <button
              key={g}
              type="button"
              onClick={() => attempt(g)}
              disabled={stage === "correct"}
              className={cn(
                "flex size-14 items-center justify-center border border-rule transition-colors disabled:opacity-50",
                alreadyPlaced ? "bg-bg text-ink-muted" : "bg-bg-raised text-ink",
              )}
            >
              <span className="ko-serif text-2xl">{g}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => speak(composeHangul(target.jamo))}
          className="flex size-14 items-center justify-center border border-rule text-xs text-accent"
          aria-label="hear the target word"
        >
          ▸ hear
        </button>
      </div>

      <div className="flex items-center gap-3 pt-4">
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 text-xs text-ink-muted"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onComplete}
          disabled={!done}
          className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm text-bg transition-opacity disabled:opacity-40"
          style={{
            borderRadius: "2px",
          }}
        >
          Next <span>→</span>
        </button>
      </div>
    </div>
  );
}

function Block({
  slots,
  placed,
  vertical,
  hasBatchim,
  correct,
}: {
  slots: string[];
  placed: string[];
  vertical: boolean;
  hasBatchim: boolean;
  correct: boolean;
}) {
  const [initial, vowel, final] = slots;
  const filled = (i: number) => placed[i];

  return (
    <div
      className={cn(
        "relative flex size-56 items-center justify-center border-2 bg-bg-raised",
        correct ? "border-highlight" : "border-rule",
      )}
      style={{
        transition: "border-color 300ms ease",
      }}
    >
      {/* Top row: initial + vowel (vertical layout) or initial above vowel (horizontal) */}
      <div
        className={`flex size-full ${vertical ? "flex-row" : "flex-col"} ${
          hasBatchim ? "pb-[30%]" : ""
        }`}
      >
        <Slot
          filled={filled(0)}
          expected={initial}
          active={placed.length === 0}
        />
        <Slot
          filled={filled(1)}
          expected={vowel}
          active={placed.length === 1}
        />
      </div>

      {hasBatchim && (
        <div
          className={cn(
            "absolute bottom-0 left-0 flex h-[30%] w-full items-center justify-center border-t border-dashed",
            correct ? "border-highlight" : "border-rule",
          )}
        >
          <Slot
            filled={filled(2)}
            expected={final!}
            active={placed.length === 2}
            small
          />
        </div>
      )}
    </div>
  );
}

function Slot({
  filled,
  active,
  small,
}: {
  filled?: string;
  expected: string;
  active: boolean;
  small?: boolean;
}) {
  return (
    <div className="relative flex flex-1 items-center justify-center">
      <AnimatePresence mode="wait">
        {filled ? (
          <motion.span
            key={filled}
            initial={{ opacity: 0, scale: 0.6, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="ko-serif text-ink"
            style={{
              fontSize: small ? "2.5rem" : "4.5rem",
              lineHeight: 1,
            }}
          >
            {filled}
          </motion.span>
        ) : (
          <motion.span
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: active ? 0.4 : 0.15 }}
            exit={{ opacity: 0 }}
            className={cn("ko-serif", active ? "text-accent" : "text-ink-muted")}
            style={{
              fontSize: small ? "2rem" : "3rem",
            }}
          >
            {active ? "?" : "·"}
          </motion.span>
        )}
      </AnimatePresence>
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

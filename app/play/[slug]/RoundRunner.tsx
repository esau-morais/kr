"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { LetterCard } from "@/components/LetterCard";
import { SyllableBuilder } from "@/components/SyllableBuilder";
import { RecognitionDrill } from "@/components/RecognitionDrill";
import { speak } from "@/lib/speak";
import { completeRound } from "@/lib/progress";
import type { Jamo } from "@/data/letters";
import type { Round } from "@/data/lessons";
import type { SyllableTarget } from "@/data/syllable-targets";

export function RoundRunner({
  slug,
  level,
  round,
  title,
  note,
  kind,
  jamo,
  targets,
  pool,
  nextSlug,
}: {
  slug: string;
  level: number;
  round: number;
  title: string;
  note?: string;
  kind: Round["kind"];
  jamo: Jamo[];
  targets: SyllableTarget[];
  pool: Jamo[];
  nextSlug?: string;
}) {
  const [targetIdx, setTargetIdx] = useState(0);
  const isBuilder = kind === "builder" && targets.length > 0;
  const isRecognition = kind === "recognition" && pool.length > 0;

  function onContinue() {
    completeRound(
      slug,
      jamo.map((j) => j.glyph),
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-between px-6 pb-16 pt-8">
      <div className="flex w-full max-w-3xl items-start justify-end">
        <LevelBadges level={level} round={round} />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-16">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-lg text-ink-muted"
        >
          {title}
        </motion.h1>

        {isBuilder ? (
          <SyllableBuilder
            key={targetIdx}
            target={targets[targetIdx]!}
            onComplete={() => {
              if (targetIdx < targets.length - 1) {
                setTargetIdx((i) => i + 1);
              } else {
                onContinue();
                if (nextSlug) {
                  window.location.href = `/play/${nextSlug}`;
                } else {
                  window.location.href = "/play";
                }
              }
            }}
          />
        ) : isRecognition ? (
          <RecognitionDrill
            pool={pool}
            onComplete={() => {
              onContinue();
              window.location.href = nextSlug ? `/play/${nextSlug}` : "/play";
            }}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-center gap-12 pb-10 pt-4">
              {jamo.map((j, i) => (
                <LetterCard
                  key={j.glyph}
                  jamo={j}
                  badge={j.name.split(" ")[1]?.[0] ?? j.name[0]}
                  delay={0.1 + i * 0.12}
                  onTap={() => speak(j.glyph)}
                />
              ))}
            </div>

            {note && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="max-w-md text-center text-sm text-ink-muted"
              >
                {note}
              </motion.p>
            )}
          </>
        )}

        {isBuilder && (
          <p className="text-xs text-ink-muted">
            {targetIdx + 1} / {targets.length}
          </p>
        )}
      </div>

      <div className="flex w-full max-w-3xl items-center justify-end gap-3">
        <Link
          href="/play"
          className="px-4 py-2 text-sm text-ink-muted"
        >
          ← Back
        </Link>
        {!isBuilder && !isRecognition &&
          (nextSlug ? (
            <Link
              href={`/play/${nextSlug}`}
              onClick={onContinue}
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm text-bg transition-colors"
              style={{
                borderRadius: "2px",
              }}
            >
              Continue <span>→</span>
            </Link>
          ) : (
            <Link
              href="/play"
              onClick={onContinue}
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm text-bg"
              style={{
                borderRadius: "2px",
              }}
            >
              Finish <span>♥</span>
            </Link>
          ))}
      </div>
    </div>
  );
}

function LevelBadges({ level, round }: { level: number; round: number }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="flex size-9 items-center justify-center rounded-full bg-accent text-bg">
        {level}
      </span>
      <span className="ko-serif text-xs text-ink-muted">
        레벨
      </span>
      <span className="flex size-9 items-center justify-center rounded-full bg-highlight text-bg">
        {round}
      </span>
      <span className="ko-serif text-xs text-ink-muted">
        라운드
      </span>
    </div>
  );
}

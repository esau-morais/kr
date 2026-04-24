"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { Annotation } from "@/components/Annotation";
import { SpeakButton } from "@/components/SpeakButton";
import { speak } from "@/lib/speak";
import { neighbor, type Phrase } from "@/data/phrases";

export function PhraseCard({ phrase }: { phrase: Phrase }) {
  const [showRoman, setShowRoman] = useState(false);
  const next = neighbor(phrase.slug, 1);
  const prev = neighbor(phrase.slug, -1);

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-12"
    >
      <header className="space-y-2">
        <p className="eyebrow">
          Listen · {phrase.kind === "kdrama" ? "K-drama" : phrase.kind === "music" ? "Music" : "Phrase"}
        </p>
      </header>

      <div className="space-y-6">
        <h1
          className="ko-serif text-6xl text-ink md:text-7xl"
          style={{ letterSpacing: "-0.02em" }}
        >
          {phrase.hangul}
        </h1>

        <button
          type="button"
          onClick={() => setShowRoman((v) => !v)}
          className="text-sm text-ink-muted underline-offset-4 transition-colors hover:underline"
        >
          {showRoman ? phrase.romanization : "show romanization"}
        </button>

        <p className="display text-2xl text-ink">
          <span className="text-ink-muted">“</span>
          {phrase.english}
          <span className="text-ink-muted">”</span>
        </p>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => speak(phrase.hangul)}
            className="inline-flex items-center gap-2 border border-rule px-4 py-2 text-sm text-ink transition-colors"
          >
            <span className="text-accent">▸</span> play
          </button>
          {phrase.heardIn && (
            <span className="text-xs text-ink-muted">
              Heard in: {phrase.heardIn}
            </span>
          )}
        </div>
      </div>

      {(phrase.note || phrase.formal) && (
        <Annotation label="note">
          {phrase.formal && (
            <>
              The polite form is{" "}
              <SpeakButton text={phrase.formal.hangul} />{" "}
              <span className="text-ink-muted">({phrase.formal.roman})</span>
              {phrase.note ? ". " : "."}
            </>
          )}
          {phrase.note}
        </Annotation>
      )}

      <footer className="flex items-center justify-between border-t border-rule pt-6 text-sm">
        {prev ? (
          <Link
            href={`/listen/${prev.kind}/${prev.slug}`}
            className="text-ink-muted"
          >
            <span>←</span>{" "}
            <span className="ko-serif text-ink">
              {prev.hangul}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/listen/${next.kind}/${next.slug}`}
            className="text-ink-muted"
          >
            Next:{" "}
            <span className="ko-serif text-ink">
              {next.hangul}
            </span>{" "}
            <span>→</span>
          </Link>
        )}
      </footer>
    </motion.article>
  );
}

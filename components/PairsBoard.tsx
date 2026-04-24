"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { speak } from "@/lib/speak";
import { cn } from "@/lib/utils";
import type { PairsDeck } from "@/data/pairs-decks";

type Card = {
  key: string; // unique per card (pair id + half)
  pairId: string;
  hangul: string;
  roman: string;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildCards(deck: PairsDeck): Card[] {
  return deck.pairs.flatMap((p) => [
    { key: `${p.id}:a`, pairId: p.id, hangul: p.a.hangul, roman: p.a.roman },
    { key: `${p.id}:b`, pairId: p.id, hangul: p.b.hangul, roman: p.b.roman },
  ]);
}

export function PairsBoard({ deck }: { deck: PairsDeck }) {
  const base = useMemo(() => buildCards(deck), [deck]);

  // SSR-deterministic initial order; we shuffle (or restore) post-mount to
  // avoid hydration mismatch.
  const [cards, setCards] = useState<Card[]>(base);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [caption, setCaption] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  const storageKey = `pairs:${deck.slug}`;

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      try {
        const keys = JSON.parse(saved) as string[];
        const byKey = new Map(base.map((c) => [c.key, c]));
        const restored = keys
          .map((k) => byKey.get(k))
          .filter((c): c is Card => !!c);
        if (restored.length === base.length) {
          setCards(restored);
          return;
        }
      } catch {
        // fall through to fresh shuffle
      }
    }
    const next = shuffle(base);
    sessionStorage.setItem(storageKey, JSON.stringify(next.map((c) => c.key)));
    setCards(next);
  }, [base, storageKey]);

  const onCardClick = (card: Card) => {
    if (locked) return;
    if (matched.has(card.pairId)) return;
    if (flipped.includes(card.key)) return;
    if (flipped.length >= 2) return;

    speak(card.hangul);
    const next = [...flipped, card.key];
    setFlipped(next);

    if (next.length === 2) {
      const [aKey, bKey] = next;
      const a = cards.find((c) => c.key === aKey)!;
      const b = cards.find((c) => c.key === bKey)!;
      if (a.pairId === b.pairId) {
        setLocked(true);
        setTimeout(() => {
          setMatched((m) => {
            const copy = new Set(m);
            copy.add(a.pairId);
            return copy;
          });
          setCaption(`${a.hangul} ↔ ${b.hangul}`);
          setFlipped([]);
          setLocked(false);
        }, 520);
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  const total = deck.pairs.length;
  const found = matched.size;
  const done = found === total;

  const reset = () => {
    sessionStorage.removeItem(storageKey);
    const next = shuffle(base);
    sessionStorage.setItem(storageKey, JSON.stringify(next.map((c) => c.key)));
    setCards(next);
    setFlipped([]);
    setMatched(new Set());
    setCaption(null);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-10 pb-24 pt-12">
      <header className="flex items-baseline justify-between gap-6">
        <div>
          <p className="eyebrow">Pairs · {deck.title}</p>
          <p className="mt-3 max-w-prose text-sm text-ink-muted">
            {deck.subtitle} tap to flip. audio plays as you go.
          </p>
        </div>
        <p className="text-xs tabular-nums text-ink-muted">
          {found} / {total} found
        </p>
      </header>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => {
          const isMatched = matched.has(card.pairId);
          const isFlipped = flipped.includes(card.key) || isMatched;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => onCardClick(card)}
              disabled={isMatched || locked}
              aria-label={
                isMatched
                  ? `matched ${card.hangul}`
                  : isFlipped
                    ? card.hangul
                    : "face-down card"
              }
              className={cn(
                "relative aspect-[3/4] overflow-hidden border transition-colors",
                isFlipped
                  ? "border-rule bg-bg"
                  : "border-accent-soft bg-accent-soft hover:border-accent",
                isMatched && "opacity-40",
              )}
            >
              {isFlipped ? (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="ko-serif absolute inset-0 flex items-center justify-center px-2 text-center text-2xl leading-tight text-ink sm:text-3xl"
                >
                  {card.hangul}
                </motion.span>
              ) : (
                <span
                  aria-hidden
                  className="ko-serif absolute inset-0 flex items-center justify-center text-3xl text-accent opacity-70"
                >
                  화
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 min-h-[1.5rem] text-center text-sm text-ink-muted">
        {caption && !done && <span>matched: {caption}</span>}
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-10 flex items-baseline justify-between border-t border-rule pt-6 text-sm"
        >
          <p className="display text-2xl text-ink">
            all {total} found.{" "}
            <span className="text-ink-muted italic">잘했어요.</span>
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={reset}
              className="text-ink-muted underline-offset-4 hover:underline"
            >
              shuffle again
            </button>
            <Link href="/play" className="text-accent">
              back to play →
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}

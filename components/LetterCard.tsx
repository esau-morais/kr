"use client";

import { motion } from "motion/react";
import type { Jamo } from "@/data/letters";

export function LetterCard({
  jamo,
  badge,
  onTap,
  delay = 0,
}: {
  jamo: Jamo;
  badge?: string;
  onTap?: () => void;
  delay?: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onTap}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ y: 1, scale: 0.97 }}
      className="group relative flex size-48 flex-col items-center justify-center rounded-full bg-bg-raised"
      style={{
        boxShadow: [
          "inset 0 0 0 1px var(--rule)",
          "0 2px 0 -1px var(--accent-soft)",
          "0 6px 16px -8px rgba(0, 0, 0, 0.10)",
        ].join(", "),
        transition: "box-shadow 220ms ease",
      }}
      aria-label={`${jamo.name}, tap to hear`}
    >
      <span className="ko-serif text-7xl text-ink">
        {jamo.glyph}
      </span>

      {badge && (
        <span
          className="absolute bottom-2 right-2 flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-bg"
          style={{
            boxShadow: "0 2px 6px -2px rgba(0, 0, 0, 0.3)",
          }}
        >
          {badge}
        </span>
      )}

      <span className="absolute -bottom-8 text-xs text-ink-muted">
        ▸ tap to hear
      </span>
    </motion.button>
  );
}

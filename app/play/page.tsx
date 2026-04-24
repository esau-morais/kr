import Link from "next/link";
import { ROUNDS } from "@/data/lessons";
import { PAIRS_DECKS } from "@/data/pairs-decks";

export default function PlayIndex() {
  return (
    <div className="mx-auto w-full max-w-3xl px-10 pb-24 pt-16">
      <p className="eyebrow">Play</p>
      <h1 className="display mt-3 text-5xl">Rounds</h1>
      <p className="mt-4 max-w-prose text-sm text-ink-muted">
        Each round introduces one or two letters. Tap the card to hear it. No
        score, no streak. Come back when you feel like it.
      </p>

      <ul className="mt-10 space-y-0">
        {ROUNDS.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/play/${r.slug}`}
              className="flex items-baseline justify-between gap-6 border-t border-rule py-5 transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className="eyebrow tabular-nums"
                  style={{ minWidth: "4.5rem" }}
                >
                  L{r.level} · R{r.round}
                </span>
                <span className="display text-2xl text-ink">{r.title}</span>
              </div>
              <span className="text-xs text-ink-muted">
                {r.newLetters?.join(" · ") ?? "mixed"}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-20">
        <p className="eyebrow">Pairs · 화투</p>
        <h2 className="display mt-3 text-4xl">Flip, match, move on</h2>
        <p className="mt-4 max-w-prose text-sm text-ink-muted">
          A memory board borrowed from hwatu (Korean flower cards). Flip two,
          match pairs, clear the board. No timer.
        </p>

        <ul className="mt-8 space-y-0">
          {PAIRS_DECKS.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/play/pairs/${d.slug}`}
                className="flex items-baseline justify-between gap-6 border-t border-rule py-5"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className="eyebrow tabular-nums"
                    style={{ minWidth: "4.5rem" }}
                  >
                    Deck
                  </span>
                  <span className="display text-2xl text-ink">{d.title}</span>
                </div>
                <span className="text-xs text-ink-muted">
                  {d.pairs.length} pairs
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

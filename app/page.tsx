import Link from "next/link";
import { AsciiHan } from "@/components/AsciiHan";
import { ProverbAudio } from "@/components/ProverbAudio";
import { CONSONANTS, VOWELS } from "@/data/letters";

const stats: [string, string][] = [
  [`${CONSONANTS.length + VOWELS.length}`, "letters in Hangul"],
  ["3", "positions in a block"],
  ["~1", "hour to read"],
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-10 pb-32 pt-20">
      <section className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_auto] md:items-start">
        <div className="space-y-10">
          <p className="eyebrow">Hong Kong rules · 한국어</p>

          <h1 className="display text-6xl md:text-7xl">
            Learn <em>korean</em>
            <br />A visual <em>guide</em>
            <br />
            <span className="ko-serif text-accent">한국어</span>
          </h1>

          <dl className="flex gap-10">
            {stats.map(([n, label]) => (
              <div key={label}>
                <dt className="display text-4xl tabular-nums">{n}</dt>
                <dd className="mt-1 text-xs text-ink-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden md:block">
          <AsciiHan />
        </div>
      </section>

      <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 py-6 text-center">
        <p className="eyebrow">속담 · A Korean proverb</p>
        <p className="ko-serif text-4xl leading-tight text-ink md:text-5xl">
          시작이 반이다.
        </p>
        <p className="display text-lg italic text-ink-muted">
          Starting is half.
        </p>
        <ProverbAudio text="시작이 반이다" />
      </section>

      <section className="grid gap-8 md:grid-cols-3">
        <HomeCard
          eyebrow="Section 01 · The deck"
          title="Start reading"
          href="/guide/alphabet"
          body="Forty letters, nineteen consonants and twenty-one vowels. Slow, readerly, with audio."
        />
        <HomeCard
          eyebrow="Play"
          title="Round 1"
          href="/play/round-1"
          body="Two letters at a time. Tap to hear, tap to continue. No streaks, no score."
        />
        <HomeCard
          eyebrow="Listen"
          title="From the dramas"
          href="/listen/kdrama"
          body="Phrases you already half-remember, anchored to the scenes they came from."
        />
      </section>
    </div>
  );
}

function HomeCard({
  eyebrow,
  title,
  body,
  href,
}: {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group block space-y-3 border-t border-rule pt-5 transition-colors"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h3 className="display text-2xl text-ink transition-colors">
        {title} <span className="text-accent">→</span>
      </h3>
      <p className="text-sm leading-relaxed text-ink-muted">{body}</p>
    </Link>
  );
}

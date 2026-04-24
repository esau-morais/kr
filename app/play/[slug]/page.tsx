import { notFound } from "next/navigation";
import { ROUNDS, getRoundBySlug, getNextRound, ALPHABET_BY_GLYPH } from "@/data/lessons";
import { TARGETS_BY_ROUND } from "@/data/syllable-targets";
import { RoundRunner } from "./RoundRunner";

export function generateStaticParams() {
  return ROUNDS.map((r) => ({ slug: r.slug }));
}

export default async function RoundPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const round = getRoundBySlug(slug);
  if (!round) notFound();

  const next = getNextRound(slug);
  const jamo = (round.newLetters ?? [])
    .map((g) => ALPHABET_BY_GLYPH.get(g))
    .filter((j) => !!j);
  const targets = TARGETS_BY_ROUND[round.slug] ?? [];

  const roundIndex = ROUNDS.findIndex((r) => r.slug === slug);
  const pool =
    round.kind === "recognition"
      ? ROUNDS.slice(0, roundIndex)
          .flatMap((r) => r.newLetters ?? [])
          .map((g) => ALPHABET_BY_GLYPH.get(g))
          .filter((j) => !!j)
      : [];

  return (
    <RoundRunner
      slug={round.slug}
      level={round.level}
      round={round.round}
      title={round.title}
      note={round.note}
      kind={round.kind}
      jamo={jamo}
      targets={targets}
      pool={pool}
      nextSlug={next?.slug}
    />
  );
}

import { PHRASES } from "./phrases";

export type PairHalf = { hangul: string; roman: string };

export type Pair = {
  id: string;
  a: PairHalf;
  b: PairHalf;
};

export type PairsDeck = {
  slug: string;
  title: string;
  subtitle: string;
  pairs: Pair[];
};

const casualPolite: Pair[] = PHRASES.filter((p) => p.formal).map((p) => ({
  id: p.slug,
  a: { hangul: p.hangul, roman: p.romanization },
  b: { hangul: p.formal!.hangul, roman: p.formal!.roman },
}));

export const PAIRS_DECKS: PairsDeck[] = [
  {
    slug: "casual-polite",
    title: "Casual ↔ Polite",
    subtitle: "match each casual phrase to its polite form.",
    pairs: casualPolite,
  },
];

export function getDeck(slug: string) {
  return PAIRS_DECKS.find((d) => d.slug === slug);
}

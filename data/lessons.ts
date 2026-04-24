import { CONSONANTS, VOWELS } from "./letters";

export type Round = {
  slug: string;
  level: number;
  round: number;
  title: string;
  kind: "letters" | "builder" | "recognition";
  newLetters?: string[];
  note?: string;
};

/**
 * Rounds follow the reference's pacing: two new letters per early round,
 * in the same order as the alphabet page.
 */
export const ROUNDS: Round[] = [
  {
    slug: "round-1",
    level: 1,
    round: 1,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㄱ", "ㅏ"],
    note: "A corner and a vowel. You can already read 가.",
  },
  {
    slug: "round-2",
    level: 1,
    round: 2,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㅂ", "ㅣ"],
    note: "Now you can read 비 (rain) and 바 (bar).",
  },
  {
    slug: "round-3",
    level: 1,
    round: 3,
    title: "Your first blocks",
    kind: "builder",
    newLetters: ["ㄴ", "ㅗ"],
    note: "Stack the letters. The vowel decides the shape.",
  },
  {
    slug: "round-4",
    level: 2,
    round: 1,
    title: "Batchim",
    kind: "builder",
    newLetters: ["ㅁ", "ㅇ"],
    note: "Add a bottom letter. Try 강 (river).",
  },
  {
    slug: "round-5",
    level: 2,
    round: 2,
    title: "Mixed review",
    kind: "recognition",
    note: "Tap the letter you hear. Wrong answers come back later.",
  },
  {
    slug: "round-6",
    level: 3,
    round: 1,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㄷ", "ㅓ"],
    note: "ㄷ is a softer ㄴ with a lid. 더 means 'more'.",
  },
  {
    slug: "round-7",
    level: 3,
    round: 2,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㅅ", "ㅜ"],
    note: "ㅅ is a tent. 수 on its own is 'number'; 사 is 'four'.",
  },
  {
    slug: "round-8",
    level: 3,
    round: 3,
    title: "Blocks with a tail",
    kind: "builder",
    newLetters: ["ㄹ", "ㅡ"],
    note: "ㄹ often lands as batchim. Try 달 (moon), 글 (writing).",
  },
  {
    slug: "round-9",
    level: 3,
    round: 4,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㅈ", "ㅑ"],
    note: "ㅑ is ㅏ with an extra tick: one stroke becomes a y-glide.",
  },
  {
    slug: "round-10",
    level: 3,
    round: 5,
    title: "Mixed review",
    kind: "recognition",
    note: "Everything you've met so far. Mistakes aren't scored.",
  },
  {
    slug: "round-11",
    level: 4,
    round: 1,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㅊ", "ㅕ"],
    note: "ㅊ is ㅈ with a hat: same sound, aspirated. 차 is tea or car.",
  },
  {
    slug: "round-12",
    level: 4,
    round: 2,
    title: "New letters for this round",
    kind: "letters",
    newLetters: ["ㅋ", "ㅛ"],
    note: "ㅋ is the aspirated ㄱ. 코 is nose. 요 is a politeness ending.",
  },
  {
    slug: "round-13",
    level: 4,
    round: 3,
    title: "More blocks",
    kind: "builder",
    newLetters: ["ㅌ", "ㅠ"],
    note: "ㅌ is the aspirated ㄷ. 토 is Saturday's root; 유 is oil.",
  },
  {
    slug: "round-14",
    level: 4,
    round: 4,
    title: "Last of the basics",
    kind: "letters",
    newLetters: ["ㅍ", "ㅎ"],
    note: "ㅍ is aspirated ㅂ. ㅎ is a breath. 하 opens 하늘 (sky).",
  },
  {
    slug: "round-15",
    level: 4,
    round: 5,
    title: "Mixed review",
    kind: "recognition",
    note: "All fourteen basic consonants and ten basic vowels. Come back whenever.",
  },
];

export function getRoundBySlug(slug: string) {
  return ROUNDS.find((r) => r.slug === slug);
}

export function getNextRound(slug: string) {
  const i = ROUNDS.findIndex((r) => r.slug === slug);
  return i >= 0 ? ROUNDS[i + 1] : undefined;
}

export const ALPHABET_BY_GLYPH = new Map(
  [...CONSONANTS, ...VOWELS].map((j) => [j.glyph, j] as const),
);

/**
 * Target syllables for the Syllable Builder rounds.
 * Each target is a decomposed jamo triple; the precomposed glyph
 * is computed at runtime with composeHangul().
 */

export type SyllableTarget = {
  /** [initial, medial] or [initial, medial, final] */
  jamo: [string, string] | [string, string, string];
  romanization: string;
  gloss: string;
  /** extra jamo dropped into the tray to make recognition matter */
  distractors?: string[];
};

const ROUND_3_TARGETS: SyllableTarget[] = [
  {
    jamo: ["ㄴ", "ㅏ"],
    romanization: "na",
    gloss: "I, me",
    distractors: ["ㅂ", "ㅗ", "ㅁ"],
  },
  {
    jamo: ["ㅂ", "ㅣ"],
    romanization: "bi",
    gloss: "rain",
    distractors: ["ㄴ", "ㅏ", "ㅇ"],
  },
  {
    jamo: ["ㅇ", "ㅗ"],
    romanization: "o",
    gloss: "five",
    distractors: ["ㅣ", "ㅂ", "ㄱ"],
  },
  {
    jamo: ["ㄱ", "ㅏ"],
    romanization: "ga",
    gloss: "to go (stem)",
    distractors: ["ㄴ", "ㅗ", "ㅁ"],
  },
];

export const ROUND_4_TARGETS: SyllableTarget[] = [
  {
    jamo: ["ㄱ", "ㅏ", "ㅇ"],
    romanization: "gang",
    gloss: "river",
    distractors: ["ㅂ", "ㅁ", "ㅣ"],
  },
  {
    jamo: ["ㅂ", "ㅏ", "ㅂ"],
    romanization: "bap",
    gloss: "rice, a meal",
    distractors: ["ㅇ", "ㄴ", "ㅗ"],
  },
  {
    jamo: ["ㅂ", "ㅏ", "ㅇ"],
    romanization: "bang",
    gloss: "room",
    distractors: ["ㅁ", "ㅣ", "ㄱ"],
  },
  {
    jamo: ["ㅂ", "ㅏ", "ㅁ"],
    romanization: "bam",
    gloss: "night",
    distractors: ["ㅇ", "ㄴ", "ㅗ"],
  },
];

export const ROUND_8_TARGETS: SyllableTarget[] = [
  {
    jamo: ["ㄷ", "ㅏ", "ㄹ"],
    romanization: "dal",
    gloss: "moon",
    distractors: ["ㅡ", "ㅂ", "ㅗ"],
  },
  {
    jamo: ["ㄱ", "ㅡ", "ㄹ"],
    romanization: "geul",
    gloss: "writing",
    distractors: ["ㅏ", "ㄴ", "ㅁ"],
  },
  {
    jamo: ["ㅁ", "ㅜ", "ㄹ"],
    romanization: "mul",
    gloss: "water",
    distractors: ["ㅓ", "ㅅ", "ㅇ"],
  },
  {
    jamo: ["ㅁ", "ㅏ", "ㄹ"],
    romanization: "mal",
    gloss: "word, horse",
    distractors: ["ㅗ", "ㅂ", "ㄷ"],
  },
];

export const ROUND_13_TARGETS: SyllableTarget[] = [
  {
    jamo: ["ㅌ", "ㅗ"],
    romanization: "to",
    gloss: "Saturday's root (토요일)",
    distractors: ["ㅠ", "ㅊ", "ㅓ"],
  },
  {
    jamo: ["ㅇ", "ㅠ"],
    romanization: "yu",
    gloss: "oil",
    distractors: ["ㅛ", "ㅈ", "ㅏ"],
  },
  {
    jamo: ["ㅊ", "ㅏ"],
    romanization: "cha",
    gloss: "tea, car",
    distractors: ["ㅕ", "ㅌ", "ㅜ"],
  },
  {
    jamo: ["ㅈ", "ㅏ"],
    romanization: "ja",
    gloss: "sleep (stem)",
    distractors: ["ㅑ", "ㅍ", "ㅗ"],
  },
];

export const TARGETS_BY_ROUND: Record<string, SyllableTarget[]> = {
  "round-3": ROUND_3_TARGETS,
  "round-4": ROUND_4_TARGETS,
  "round-8": ROUND_8_TARGETS,
  "round-13": ROUND_13_TARGETS,
};

/**
 * Compose a Hangul syllable from jamo triple using the Unicode arithmetic.
 * See https://en.wikipedia.org/wiki/Hangul_Syllables
 */
const INITIALS = [
  "ㄱ",
  "ㄲ",
  "ㄴ",
  "ㄷ",
  "ㄸ",
  "ㄹ",
  "ㅁ",
  "ㅂ",
  "ㅃ",
  "ㅅ",
  "ㅆ",
  "ㅇ",
  "ㅈ",
  "ㅉ",
  "ㅊ",
  "ㅋ",
  "ㅌ",
  "ㅍ",
  "ㅎ",
];
const MEDIALS = [
  "ㅏ",
  "ㅐ",
  "ㅑ",
  "ㅒ",
  "ㅓ",
  "ㅔ",
  "ㅕ",
  "ㅖ",
  "ㅗ",
  "ㅘ",
  "ㅙ",
  "ㅚ",
  "ㅛ",
  "ㅜ",
  "ㅝ",
  "ㅞ",
  "ㅟ",
  "ㅠ",
  "ㅡ",
  "ㅢ",
  "ㅣ",
];
const FINALS = [
  "",
  "ㄱ",
  "ㄲ",
  "ㄳ",
  "ㄴ",
  "ㄵ",
  "ㄶ",
  "ㄷ",
  "ㄹ",
  "ㄺ",
  "ㄻ",
  "ㄼ",
  "ㄽ",
  "ㄾ",
  "ㄿ",
  "ㅀ",
  "ㅁ",
  "ㅂ",
  "ㅄ",
  "ㅅ",
  "ㅆ",
  "ㅇ",
  "ㅈ",
  "ㅊ",
  "ㅋ",
  "ㅌ",
  "ㅍ",
  "ㅎ",
];

export function composeHangul(
  jamo: [string, string] | [string, string, string],
) {
  const iIdx = INITIALS.indexOf(jamo[0]);
  const mIdx = MEDIALS.indexOf(jamo[1]);
  const fIdx = jamo.length === 3 ? FINALS.indexOf(jamo[2]) : 0;
  if (iIdx < 0 || mIdx < 0 || fIdx < 0) return jamo.join("");
  return String.fromCharCode(0xac00 + iIdx * 21 * 28 + mIdx * 28 + fIdx);
}

/**
 * Is the vowel "vertical" (sits to the right of the initial) or "horizontal"
 * (sits below the initial)? Decides the block layout.
 */
const HORIZONTAL_VOWELS = new Set(["ㅗ", "ㅛ", "ㅜ", "ㅠ", "ㅡ"]);
export function isHorizontalVowel(glyph: string) {
  return HORIZONTAL_VOWELS.has(glyph);
}

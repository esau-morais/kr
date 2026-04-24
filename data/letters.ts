/**
 * 한글 자모: jamo data, single source of truth.
 * `sound` is an english hint (not IPA); `name` is the Korean letter name.
 */

export type Jamo = {
  glyph: string;
  name: string;
  sound: string;
  kind: "consonant" | "vowel";
  subkind: "basic" | "double" | "aspirated" | "compound";
  mnemonic?: string;
};

export const CONSONANTS: Jamo[] = [
  {
    glyph: "ㄱ",
    name: "기역 giyeok",
    sound: "g / k",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "a corner, like a gun.",
  },
  {
    glyph: "ㄴ",
    name: "니은 nieun",
    sound: "n",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "the base of a tongue tapping the teeth.",
  },
  {
    glyph: "ㄷ",
    name: "디귿 digeut",
    sound: "d / t",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "ㄱ with a roof.",
  },
  {
    glyph: "ㄹ",
    name: "리을 rieul",
    sound: "r / l",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "a zigzag between r and l.",
  },
  {
    glyph: "ㅁ",
    name: "미음 mieum",
    sound: "m",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "a closed mouth.",
  },
  {
    glyph: "ㅂ",
    name: "비읍 bieup",
    sound: "b / p",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "a bucket: hold the b.",
  },
  {
    glyph: "ㅅ",
    name: "시옷 siot",
    sound: "s",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "teeth; air slips through.",
  },
  {
    glyph: "ㅇ",
    name: "이응 ieung",
    sound: "silent / ng",
    kind: "consonant",
    subkind: "basic",
    mnemonic: "a zero, silent at the start.",
  },
  {
    glyph: "ㅈ",
    name: "지읒 jieut",
    sound: "j",
    kind: "consonant",
    subkind: "basic",
  },
  {
    glyph: "ㅊ",
    name: "치읓 chieut",
    sound: "ch",
    kind: "consonant",
    subkind: "aspirated",
    mnemonic: "ㅈ with a puff of air.",
  },
  {
    glyph: "ㅋ",
    name: "키읔 kieuk",
    sound: "k (aspirated)",
    kind: "consonant",
    subkind: "aspirated",
  },
  {
    glyph: "ㅌ",
    name: "티읕 tieut",
    sound: "t (aspirated)",
    kind: "consonant",
    subkind: "aspirated",
  },
  {
    glyph: "ㅍ",
    name: "피읖 pieup",
    sound: "p (aspirated)",
    kind: "consonant",
    subkind: "aspirated",
  },
  {
    glyph: "ㅎ",
    name: "히읗 hieut",
    sound: "h",
    kind: "consonant",
    subkind: "basic",
  },
  {
    glyph: "ㄲ",
    name: "쌍기역 ssanggiyeok",
    sound: "kk (tense)",
    kind: "consonant",
    subkind: "double",
  },
  {
    glyph: "ㄸ",
    name: "쌍디귿 ssangdigeut",
    sound: "tt (tense)",
    kind: "consonant",
    subkind: "double",
  },
  {
    glyph: "ㅃ",
    name: "쌍비읍 ssangbieup",
    sound: "pp (tense)",
    kind: "consonant",
    subkind: "double",
  },
  {
    glyph: "ㅆ",
    name: "쌍시옷 ssangsiot",
    sound: "ss (tense)",
    kind: "consonant",
    subkind: "double",
  },
  {
    glyph: "ㅉ",
    name: "쌍지읒 ssangjieut",
    sound: "jj (tense)",
    kind: "consonant",
    subkind: "double",
  },
];

export const VOWELS: Jamo[] = [
  {
    glyph: "ㅏ",
    name: "a",
    sound: "a (father)",
    kind: "vowel",
    subkind: "basic",
  },
  { glyph: "ㅑ", name: "ya", sound: "ya", kind: "vowel", subkind: "basic" },
  {
    glyph: "ㅓ",
    name: "eo",
    sound: "uh (sun)",
    kind: "vowel",
    subkind: "basic",
  },
  { glyph: "ㅕ", name: "yeo", sound: "yuh", kind: "vowel", subkind: "basic" },
  { glyph: "ㅗ", name: "o", sound: "o (go)", kind: "vowel", subkind: "basic" },
  { glyph: "ㅛ", name: "yo", sound: "yo", kind: "vowel", subkind: "basic" },
  {
    glyph: "ㅜ",
    name: "u",
    sound: "oo (moon)",
    kind: "vowel",
    subkind: "basic",
  },
  { glyph: "ㅠ", name: "yu", sound: "yoo", kind: "vowel", subkind: "basic" },
  {
    glyph: "ㅡ",
    name: "eu",
    sound: "uh (tense lips)",
    kind: "vowel",
    subkind: "basic",
  },
  { glyph: "ㅣ", name: "i", sound: "ee", kind: "vowel", subkind: "basic" },
  {
    glyph: "ㅐ",
    name: "ae",
    sound: "eh (bed)",
    kind: "vowel",
    subkind: "compound",
  },
  {
    glyph: "ㅒ",
    name: "yae",
    sound: "yeh",
    kind: "vowel",
    subkind: "compound",
  },
  {
    glyph: "ㅔ",
    name: "e",
    sound: "eh (weight)",
    kind: "vowel",
    subkind: "compound",
  },
  { glyph: "ㅖ", name: "ye", sound: "yeh", kind: "vowel", subkind: "compound" },
  { glyph: "ㅘ", name: "wa", sound: "wa", kind: "vowel", subkind: "compound" },
  {
    glyph: "ㅙ",
    name: "wae",
    sound: "weh",
    kind: "vowel",
    subkind: "compound",
  },
  { glyph: "ㅚ", name: "oe", sound: "weh", kind: "vowel", subkind: "compound" },
  { glyph: "ㅝ", name: "wo", sound: "wuh", kind: "vowel", subkind: "compound" },
  { glyph: "ㅞ", name: "we", sound: "weh", kind: "vowel", subkind: "compound" },
  { glyph: "ㅟ", name: "wi", sound: "wee", kind: "vowel", subkind: "compound" },
  { glyph: "ㅢ", name: "ui", sound: "ui", kind: "vowel", subkind: "compound" },
];

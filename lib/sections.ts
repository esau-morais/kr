type GuideSection = {
  slug: string;
  index: string;
  title: string;
  korean: string;
  summary: string;
};

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    slug: "alphabet",
    index: "01",
    title: "The alphabet",
    korean: "자모",
    summary: "Forty letters: nineteen consonants and twenty-one vowels.",
  },
  {
    slug: "syllable-blocks",
    index: "02",
    title: "Syllable blocks",
    korean: "음절",
    summary: "How the letters stack into squares.",
  },
  {
    slug: "batchim",
    index: "03",
    title: "Batchim",
    korean: "받침",
    summary: "The final consonant, and its seven-sound rule.",
  },
  {
    slug: "sound-changes",
    index: "04",
    title: "Sound changes",
    korean: "음운 변화",
    summary: "Why letters don't always sound the way they're written.",
  },
  {
    slug: "numbers",
    index: "05",
    title: "Numbers",
    korean: "숫자",
    summary: "Two number systems, and when each one shows up.",
  },
  {
    slug: "particles",
    index: "06",
    title: "Particles",
    korean: "조사",
    summary: "The tiny letters that tell you who is doing what.",
  },
  {
    slug: "politeness",
    index: "07",
    title: "Politeness",
    korean: "존댓말",
    summary: "Three speech levels you'll hear, and how to pick one.",
  },
];

export type ListenSection = {
  slug: string;
  label: string;
  korean: string;
};

export const LISTEN_SECTIONS: ListenSection[] = [
  { slug: "kdrama", label: "K-drama", korean: "드라마" },
  { slug: "music", label: "Music", korean: "음악" },
  { slug: "phrases", label: "Phrases", korean: "표현" },
];

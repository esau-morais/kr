export type Phrase = {
  slug: string;
  kind: "kdrama" | "music" | "phrases";
  hangul: string;
  romanization: string;
  english: string;
  heardIn?: string; // "Crash Landing on You, ep. 4"
  note?: string; // short marginalia
  formal?: { hangul: string; roman: string }; // polite/formal variant if the main one is casual
  tags?: string[];
};

export const PHRASES: Phrase[] = [
  {
    slug: "saranghae",
    kind: "kdrama",
    hangul: "사랑해",
    romanization: "saranghae",
    english: "I love you",
    heardIn: "Crash Landing on You",
    formal: { hangul: "사랑해요", roman: "saranghaeyo" },
    note: "Casual form. With someone older or in a formal setting you'd say 사랑해요. The -요 softens it.",
    tags: ["feelings"],
  },
  {
    slug: "bogoshipeo",
    kind: "kdrama",
    hangul: "보고 싶어",
    romanization: "bogo shipeo",
    english: "I miss you",
    heardIn: "Goblin",
    formal: { hangul: "보고 싶어요", roman: "bogo shipeoyo" },
    note: "Literally 'I want to see'. Used for the people you miss most, not casual acquaintances.",
    tags: ["feelings"],
  },
  {
    slug: "gajima",
    kind: "kdrama",
    hangul: "가지 마",
    romanization: "gajima",
    english: "Don't go",
    heardIn: "Descendants of the Sun",
    formal: { hangul: "가지 마세요", roman: "gajimaseyo" },
    note: "-지 마 is 'don't X'. Attach it to almost any verb stem and you have a refusal.",
    tags: ["commands"],
  },
  {
    slug: "hwaiting",
    kind: "kdrama",
    hangul: "화이팅",
    romanization: "hwaiting",
    english: "You got this! / Fighting!",
    heardIn: "most sports/school dramas",
    note: "From English 'fighting'. Not combative, it's encouragement. Say it with a fist, ideally.",
    tags: ["social"],
  },
  {
    slug: "wae-geurae",
    kind: "kdrama",
    hangul: "왜 그래?",
    romanization: "wae geurae?",
    english: "What's wrong? / Why are you like that?",
    heardIn: "every drama, at least once per episode",
    note: "Tone does a lot of work here: tender, exasperated, or suspicious depending on delivery.",
    tags: ["questions"],
  },
  {
    slug: "baegopa",
    kind: "kdrama",
    hangul: "배고파",
    romanization: "baegopa",
    english: "I'm hungry",
    heardIn: "Itaewon Class",
    formal: { hangul: "배고파요", roman: "baegopayo" },
    note: "배 (belly) + 고파 (empty). Korean is unusually literal about hunger.",
    tags: ["daily"],
  },
  {
    slug: "gwaenchanha",
    kind: "kdrama",
    hangul: "괜찮아",
    romanization: "gwaenchanha",
    english: "It's okay / I'm fine",
    heardIn: "It's Okay to Not Be Okay (title phrase)",
    formal: { hangul: "괜찮아요", roman: "gwaenchanayo" },
    note: "The utility knife of Korean replies: yes, no thanks, I'm fine, don't worry about it.",
    tags: ["social"],
  },
  {
    slug: "eotteohke",
    kind: "kdrama",
    hangul: "어떻게",
    romanization: "eotteohke",
    english: "How / what do I do",
    heardIn: "Reply 1988",
    note: "Literally 'how', but delivered as a wail it becomes 'what am I going to do?!', a full emotion in one word.",
    tags: ["questions", "feelings"],
  },

  {
    slug: "sarangeun-nunmul",
    kind: "music",
    hangul: "사랑은 눈물의 씨앗",
    romanization: "sarangeun nunmurui ssiat",
    english: "Love is the seed of tears",
    heardIn: "Na Hoon-a, a trot classic. And every karaoke night.",
    note: "은 is a topic marker. You'll meet it everywhere; no need to drill it.",
    tags: ["lyrics"],
  },
  {
    slug: "dynamite",
    kind: "music",
    hangul: "반짝이는 별빛처럼",
    romanization: "banjjakineun byeolbitcheoreom",
    english: "Like sparkling starlight",
    heardIn: "BTS, 'Dynamite' (Korean version)",
    tags: ["lyrics"],
  },
  {
    slug: "cheerup",
    kind: "music",
    hangul: "괜찮아 자주 있는 일이야",
    romanization: "gwaenchanha jaju inneun iriya",
    english: "It's okay, it happens all the time",
    heardIn: "TWICE, 'Cheer Up'",
    note: "자주 있는 is a relative clause, meaning 'that happens often'. Korean loves stacking these.",
    tags: ["lyrics"],
  },

  {
    slug: "annyeong",
    kind: "phrases",
    hangul: "안녕",
    romanization: "annyeong",
    english: "Hi / Bye (casual)",
    formal: { hangul: "안녕하세요", roman: "annyeonghaseyo" },
    note: "Literally means 'peace'. Used to greet and to part.",
    tags: ["greetings"],
  },
  {
    slug: "gomawo",
    kind: "phrases",
    hangul: "고마워",
    romanization: "gomawo",
    english: "Thanks",
    formal: { hangul: "감사합니다", roman: "gamsahamnida" },
    note: "Two common thank-yous live in parallel. 고마워 is from Korean roots; 감사 is from Chinese. Both are native now.",
    tags: ["greetings"],
  },
  {
    slug: "mian",
    kind: "phrases",
    hangul: "미안",
    romanization: "mian",
    english: "Sorry",
    formal: { hangul: "죄송합니다", roman: "joesonghamnida" },
    tags: ["social"],
  },
  {
    slug: "jebal",
    kind: "phrases",
    hangul: "제발",
    romanization: "jebal",
    english: "Please (pleading)",
    note: "Not the polite 'please' you add to requests. That's 주세요. 제발 is 'I'm begging you'.",
    tags: ["social"],
  },
];

export function byKind(kind: Phrase["kind"]) {
  return PHRASES.filter((p) => p.kind === kind);
}

export function getPhrase(slug: string) {
  return PHRASES.find((p) => p.slug === slug);
}

export function neighbor(slug: string, dir: 1 | -1) {
  const p = getPhrase(slug);
  if (!p) return undefined;
  const same = byKind(p.kind);
  const i = same.findIndex((x) => x.slug === slug);
  return same[i + dir];
}
